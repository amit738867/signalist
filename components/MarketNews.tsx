import React from "react";
import Image from "next/image";
import { ExternalLink, Calendar, Newspaper, ArrowRight, Globe } from "lucide-react";

interface MarketNewsProps {
  news?: MarketNewsArticle[];
}

const MarketNews = ({ news }: MarketNewsProps) => {
  if (!news || news.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white rounded-[48px] border border-dashed border-slate-100 shadow-sm text-slate-300">
        <div className="p-6 bg-slate-50 rounded-full mb-8 shadow-inner">
            <Newspaper className="h-12 w-12 text-slate-100" />
        </div>
        <h4 className="text-xl font-black uppercase tracking-[0.2em] text-slate-950 font-outfit mb-4 italic">No News</h4>
        <p className="text-sm font-medium text-slate-400 max-w-sm text-center leading-relaxed font-inter">No relevant intelligence detected in your monitored sectors. Awaiting data calibration.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {news.map((article) => (
        <a
          key={article.id}
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-6 p-8 bg-white rounded-[40px] border border-slate-100 hover:border-slate-800 transition-all duration-500 group overflow-hidden relative shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] hover:shadow-2xl"
        >
          {article.image && (
            <div className="relative w-full h-60 rounded-[30px] overflow-hidden bg-slate-50 border border-slate-100">
              <Image
                src={article.image}
                alt={article.headline}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <div className="flex items-center gap-3 text-white font-black text-xs uppercase tracking-[0.3em] scale-90 group-hover:scale-100 transition-transform">
                    <Globe className="h-5 w-5 text-primary" />
                    Connect Source
                 </div>
              </div>
            </div>
          )}
          
          <div className="flex flex-col flex-1 gap-6 px-1">
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 bg-slate-950 text-white text-[10px] font-black uppercase rounded-xl tracking-[0.3em] font-mono group-hover:bg-primary transition-colors">
                {article.source}
              </span>
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <Calendar className="h-4 w-4" />
                {new Date(article.datetime * 1000).toLocaleDateString()}
              </div>
            </div>
            
            <h3 className="text-2xl font-black font-outfit text-slate-950 line-clamp-2 leading-[1.1] group-hover:text-primary transition-colors uppercase tracking-tighter">
              {article.headline}
            </h3>
            
            <p className="text-sm text-slate-500 font-medium line-clamp-3 leading-relaxed tracking-tight group-hover:text-slate-600 transition-colors">
              {article.summary}
            </p>
            
            <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[10px] font-black font-mono text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 group-hover:bg-slate-950 group-hover:text-white group-hover:border-slate-950 transition-all uppercase tracking-widest">
                    #{article.related || article.category}
                </span>
                <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform">
                    Expand Feed <ArrowRight className="h-4 w-4" />
                </div>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
};

export default MarketNews;
