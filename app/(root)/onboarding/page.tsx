import { getSession } from "@/lib/firebase/session";
import { redirect } from "next/navigation";
import OnboardingClient from "./OnboardingClient";

export default async function OnboardingPage() {
    const session = await getSession();
    if (!session?.user?.email) redirect("/sign-in");

    return (
        <div className="container py-20 min-h-screen">
            <OnboardingClient 
                userEmail={session.user.email} 
                userName={session.user.name || ''} 
            />
        </div>
    );
}
