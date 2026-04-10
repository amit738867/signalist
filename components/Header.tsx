import Link from "next/link";
import NavItems from "@/components/NavItems";
import UserDropdown from "@/components/UserDropdown";
import {searchStocks} from "@/lib/actions/finnhub.actions";

const Header = async ({ user }: { user: User }) => {
    const initialStocks = await searchStocks();

    return (
        <header className="glass-header h-24 flex items-center shadow-[0_1px_0_0_rgba(0,0,0,0.03)] relative z-[200]">
            <div className="max-w-[1920px] w-full mx-auto px-8 md:px-16 flex justify-between items-center h-full">
                {/* Brand Identity */}
                <Link href="/" className="inline-block relative z-10 group">
                    <span className="text-2xl font-black font-outfit text-slate-950 uppercase tracking-[-0.08em] group-hover:tracking-tighter transition-all duration-700">
                        SIGNALIST
                    </span>
                </Link>
                
                {/* Central Protocol Navigator (3-Dots) */}
                <nav className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="flex items-center gap-1.5 p-3 px-6 bg-slate-50/50 rounded-full border border-slate-100/50 backdrop-blur-sm shadow-inner">
                        <NavItems />
                    </div>
                </nav>

                {/* Tactical Protocol Dropdown */}
                <div className="flex items-center gap-6">
                    <div className="h-10 w-[1px] bg-slate-100 hidden md:block" />
                    <UserDropdown user={user} initialStocks={initialStocks} />
                </div>
            </div>
        </header>
    )
}
export default Header;
