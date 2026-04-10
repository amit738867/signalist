"use client"

import { useEffect, useState, useTransition } from "react"
import { Loader2, Search, TrendingUp, X, Globe, Sparkles, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { searchStocks } from "@/lib/actions/finnhub.actions";
import { useDebounce } from "@/hooks/useDebounce";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchInline({ initialStocks }: { initialStocks?: StockWithWatchlistStatus[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isPending, startTransition] = useTransition();
  const [stocks, setStocks] = useState<StockWithWatchlistStatus[]>(initialStocks || []);

  const isSearchMode = !!searchTerm.trim();
  const displayStocks = isSearchMode ? stocks : initialStocks?.slice(0, 10);

  const handleSearch = async () => {
    if(!isSearchMode) {
        setStocks(initialStocks || []);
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

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
        <div className="relative group mb-20">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-primary/20 via-slate-200 to-primary/20 rounded-[45px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative bg-white border border-slate-200 rounded-[40px] p-2.5 hover:border-slate-800 focus-within:border-slate-950 transition-all duration-700 shadow-[0_45px_100px_-25px_rgba(0,0,0,0.1)] focus-within:shadow-[0_45px_100px_-20px_rgba(0,0,0,0.15)]">
                <div className="flex items-center px-8 md:px-12">
                    <Search className="h-8 w-8 text-slate-950 mr-6 md:mr-8" />
                    <input 
                        value={searchTerm} 
                        onChange={(e) => setSearchTerm(e.target.value)} 
                        placeholder="Search for stocks..." 
                        className="flex h-28 w-full rounded-md bg-transparent py-6 text-3xl md:text-4xl font-black font-outfit outline-none placeholder:text-slate-300 text-slate-950 uppercase tracking-tighter" 
                    />
                    {isPending && <Loader2 className="h-8 w-8 text-primary animate-spin" />}
                    {!isPending && searchTerm && (
                        <button onClick={() => setSearchTerm("")} className="p-4 hover:bg-slate-100 rounded-full transition-colors">
                            <X className="h-7 w-7 text-slate-950" />
                        </button>
                    )}
                </div>
            </div>
        </div>

        <AnimatePresence mode="wait">
            <motion.div 
                key={isSearchMode ? 'results' : 'suggestions'}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                {displayStocks?.length === 0 ? (
                    <div className="col-span-full py-32 text-center bg-white border border-slate-100 rounded-[48px] shadow-sm flex flex-col items-center gap-8">
                        {isPending ? (
                            <Loader2 className="h-16 w-16 text-primary animate-spin" />
                        ) : (
                            <>
                                <Globe className="h-20 w-20 text-slate-100" />
                                <div className="flex flex-col gap-3">
                                    <p className="text-2xl font-black text-slate-950 uppercase tracking-tighter">{isSearchMode ? `No intelligence for "${searchTerm}"` : 'Awaiting calibration...'}</p>
                                    <p className="text-sm font-black text-slate-400 uppercase tracking-widest leading-none">Global network scan completed</p>
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="col-span-full flex items-center justify-between mb-4 px-2">
                             <div className="flex items-center gap-4">
                                <LayoutGrid className="h-4 w-4 text-primary" />
                                <span className="text-[12px] font-black uppercase tracking-[0.4em] text-slate-500">
                                    {isSearchMode ? 'Search Results' : 'Suggested Stocks'}
                                </span>
                             </div>
                             {isPending && <span className="text-[11px] text-primary animate-pulse font-black uppercase tracking-[0.4em]">Recalibrating...</span>}
                        </div>
                        {displayStocks?.map((stock, i) => (
                            <motion.div
                                key={stock.symbol}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.04, duration: 0.6 }}
                            >
                                <Link
                                    href={`/stocks/${stock.symbol.toLowerCase()}`}
                                    className="group flex flex-col gap-8 p-10 rounded-[48px] bg-white hover:bg-slate-950 transition-all duration-700 border border-slate-100 hover:border-slate-950 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.03)] hover:shadow-2xl relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 h-1.5 w-24 bg-primary/20 group-hover:bg-primary transition-all duration-700 rounded-bl-full" />
                                    <div className="flex justify-between items-start relative z-10">
                                        <div className="h-16 w-16 rounded-[24px] bg-slate-50 group-hover:bg-primary flex items-center justify-center transition-all duration-500 shadow-inner border border-slate-100 group-hover:border-primary/20">
                                            <TrendingUp className="h-7 w-7 text-slate-800 group-hover:text-white transition-colors" />
                                        </div>
                                        <span className="text-[11px] font-black font-mono px-4 py-2 rounded-2xl bg-slate-950 text-white group-hover:bg-white group-hover:text-slate-950 transition-all border border-transparent shadow-xl">
                                            {stock.symbol}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0 relative z-10">
                                        <h3 className="font-outfit font-black text-slate-950 group-hover:text-white text-2xl uppercase tracking-tighter leading-tight mb-3 truncate">
                                            {stock.name}
                                        </h3>
                                        <div className="text-[10px] text-slate-500 group-hover:text-slate-400 font-black flex items-center gap-3 uppercase tracking-[0.2em] transition-colors">
                                            <span>{stock.exchange}</span>
                                            <span className="h-1 w-1 rounded-full bg-slate-300 group-hover:bg-slate-700" />
                                            <span className="font-mono">{stock.type}</span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </>
                )}
            </motion.div>
        </AnimatePresence>
    </div>
  )
}
