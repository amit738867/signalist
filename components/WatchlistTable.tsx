"use client";
import React from "react";
import Link from "next/link";
import { TrendingUp, TrendingDown, Bell, MoreVertical, Sparkles, LayoutGrid } from "lucide-react";
import WatchlistButton from "@/components/WatchlistButton";
import AlertModal from "@/components/AlertModal";

interface WatchlistWithData {
    symbol: string;
    company: string;
    price: number;
    change: number;
    changePercent: number;
}

const WatchlistTable = ({ watchlist, userEmail }: { watchlist: WatchlistWithData[]; userEmail: string }) => {
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    if (watchlist.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-24 bg-white rounded-[48px] border border-dashed border-slate-200 shadow-2xl">
                <div className="p-10 bg-slate-50 rounded-[32px] mb-10 shadow-inner group">
                    <TrendingUp className="h-16 w-16 text-slate-200 group-hover:text-primary transition-colors duration-700" />
                </div>
                <h3 className="text-4xl font-black font-outfit text-slate-950 mb-6 tracking-tighter uppercase italic">Watchlist Empty</h3>
                <p className="text-slate-500 mb-12 max-w-sm text-center font-medium leading-relaxed uppercase tracking-tight text-xs">Start by searching for global stocks and adding them to your watchlist.</p>
                <Link href="/" className="yellow-btn px-16 h-16 flex items-center justify-center gap-4 group">
                    <Sparkles className="h-5 w-5 group-hover:scale-125 transition-transform" />
                    Launch Market Hub
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full bg-white rounded-[48px] border border-slate-100 overflow-hidden shadow-[0_48px_100px_-20px_rgba(0,0,0,0.06)]">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 text-[12px] font-black uppercase tracking-[0.4em] text-slate-500 border-b border-slate-100">
                        <tr>
                            <th className="px-12 py-10">Asset Identity</th>
                            <th className="px-12 py-10">Ticker</th>
                            <th className="px-12 py-10">Price</th>
                            <th className="px-12 py-10 text-center">Alerts</th>
                            <th className="px-12 py-10 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 font-medium tracking-tight bg-white">
                        {watchlist.map((stock) => {
                            const isPositive = stock.change >= 0;
                            return (
                                <tr key={stock.symbol} className="hover:bg-slate-50/50 transition-all group cursor-pointer duration-500">
                                    <td className="px-12 py-10 whitespace-nowrap">
                                        <div className="flex flex-col gap-2">
                                            <Link href={`/stocks/${stock.symbol.toLowerCase()}`} className="text-slate-950 font-black font-outfit text-2xl hover:text-primary transition-colors uppercase tracking-tighter leading-none">
                                                {stock.company}
                                            </Link>
                                            <div className="flex items-center gap-2">
                                                <LayoutGrid className="h-3 w-3 text-slate-300" />
                                                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.2em]">{stock.symbol} / USD INDEX</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-12 py-10 whitespace-nowrap">
                                        <span className="px-5 py-2.5 bg-slate-950 rounded-2xl text-[11px] font-black font-mono text-white border border-transparent shadow-lg group-hover:bg-primary transition-all">
                                            {stock.symbol}
                                        </span>
                                    </td>
                                    <td className="px-12 py-10 whitespace-nowrap">
                                        <div className="flex flex-col gap-2.5">
                                            <span className="text-3xl font-black text-slate-950 font-outfit tracking-tighter">
                                                {isMounted ? `$${stock.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '---'}
                                            </span>
                                            <div className={`text-[12px] font-black flex items-center gap-2 uppercase tracking-[0.2em] ${isPositive ? 'text-primary' : 'text-red-500'}`}>
                                                {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                                                {isMounted ? `${Math.abs(stock.changePercent)?.toFixed(2)}%` : '...'}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-12 py-10 whitespace-nowrap text-center">
                                        <AlertModal 
                                            symbol={stock.symbol} 
                                            company={stock.company} 
                                            userEmail={userEmail}
                                            trigger={
                                                <button className="h-14 w-14 flex items-center justify-center text-slate-400 hover:text-slate-950 bg-slate-50 hover:bg-white rounded-[20px] transition-all border border-slate-100 hover:border-slate-800 shadow-sm group/btn hover:shadow-xl">
                                                    <Bell className="h-6 w-6 group-hover/btn:scale-110 transition-all" />
                                                </button>
                                            }
                                        />
                                    </td>
                                    <td className="px-12 py-10 whitespace-nowrap text-right">
                                        <div className="flex items-center justify-end gap-8">
                                            <WatchlistButton 
                                                symbol={stock.symbol} 
                                                company={stock.company} 
                                                isInWatchlist={true} 
                                                userEmail={userEmail}
                                                type="icon"
                                            />
                                            <div className="h-10 w-[1px] bg-slate-100 mx-2" />
                                            <button className="h-14 w-14 flex items-center justify-center text-slate-300 hover:text-slate-950 transition-colors">
                                                <MoreVertical className="h-6 w-6" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WatchlistTable;
