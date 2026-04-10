"use client";
import React, { useMemo, useState, useTransition } from "react";
import { toggleWatchlist } from "@/lib/actions/watchlist.actions";
import { toast } from "sonner";
import { Star, Trash2, Loader2, Sparkles } from "lucide-react";

interface WatchlistButtonProps {
    symbol: string;
    company: string;
    isInWatchlist: boolean;
    userEmail?: string;
    showTrashIcon?: boolean;
    type?: "button" | "icon";
    onWatchlistChange?: (symbol: string, isAdded: boolean) => void;
}

const WatchlistButton = ({
  symbol,
  company,
  isInWatchlist,
  userEmail,
  showTrashIcon = false,
  type = "button",
  onWatchlistChange,
}: WatchlistButtonProps) => {
  const [isPending, startTransition] = useTransition();
  const [added, setAdded] = useState<boolean>(!!isInWatchlist);

  const label = useMemo(() => {
    if (type === "icon") return "";
    return added ? "Favorited" : "Add to Watchlist";
  }, [added, type]);

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (!userEmail) {
        toast.error("Error: Sign-in required for database sync.");
        return;
    }

    const nextStatus = !added;
    setAdded(nextStatus);

    startTransition(async () => {
        const result = await toggleWatchlist(userEmail, symbol, company);
        if (result.success) {
            toast.success(result.added ? `${symbol} established in watchlist` : `${symbol} removed from watchlist`);
            onWatchlistChange?.(symbol, result.added!);
        } else {
            setAdded(!nextStatus);
            toast.error(result.error || "Action failure");
        }
    });
  };

  if (type === "icon") {
    return (
      <button
        disabled={isPending}
        className={`p-2.5 rounded-xl border transition-all duration-300 ${
            added 
                ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(16,185,129,0.1)]" 
                : "bg-slate-900 border-slate-800 hover:border-slate-700"
        } ${isPending ? "opacity-50 cursor-wait" : "cursor-pointer"}`}
        onClick={handleClick}
      >
        {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
        ) : (
            <Star className={`h-4 w-4 transition-all duration-500 ${added ? "fill-primary text-primary scale-110" : "text-slate-500"}`} />
        )}
      </button>
    );
  }

  return (
    <button 
        disabled={isPending}
        className={`h-11 px-6 font-black tracking-widest uppercase text-xs rounded-xl flex items-center justify-center gap-2 transition-all duration-500 shadow-xl ${
            added 
                ? "bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700" 
                : "bg-primary text-slate-950 hover:bg-primary/90 shadow-primary/10 hover:shadow-primary/20"
        } ${isPending ? "opacity-50 cursor-wait" : ""}`} 
        onClick={handleClick}
    >
      {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
      ) : added ? (
          showTrashIcon ? <Trash2 className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4 text-primary" />
      ) : (
          <Sparkles className="h-4 w-4" />
      )}
      <span>{isPending ? "Syncing..." : label}</span>
    </button>
  );
};

// Internal help icon for added state
const ShieldCheck = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
)

export default WatchlistButton;
