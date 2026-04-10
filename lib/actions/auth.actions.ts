'use server';

import { adminAuth } from "@/lib/firebase/admin";
import { inngest } from "@/lib/inngest/client";
import { cookies } from "next/headers";

export const signUpByAdmin = async ({ email, password, fullName, country, investmentGoals, riskTolerance, preferredIndustry }: SignUpFormData) => {
    console.log('Server: Starting signUpByAdmin for:', email);
    try {
        console.log('Server: Calling adminAuth.createUser...');
        if (!adminAuth) throw new Error("Firebase Admin not initialized");
        const user = await adminAuth.createUser({
            email,
            password,
            displayName: fullName,
        });
        console.log('Server: adminAuth.createUser responded:', !!user);

        if(user) {
            console.log('Server: Sending inngest event...');
            await inngest.send({
                name: 'app/user.created',
                data: { email, name: fullName, country, investmentGoals, riskTolerance, preferredIndustry }
            })
            console.log('Server: Inngest event sent.');
        }

        return { success: true, user }
    } catch (e) {
        console.log('Sign up failed', e)
        return { success: false, error: 'Sign up failed' }
    }
}

export const reportUserCreated = async ({ email, fullName, country, investmentGoals, riskTolerance, preferredIndustry }: Partial<SignUpFormData>) => {
    try {
        await inngest.send({
            name: 'app/user.created',
            data: { email, name: fullName, country, investmentGoals, riskTolerance, preferredIndustry }
        })
        return { success: true }
    } catch (e) {
        console.error("Failed to report user creation to Inngest:", e);
        return { success: false }
    }
}

export const setSessionCookie = async (idToken: string) => {
    try {
        const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
        if (!adminAuth) throw new Error("Firebase Admin not initialized");
        const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });
        const cookieStore = await cookies();
        
        cookieStore.set("firebase-session", sessionCookie, {
            maxAge: expiresIn / 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
        });

        return { success: true };
    } catch (e) {
        console.error("Failed to set session cookie:", e);
        return { success: false, error: "Failed to set session" };
    }
}

export const signOut = async () => {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("firebase-session");
        return { success: true };
    } catch (e) {
        console.log('Sign out failed', e)
        return { success: false, error: 'Sign out failed' }
    }
}
