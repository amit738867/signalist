'use client'

import {NAV_ITEMS} from "@/lib/constants";
import Link from "next/link";
import {usePathname} from "next/navigation";
import { motion } from "framer-motion";

const NavItems = () => {
    const pathname = usePathname()

    const isActive = (path: string) => {
        if (path === '/') return pathname === '/';
        return pathname.startsWith(path);
    }

    return (
        <ul className="flex items-center gap-6 py-2">
            {NAV_ITEMS.map(({ href, label }) => {
                const active = isActive(href);

                return (
                    <li key={href} className="relative flex items-center justify-center">
                        <Link href={href} className="group relative">
                            {/* The Dot Navigation */}
                            <motion.div 
                                initial={false}
                                animate={{
                                    scale: active ? 1.5 : 1,
                                    backgroundColor: active ? "rgba(15, 23, 42, 1)" : "rgba(226, 232, 240, 1)"
                                }}
                                whileHover={{
                                    scale: 1.5,
                                    backgroundColor: active ? "rgba(15, 23, 42, 1)" : "rgba(15, 23, 42, 0.4)"
                                }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="h-2 w-2 rounded-full cursor-pointer shadow-sm"
                            />
                            
                            {/* Floating Label on Hover */}
                            <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-100 shadow-sm">
                                    {label}
                                </span>
                            </div>
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
}
export default NavItems
