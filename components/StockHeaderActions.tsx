"use client";
import React from "react";
import { Share2, Download, Check } from "lucide-react";
import { toast } from "sonner";

interface StockHeaderActionsProps {
    symbol: string;
}

const StockHeaderActions = ({ symbol }: StockHeaderActionsProps) => {
    const [copied, setCopied] = React.useState(false);

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            toast.success("Intelligence coordinates copied to clipboard");
            setTimeout(() => setCopied(false), 2000);
        } catch (e) {
            toast.error("Error: Secure copy failed");
        }
    };

    const handleExport = () => {
        const data = {
            symbol: symbol.toUpperCase(),
            timestamp: new Date().toISOString(),
            status: "CALIBRATED",
            node_origin: "SIGNALIST_V1",
            intelligence_type: "MARKET_TERMINAL_EXPORT"
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `SIGNALIST_${symbol}_PROTOCOL.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Data exported successfully");
    };

    return (
        <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
                onClick={handleExport}
                className="flex-1 md:flex-none h-14 px-8 bg-white border border-slate-100 hover:border-slate-800 rounded-2xl flex items-center justify-center gap-3 text-slate-950 transition-all font-black text-xs uppercase tracking-widest shadow-xl group"
            >
                <Download className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
                Export
            </button>
            <button 
                onClick={handleShare}
                className="flex-1 md:flex-none h-14 px-8 bg-white border border-slate-100 hover:border-slate-800 rounded-2xl flex items-center justify-center gap-3 text-slate-950 transition-all font-black text-xs uppercase tracking-widest shadow-xl group"
            >
                {copied ? <Check className="h-4 w-4 text-primary" /> : <Share2 className="h-4 w-4 group-hover:rotate-12 transition-transform" />}
                {copied ? "Copied" : "Share"}
            </button>
        </div>
    );
};

export default StockHeaderActions;
