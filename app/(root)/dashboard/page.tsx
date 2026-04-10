import TradingViewWidget from "@/components/TradingViewWidget";
import {
    HEATMAP_WIDGET_CONFIG,
    MARKET_DATA_WIDGET_CONFIG,
    MARKET_OVERVIEW_WIDGET_CONFIG,
    TOP_STORIES_WIDGET_CONFIG
} from "@/lib/constants";
import { Sparkles, Zap, Globe, LayoutGrid } from "lucide-react";

const Home = () => {
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

    return (
        <div className="flex flex-col gap-16 lg:gap-24 relative">
          {/* Header Node - Refined for Alignment */}
          <header className="flex flex-col gap-10 border-b border-slate-100 pb-20 relative px-4 md:px-0">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
                  <div className="flex flex-col gap-6 max-w-4xl order-2 lg:order-1">
                      <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-950 border border-slate-800 w-fit shadow-lg">
                          <Zap className="h-3.5 w-3.5 text-primary animate-pulse" />
                          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white">Status: Operational</span>
                      </div>
                      <h1 className="heading-large tracking-tighter uppercase leading-[0.85] text-slate-950">
                        Market <span className="text-primary italic">Dashboard</span>
                      </h1>
                      <p className="text-slate-500 text-xl md:text-2xl font-medium tracking-tight leading-relaxed max-w-2xl">
                          Real-time intelligence from global exchanges. Track market sentiment, monitor volume heaters, and stay ahead of the curve.
                      </p>
                  </div>
              </div>
          </header>

          <section className="hero-grid relative z-10">
              {/* Main Market Visualizer */}
              <div className="heatmap-wrapper shadow-[0_60px_120px_-30px_rgba(0,0,0,0.1)] bg-white border border-slate-100 rounded-[48px] p-2 hover:border-primary/20 transition-all duration-700">
                  <TradingViewWidget
                      title="Stock Heatmap"
                      scriptUrl={`${scriptUrl}stock-heatmap.js`}
                      config={HEATMAP_WIDGET_CONFIG}
                      height={600}
                  />
              </div>

              {/* Sidebar: Market Overview */}
              <div className="sidebar-wrapper">
                  <div className="glass-card rounded-[48px] p-10 bg-white overflow-hidden h-full flex flex-col gap-10 shadow-2xl border-slate-100">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <Globe className="h-6 w-6 text-primary" />
                            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-950">Global Regions</h2>
                         </div>
                         <Sparkles className="h-4 w-4 text-slate-100" />
                      </div>
                      <div className="flex-1 rounded-[32px] overflow-hidden border border-slate-50 shadow-inner">
                        <TradingViewWidget
                                title="Global Overview"
                                scriptUrl={`${scriptUrl}market-overview.js`}
                                config={MARKET_OVERVIEW_WIDGET_CONFIG}
                                height={440}
                        />
                      </div>
                  </div>
              </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 lg:gap-16 pt-12 relative z-10">
                {/* Market Pulse News */}
                <div className="xl:col-span-1 flex flex-col gap-10">
                    <h2 className="text-3xl font-black font-outfit uppercase tracking-tighter flex items-center gap-4 text-slate-950">
                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        Market <span className="text-primary italic">News</span>
                    </h2>
                    <div className="glass-card rounded-[48px] p-8 bg-white overflow-hidden h-[680px] border border-slate-100 shadow-xl">
                        <TradingViewWidget
                            scriptUrl={`${scriptUrl}timeline.js`}
                            config={TOP_STORIES_WIDGET_CONFIG}
                            height={620}
                        />
                    </div>
                </div>

                {/* Hot Quotes */}
                <div className="xl:col-span-2 flex flex-col gap-10">
                    <h2 className="text-3xl font-black font-outfit uppercase tracking-tighter text-slate-950 flex items-center gap-4">
                        <LayoutGrid className="h-6 w-6 text-primary" />
                        Live <span className="text-primary italic">Quotes</span>
                    </h2>
                    <div className="glass-card rounded-[48px] p-8 bg-white overflow-hidden h-[680px] border border-slate-100 shadow-2xl">
                        <TradingViewWidget
                            scriptUrl={`${scriptUrl}market-quotes.js`}
                            config={MARKET_DATA_WIDGET_CONFIG}
                            height={620}
                        />
                    </div>
                </div>
            </div>

            <footer className="mt-40 py-24 border-t border-slate-100 text-slate-400 text-xs flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1.5 w-24 bg-slate-50 rounded-b-full shadow-inner" />
                <div className="flex items-center gap-8">
                    <span className="font-medium tracking-tight whitespace-nowrap text-slate-400">© 2026 SIGNALIST Technologies. Real-time data by TradingView.</span>
                </div>
                <div className="flex gap-12 font-black uppercase tracking-[0.4em] text-[10px]">
                    <span className="hover:text-primary cursor-pointer transition-colors px-2">Integrations</span>
                    <span className="hover:text-primary cursor-pointer transition-colors px-2">Security</span>
                    <span className="hover:text-primary cursor-pointer transition-colors px-2">Status</span>
                </div>
            </footer>
        </div>
    )
}

export default Home;
