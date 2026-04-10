import { cookies } from "next/headers";
import { adminAuth } from "./admin";

export async function getSession() {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("firebase-session")?.value;

    if (!sessionCookie || !adminAuth) return null;

    try {
        const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true);
        return {
            user: {
                id: decodedClaims.uid,
                name: decodedClaims.name || decodedClaims.email?.split('@')[0] || "User",
                email: decodedClaims.email,
            }
        };
    } catch (error) {
        console.error("Session verification failed:", error);
        return null;
    }
}
