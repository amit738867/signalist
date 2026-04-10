"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Star, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SideNavHandle = () => {
    const pathname = usePathname();

    const isHome = pathname === '/';
    const isDashboard = pathname === '/dashboard';
    const isWatchlist = pathname === '/watchlist';

    const handleClasses = "group flex flex-col items-center p-2 pb-8 gap-5 w-[76px] bg-white/95 backdrop-blur-3xl border border-slate-200 rounded-[38px] shadow-[0_20px_40px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.15)] hover:border-slate-950 transition-all duration-700 pointer-events-auto ring-4 ring-transparent hover:ring-slate-950/5";

    return (
        <div className="fixed inset-0 pointer-events-none z-[150] flex items-center justify-between px-10 md:px-16">
            {/* LEFT SIDED HANDLES */}
            <div className="flex items-center h-full">
                <AnimatePresence mode="wait">
                    {/* At Search (/) show Dashboard on the Left */}
                    {isHome && (
                        <motion.div
                            key="left-dashboard"
                            initial={{ x: -60, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -60, opacity: 0 }}
                            whileHover={{ x: 15 }}
                        >
                            <Link href="/dashboard" className={handleClasses}>
                                <div className="h-[60px] w-[60px] flex-shrink-0 flex items-center justify-center bg-slate-50 rounded-[30px] group-hover:bg-slate-950 transition-all duration-500 border border-slate-100 group-hover:border-slate-950">
                                    <LayoutDashboard className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
                                </div>
                                <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-950 transition-colors whitespace-nowrap">Dashboard</span>
                            </Link>
                        </motion.div>
                    )}

                    {/* At Watchlist show Search Hub on the Left */}
                    {isWatchlist && (
                        <motion.div
                            key="left-search"
                            initial={{ x: -60, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -60, opacity: 0 }}
                            whileHover={{ x: 15 }}
                        >
                            <Link href="/" className={handleClasses}>
                                <div className="h-[60px] w-[60px] flex-shrink-0 flex items-center justify-center bg-slate-50 rounded-[30px] group-hover:bg-slate-950 transition-all duration-500 border border-slate-100 group-hover:border-slate-950">
                                    <Search className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
                                </div>
                                <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-950 transition-colors whitespace-nowrap">Search Hub</span>
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* RIGHT SIDED HANDLES */}
            <div className="flex items-center h-full">
                <AnimatePresence mode="wait">
                    {/* At Search (/) show Watchlist on the Right */}
                    {isHome && (
                        <motion.div
                            key="right-watchlist"
                            initial={{ x: 60, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 60, opacity: 0 }}
                            whileHover={{ x: -15 }}
                        >
                            <Link href="/watchlist" className={handleClasses}>
                                <div className="h-[60px] w-[60px] flex-shrink-0 flex items-center justify-center bg-slate-50 rounded-[30px] group-hover:bg-slate-950 transition-all duration-500 border border-slate-100 group-hover:border-slate-950">
                                    <Star className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
                                </div>
                                <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-950 transition-colors whitespace-nowrap">Watchlist</span>
                            </Link>
                        </motion.div>
                    )}

                    {/* At Dashboard show Search Hub on the Right */}
                    {isDashboard && (
                        <motion.div
                            key="right-search"
                            initial={{ x: 60, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 60, opacity: 0 }}
                            whileHover={{ x: -15 }}
                        >
                            <Link href="/" className={handleClasses}>
                                <div className="h-[60px] w-[60px] flex-shrink-0 flex items-center justify-center bg-slate-50 rounded-[30px] group-hover:bg-slate-950 transition-all duration-500 border border-slate-100 group-hover:border-slate-950">
                                    <Search className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
                                </div>
                                <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-950 transition-colors whitespace-nowrap">Search Hub</span>
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SideNavHandle;
