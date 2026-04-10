import SearchInline from "@/components/SearchInline";
import { searchStocks } from "@/lib/actions/finnhub.actions";
import { Globe, Shield, Zap, Sparkles } from "lucide-react";
import Image from "next/image";
import { getSession } from "@/lib/firebase/session";

export default async function SearchHubPage() {
    const session = await getSession();
    const initialStocks = await searchStocks();
    const userName = session?.user?.name || "Strategist";
    
    return (
        <div className="min-h-[90vh] flex flex-col items-center justify-start gap-16 md:gap-24 relative overflow-hidden py-10 md:py-20 lg:py-24">
            {/* Background Aesthetic Nodes (Subtle Light Theme Version) */}
            <div className="absolute top-1/4 left-1/4 h-64 w-64 bg-primary/3 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 h-80 w-80 bg-blue-500/3 rounded-full blur-[120px] animate-pulse delay-700" />
            
            <header className="flex flex-col items-center text-center gap-6 relative z-10 w-full mb-12">
                <h1 className="heading-large tracking-tighter uppercase leading-[0.85] md:max-w-6xl text-slate-950">
                    Stock <span className="text-primary italic">Market</span> Search
                </h1>
                <p className="text-slate-400 text-lg md:text-2xl font-medium tracking-tight max-w-2xl px-6">
                    Welcome back, <span className="text-slate-950 font-black">{userName}</span>. Search below to discover global market assets.
                </p>
            </header>
            
            <main className="w-full relative z-10 flex flex-col gap-28 pb-40">
               <SearchInline initialStocks={initialStocks} />
               
               <footer className="grid grid-cols-1 md:grid-cols-3 gap-20 w-full max-w-7xl mx-auto px-10 relative z-10 border-t border-slate-100 pt-20 mt-20">
                    <div className="flex flex-col gap-6">
                        <div className="h-10 w-10 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100">
                             <Globe className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 flex items-center gap-2">
                            Global Markets
                            <Sparkles className="h-3 w-3 text-slate-200" />
                        </h3>
                        <p className="text-xs text-slate-400 font-medium leading-[1.8] max-w-[280px]">Access 100+ exchanges including NYSE, NASDAQ, and CME via secure real-time connections.</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className="h-10 w-10 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100">
                             <Shield className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Data Privacy</h3>
                        <p className="text-xs text-slate-400 font-medium leading-[1.8] max-w-[280px]">Secure watchlists and AES-256 encrypted alerts for industry-grade privacy.</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className="h-10 w-10 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100">
                             <Zap className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Real-Time Data</h3>
                        <p className="text-xs text-slate-400 font-medium leading-[1.8] max-w-[280px]">Powerful data engine ensuring your news feed is always up to date.</p>
                    </div>
                </footer>
            </main>

            <div className="fixed bottom-12 left-12 pointer-events-none hidden lg:block">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
                   <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                   System Online
                </div>
            </div>
        </div>
    );
}
