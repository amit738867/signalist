"use client";

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import InputField from '@/components/forms/InputField';
import FooterLink from '@/components/forms/FooterLink';
import { setSessionCookie } from "@/lib/actions/auth.actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/config";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Chrome, Lock, Loader2, Sparkles, Terminal } from "lucide-react";

const SignIn = () => {
    const router = useRouter()
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignInFormData>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onBlur',
    });

    const onSubmit = async (data: SignInFormData) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
            const idToken = await userCredential.user.getIdToken();
            
            const result = await setSessionCookie(idToken);
            if(result.success) {
                toast.success('Sign in successful. Welcome back.');
                router.push('/');
            } else {
                toast.error('Session error: Could not sign in.');
            }
        } catch (e) {
            console.error('Sign in error:', e);
            toast.error('Sign In Failed', {
                description: e instanceof Error ? e.message : 'Invalid credentials provided.'
            })
        }
    }

    const handleGoogleSignIn = async () => {
        try {
            const provider = new GoogleAuthProvider();
            const userCredential = await signInWithPopup(auth, provider);
            const idToken = await userCredential.user.getIdToken();
            
            const result = await setSessionCookie(idToken);
            if(result.success) {
                toast.success('Signed in with Google');
                router.push('/');
            }
        } catch (e) {
            console.error('Google sign in error:', e);
            toast.error('Google Sign In Error');
        }
    }

    return (
        <div className="flex flex-col animate-in fade-in slide-in-from-bottom-6 duration-1000 max-w-xl">
            <header className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                    <Terminal className="h-4 w-4 text-primary" />
                    <span className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-400">Account Access</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black font-outfit text-slate-950 mb-6 tracking-[-0.08em] uppercase leading-none italic decoration-primary underline decoration-8 underline-offset-8">WELCOME</h1>
                <p className="text-slate-500 text-xl font-medium tracking-tight">Sign in to your account to monitor the market.</p>
            </header>

            <div className="space-y-10">
                <button 
                    onClick={handleGoogleSignIn} 
                    type="button" 
                    className="w-full h-16 flex items-center justify-center gap-4 bg-white border border-slate-200 hover:border-slate-950 hover:bg-slate-50 text-slate-950 rounded-3xl transition-all duration-500 font-black text-xs uppercase tracking-[0.2em] shadow-sm hover:shadow-2xl group"
                >
                    <Chrome className="w-5 h-5 text-primary group-hover:rotate-[360deg] transition-transform duration-1000" />
                    Sign In with Google
                </button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100" /></div>
                    <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.6em]">
                        <span className="bg-slate-50 px-6 text-slate-300">Or Continue With</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    <div className="flex flex-col gap-6">
                        <InputField
                            name="email"
                            label="Email Address"
                            placeholder="support@signalist.app"
                            register={register}
                            error={errors.email}
                            validation={{
                                required: 'Email required',
                                pattern: {
                                    value: /^\w+@\w+\.\w+$/,
                                    message: 'Invalid email format'
                                }
                            }}
                        />

                        <InputField
                            name="password"
                            label="Password"
                            placeholder="••••••••"
                            type="password"
                            register={register}
                            error={errors.password}
                            validation={{
                                required: 'Key required',
                                minLength: { value: 8, message: 'Minimum 8 characters' }
                            }}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={isSubmitting} 
                        className="yellow-btn w-full mt-6 flex items-center justify-center gap-3 group h-20 text-sm shadow-[0_30px_60px_-15px_rgba(5,150,105,0.3)] hover:shadow-primary/40"
                    >
                        {isSubmitting ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <>
                                <Lock className="h-4 w-4 group-hover:scale-125 transition-transform" />
                                Sign In
                            </>
                        )}
                    </button>

                    <FooterLink text="Need an account?" linkText="Create an Account" href="/sign-up" />
                </form>
            </div>
        </div>
    );
};
export default SignIn;
