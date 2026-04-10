"use client"

import { useEffect, useState, useTransition } from "react"
import { CommandDialog, CommandEmpty, CommandInput, CommandList } from "@/components/ui/command"
import {Button} from "@/components/ui/button";
import {Loader2, Search, TrendingUp, X} from "lucide-react";
import Link from "next/link";
import {searchStocks} from "@/lib/actions/finnhub.actions";
import {useDebounce} from "@/hooks/useDebounce";

export default function SearchCommand({ renderAs = 'button', label = 'Add stock', initialStocks }: SearchCommandProps) {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [isPending, startTransition] = useTransition();
  const [stocks, setStocks] = useState<StockWithWatchlistStatus[]>(initialStocks);

  const isSearchMode = !!searchTerm.trim();
  const displayStocks = isSearchMode ? stocks : initialStocks?.slice(0, 10);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen(v => !v)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const handleSearch = async () => {
    if(!isSearchMode) {
        setStocks(initialStocks);
        return;
    }

    startTransition(async () => {
        try {
            const results = await searchStocks(searchTerm.trim());
            setStocks(results);
        } catch (e) {
          console.error("Search failed:", e);
          setStocks([]);
        }
    });
  }

  const debouncedSearch = useDebounce(handleSearch, 300);

  useEffect(() => {
    debouncedSearch();
  }, [searchTerm]);

  const handleSelectStock = () => {
    setOpen(false);
    setSearchTerm("");
  }

  return (
    <>
      {renderAs === 'text' ? (
          <div onClick={() => setOpen(true)} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm text-slate-400 hover:text-primary hover:bg-primary/5 transition-all cursor-pointer group">
            <Search className="h-4 w-4 group-hover:scale-110 transition-transform" />
            {label}
            <kbd className="hidden md:inline-flex h-5 select-none items-center gap-1 rounded border border-slate-700 bg-slate-800 px-1.5 font-mono text-[10px] font-medium text-slate-500 opacity-100">
                <span className="text-xs">⌘</span>K
            </kbd>
          </div>
      ): (
          <Button onClick={() => setOpen(true)} className="yellow-btn gap-2 shadow-emerald-500/10">
            <Search className="h-4 w-4" />
            {label}
          </Button>
      )}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center px-4 border-b border-slate-800">
                <Search className="h-5 w-5 text-slate-500 mr-2" />
                <CommandInput 
                    value={searchTerm} 
                    onValueChange={setSearchTerm} 
                    placeholder="Type a company name or ticker (e.g. AAPL)..." 
                    className="flex h-14 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-50" 
                />
                {isPending && <Loader2 className="h-4 w-4 text-primary animate-spin" />}
                <button onClick={() => setOpen(false)} className="ml-2 p-1 hover:bg-slate-800 rounded-md transition-colors">
                    <X className="h-4 w-4 text-slate-500" />
                </button>
            </div>
            <CommandList className="max-h-[450px] overflow-y-auto p-2 scrollbar-hide-default">
            {isPending && !stocks.length ? (
                <div className="py-20 text-center flex flex-col items-center gap-4">
                    <Loader2 className="h-8 w-8 text-primary animate-spin" />
                    <p className="text-sm text-slate-400">Searching global exchanges...</p>
                </div>
            ) : displayStocks?.length === 0 ? (
                <CommandEmpty className="py-20 text-center text-slate-500 flex flex-col items-center gap-2">
                    <Search className="h-10 w-10 opacity-20" />
                    <p>{isSearchMode ? `No results for "${searchTerm}"` : 'Start typing to find stocks'}</p>
                </CommandEmpty>
                ) : (
                <div className="flex flex-col gap-1">
                    <div className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        {isSearchMode ? 'Search Results' : 'Suggested Assets'}
                    </div>
                {displayStocks?.map((stock) => (
                    <Link
                        key={stock.symbol}
                        href={`/stocks/${stock.symbol.toLowerCase()}`}
                        onClick={handleSelectStock}
                        className="group flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-primary/10 transition-all border border-transparent hover:border-primary/20"
                    >
                        <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-primary/20 transition-colors">
                            <TrendingUp className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-100 truncate group-hover:text-primary transition-colors">
                                    {stock.name}
                                </span>
                                <span className="text-[10px] font-black font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 group-hover:bg-primary/30 group-hover:text-primary">
                                    {stock.symbol}
                                </span>
                            </div>
                            <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                                <span>{stock.exchange}</span>
                                <span className="h-1 w-1 rounded-full bg-slate-700" />
                                <span>{stock.type}</span>
                            </div>
                        </div>
                    </Link>
                ))}
                </div>
            )
            }
            </CommandList>
            
            <div className="px-4 py-3 bg-slate-800/50 border-t border-slate-800 flex justify-between items-center">
                <p className="text-[10px] text-slate-500">
                    <span className="text-slate-400">Quick Switch:</span> Use <kbd className="font-mono text-[10px] bg-slate-700 px-1 py-0.5 rounded">↑↓</kbd> to navigate and <kbd className="font-mono text-[10px] bg-slate-700 px-1 py-0.5 rounded">Enter</kbd> to select.
                </p>
                <div className="flex items-center gap-1 opacity-50">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="text-[10px] font-bold text-slate-400">LIVE FEED</span>
                </div>
            </div>
        </div>
      </CommandDialog>
    </>
  )
}
