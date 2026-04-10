'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {LogOut, Settings, User as UserIcon} from "lucide-react";
import NavItems from "@/components/NavItems";
import { signOut as firebaseSignOut } from "firebase/auth";
import { auth } from "@/lib/firebase/config";
import { signOut } from "@/lib/actions/auth.actions";

const UserDropdown = ({ user, initialStocks }: {user: User, initialStocks: StockWithWatchlistStatus[]}) => {
    const router = useRouter();

    const handleSignOut = async () => {
        try {
            await firebaseSignOut(auth);
            await signOut();
            router.push("/sign-in");
            router.refresh(); 
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    return (
        <DropdownMenu scroll-lock="false">
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 p-1.5 hover:bg-slate-800/50 rounded-full transition-all">
                    <Avatar className="h-8 w-8 ring-1 ring-slate-800 ring-offset-1 ring-offset-background transition-all hover:ring-primary">
                        <AvatarFallback className="bg-primary text-slate-950 text-xs font-black uppercase">
                            {user.name ? user.name.charAt(0) : 'U'}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:flex flex-col items-start pr-2">
                        <span className='text-xs font-semibold text-slate-100'>
                            {user.name}
                        </span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 bg-slate-900/90 backdrop-blur-xl border-slate-800 p-2 shadow-2xl rounded-2xl">
                <DropdownMenuLabel className="mb-2">
                    <div className="flex items-center gap-3 p-2 bg-slate-800/30 rounded-xl">
                        <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-primary text-slate-950 font-black">
                                {user.name ? user.name.charAt(0) : 'U'}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col overflow-hidden">
                            <span className='text-sm font-bold text-slate-100 truncate'>
                                {user.name}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono truncate">{user.email}</span>
                        </div>
                    </div>
                </DropdownMenuLabel>
                
                <DropdownMenuSeparator className="bg-slate-800/50"/>
                
                <DropdownMenuItem className="p-2 gap-2 text-slate-300 hover:bg-slate-800/50 rounded-lg cursor-pointer transition-colors outline-none focus:bg-slate-800/50">
                    <UserIcon className="h-4 w-4" />
                    <span className="text-xs font-medium">My Profile</span>
                </DropdownMenuItem>

                <DropdownMenuItem className="p-2 gap-2 text-slate-300 hover:bg-slate-800/50 rounded-lg cursor-pointer transition-colors outline-none focus:bg-slate-800/50">
                    <Settings className="h-4 w-4" />
                    <span className="text-xs font-medium">Settings</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-slate-800/50"/>
                
                <DropdownMenuItem onClick={handleSignOut} className="p-2 gap-2 text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer transition-colors outline-none focus:bg-red-500/10">
                    <LogOut className="h-4 w-4" />
                    <span className="text-xs font-bold">Sign Out</span>
                </DropdownMenuItem>
                
                <div className="sm:hidden mt-2 p-2 pt-4 border-t border-slate-800/50">
                    <NavItems initialStocks={initialStocks} />
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
export default UserDropdown
