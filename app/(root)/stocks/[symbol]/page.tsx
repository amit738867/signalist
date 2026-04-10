import TradingViewWidget from "@/components/TradingViewWidget";
import WatchlistButton from "@/components/WatchlistButton";
import {
  SYMBOL_INFO_WIDGET_CONFIG,
  CANDLE_CHART_WIDGET_CONFIG,
  BASELINE_WIDGET_CONFIG,
  TECHNICAL_ANALYSIS_WIDGET_CONFIG,
  COMPANY_PROFILE_WIDGET_CONFIG,
  COMPANY_FINANCIALS_WIDGET_CONFIG,
} from "@/lib/constants";
import { getSession } from "@/lib/firebase/session";
import { checkInWatchlist } from "@/lib/actions/watchlist.actions";
import { ArrowLeft, Share2, Info, Sparkles, TrendingUp, Download } from "lucide-react";
import Link from "next/link";
import StockHeaderActions from "@/components/StockHeaderActions";

export default async function StockDetails({ params }: StockDetailsPageProps) {
  const { symbol } = await params;
  const session = await getSession();
  const userEmail = session?.user?.email;
  const isInWatchlist = userEmail ? await checkInWatchlist(userEmail, symbol) : false;
  
  const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

  return (
    <div className="flex flex-col gap-10 md:gap-16 pb-24">
      {/* Premium Header Bar (LIGHT) */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-10 pb-12 border-b border-slate-100 relative">
        <div className="flex items-center gap-10">
            <Link href="/" className="h-16 w-16 bg-white border border-slate-100 hover:border-slate-800 shadow-xl rounded-[24px] flex items-center justify-center transition-all group">
                <ArrowLeft className="h-6 w-6 text-slate-300 group-hover:text-slate-950 transition-colors" />
            </Link>
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary">Market View</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black font-outfit text-slate-950 uppercase tracking-tighter leading-none">
                   {symbol} <span className="text-slate-200">/</span> USD
                </h1>
            </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
            <StockHeaderActions symbol={symbol} />
            <div className="h-10 w-[1px] bg-slate-100 hidden md:block mx-2" />
            <div className="flex-1 md:flex-none">
                <WatchlistButton 
                    symbol={symbol.toUpperCase()} 
                    company={symbol.toUpperCase()} 
                    isInWatchlist={isInWatchlist} 
                    userEmail={userEmail}
                />
            </div>
        </div>
      </header>

      <section className="hero-grid">
        {/* Main Chart Column */}
        <div className="lg:col-span-8 flex flex-col gap-8 md:gap-12">
          {/* Symbol Info Widget (Light) */}
          <div className="bg-white border border-slate-100 rounded-[35px] p-4 min-h-[170px] shadow-2xl">
            <TradingViewWidget
                scriptUrl={`${scriptUrl}symbol-info.js`}
                config={SYMBOL_INFO_WIDGET_CONFIG(symbol)}
                height={170}
            />
          </div>

          {/* Advanced Chart (Light) */}
          <div className="bg-white border border-slate-100 rounded-[40px] p-4 overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] hover:border-primary/20 transition-all">
            <TradingViewWidget
                scriptUrl={`${scriptUrl}advanced-chart.js`}
                config={CANDLE_CHART_WIDGET_CONFIG(symbol)}
                height={600}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
             {/* Technical Analysis (Light) */}
             <div className="bg-white border border-slate-100 rounded-[40px] p-8 shadow-2xl">
                <h2 className="text-sm font-black text-slate-950 mb-10 flex items-center gap-3 uppercase tracking-[0.3em]">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Technicals
                </h2>
                <TradingViewWidget
                    scriptUrl={`${scriptUrl}technical-analysis.js`}
                    config={TECHNICAL_ANALYSIS_WIDGET_CONFIG(symbol)}
                    height={400}
                />
             </div>
             
             {/* Baseline / Alternative View (Light) */}
             <div className="flex flex-col">
                <div className="bg-white border border-slate-100 rounded-[40px] p-4 h-full shadow-2xl">
                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}advanced-chart.js`}
                        config={BASELINE_WIDGET_CONFIG(symbol)}
                        height={550}
                    />
                </div>
             </div>
          </div>
        </div>

        {/* Intelligence Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-8 md:gap-10">
          {/* Profile Card (Light) */}
          <div className="bg-white border border-slate-100 rounded-[40px] p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] border-l-4 border-l-primary relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-4 w-4 bg-primary/5 rounded-bl-full group-hover:scale-[20] transition-transform duration-700" />
            <h2 className="text-xs font-black text-slate-950 mb-10 uppercase tracking-[0.5em] relative">Identity Details</h2>
            <TradingViewWidget
                scriptUrl={`${scriptUrl}symbol-profile.js`}
                config={COMPANY_PROFILE_WIDGET_CONFIG(symbol)}
                height={440}
            />
          </div>

          {/* Financials Card (Light) */}
          <div className="bg-white border border-slate-100 rounded-[35px] p-8 shadow-2xl relative">
            <div className="flex items-center justify-between mb-8 relative">
                <h2 className="text-xs font-black text-slate-950 uppercase tracking-[0.5em]">Analytics</h2>
                <div className="h-1 w-12 bg-slate-100 rounded-full" />
            </div>
            <TradingViewWidget
                scriptUrl={`${scriptUrl}financials.js`}
                config={COMPANY_FINANCIALS_WIDGET_CONFIG(symbol)}
                height={460}
            />
          </div>
        </div>
      </section>

      {/* Footer Calibration */}
      <footer className="mt-20 py-16 border-t border-slate-50 flex items-center justify-center text-[10px] font-black uppercase tracking-[0.5em] text-slate-200">
          Secure Session Active
      </footer>
    </div>
  );
}
