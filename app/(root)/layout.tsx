import Header from "@/components/Header";
import { getSession } from "@/lib/firebase/session";
import { redirect } from "next/navigation";
import SideNavHandle from "@/components/SideNavHandle";

export const runtime = 'nodejs';

const Layout = async ({ children }: { children : React.ReactNode }) => {
    const session = await getSession();

    if(!session?.user) redirect('/sign-in');

    const user = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email || '',
    }

    return (
        <main className="min-h-screen text-slate-800 bg-[#f8fafc] relative">
            <Header user={user} />
            <SideNavHandle />

            <div className="max-w-[1550px] mx-auto px-6 md:px-12 py-12 md:py-20 lg:py-24 relative z-10">
                {children}
            </div>
        </main>
    )
}
export default Layout
