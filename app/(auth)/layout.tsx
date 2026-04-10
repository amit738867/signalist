import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/firebase/session";
import { redirect } from "next/navigation";
import { Star } from "lucide-react";

export const runtime = 'nodejs';

const Layout = async ({ children }: { children : React.ReactNode }) => {
    const session = await getSession();

    if(session?.user) redirect('/')

    return (
        <main className="auth-layout min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-50">
            {/* Left Protocol Terminal */}
            <section className="flex flex-col p-10 md:p-20 lg:p-32 bg-slate-50/50 backdrop-blur-3xl scrollbar-hide-default relative overflow-hidden">
                <div className="absolute -top-24 -left-24 h-96 w-96 bg-primary/5 rounded-full blur-3xl opacity-50" />
                
                <Link href="/" className="mb-20 inline-block relative z-10 group">
                    <span className="text-4xl font-black font-outfit text-slate-950 uppercase tracking-[-0.1em] group-hover:tracking-tighter transition-all duration-1000">
                        SIGNALIST
                    </span>
                </Link>

                <div className="flex-1 relative z-10">{children}</div>
            </section>

            {/* Right Intelligence Visualizer */}
            <section className="hidden lg:flex flex-col justify-end p-20 bg-white border-l border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-1/2 w-1/2 bg-gradient-to-bl from-primary/5 via-transparent to-transparent opacity-40 blur-3xl" />
                
                <div className="z-10 relative mb-20 max-w-xl">
                    <div className="h-1.5 w-24 bg-primary mb-12 rounded-full shadow-[0_0_20px_rgba(5,150,105,0.4)]" />
                    <blockquote className="text-4xl md:text-5xl font-black font-outfit text-slate-950 mb-12 tracking-[-0.04em] leading-[1.05] italic">
                        &quot;Signalist transformed our market monitoring. The dashboard is flawless, providing a 40% uptick in research efficiency.&quot;
                    </blockquote>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-10">
                        <div className="flex flex-col gap-1">
                            <cite className="text-sm font-black text-slate-950 uppercase tracking-widest not-italic">Marcus Vencel</cite>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Lead Intelligence Architect</p>
                        </div>
                        <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-4 h-4 text-primary fill-primary" />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="relative h-[440px] w-full rounded-[48px] overflow-hidden border border-slate-200 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.15)] group">
                    <Image 
                        src="/assets/images/dashboard.png" 
                        alt="Dashboard Preview" 
                        fill 
                        className="object-cover object-left-top scale-100 group-hover:scale-110 transition-transform duration-[2s] ease-out opacity-90 group-hover:opacity-100" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                </div>
            </section>
        </main>
    )
}
export default Layout;
