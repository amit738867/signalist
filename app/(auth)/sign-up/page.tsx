"use client";

import { useForm } from "react-hook-form";
import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";
import { INVESTMENT_GOALS, PREFERRED_INDUSTRIES, RISK_TOLERANCE_OPTIONS } from "@/lib/constants";
import { CountrySelectField } from "@/components/forms/CountrySelectField";
import FooterLink from "@/components/forms/FooterLink";
import { setSessionCookie, reportUserCreated } from "@/lib/actions/auth.actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { auth } from "@/lib/firebase/config";
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Chrome, ShieldCheck, Loader2, Sparkles, UserPlus } from "lucide-react";

const SignUp = () => {
    const router = useRouter()
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<SignUpFormData>({
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            country: 'US',
            investmentGoals: 'Growth',
            riskTolerance: 'Medium',
            preferredIndustry: 'Technology'
        },
        mode: 'onBlur'
    });

    const onSubmit = async (data: SignUpFormData) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            
            await updateProfile(userCredential.user, {
                displayName: data.fullName
            });

            const idToken = await userCredential.user.getIdToken();
            await setSessionCookie(idToken);
            await reportUserCreated(data);

            toast.success('Account created. Welcome, ' + data.fullName);
            router.push('/');
        } catch (e) {
            console.error('Sign up error:', e);
            toast.error('Registration failed', {
                description: e instanceof Error ? e.message : 'Error creating account.'
            })
        }
    }

    const handleGoogleSignUp = async () => {
        try {
            const provider = new GoogleAuthProvider();
            const userCredential = await signInWithPopup(auth, provider);
            const idToken = await userCredential.user.getIdToken();
            
            await setSessionCookie(idToken);
            
            // Redirect to onboarding for Google users to set preferences
            toast.success('Signed up with Google. Please complete your profile.');
            router.push('/onboarding');
        } catch (e) {
            console.error('Google sign up error:', e);
            toast.error('Google Sign Up failed');
        }
    }

    return (
        <div className="flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-2xl">
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                    <UserPlus className="h-4 w-4 text-primary" />
                    <span className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-400">Create Account</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black font-outfit text-slate-950 mb-6 tracking-[-0.08em] uppercase leading-none italic decoration-primary underline decoration-8 underline-offset-8">SIGN UP</h1>
                <p className="text-slate-500 text-xl font-medium tracking-tight">Set up your market preferences to get started.</p>
            </header>

            <div className="space-y-8 mb-12">
                <button 
                    onClick={handleGoogleSignUp} 
                    type="button" 
                    className="w-full h-16 flex items-center justify-center gap-4 bg-white border border-slate-200 hover:border-slate-950 hover:bg-slate-50 text-slate-950 rounded-3xl transition-all duration-500 font-black text-xs uppercase tracking-[0.2em] shadow-sm hover:shadow-2xl group"
                >
                    <Chrome className="w-5 h-5 text-primary group-hover:rotate-[360deg] transition-transform duration-1000" />
                    Sign Up with Google
                </button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100" /></div>
                    <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.6em]">
                        <span className="bg-slate-50 px-6 text-slate-300">Or Continue With</span>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InputField
                        name="fullName"
                        label="Full Legal Name"
                        placeholder="John Doe"
                        register={register}
                        error={errors.fullName}
                        validation={{ required: 'Name required' }}
                    />
                    <InputField
                        name="email"
                        label="Primary Email"
                        placeholder="support@signalist.app"
                        register={register}
                        error={errors.email}
                        validation={{ required: 'Email required' }}
                    />
                </div>

                <InputField
                    name="password"
                    label="Password"
                    placeholder="••••••••"
                    type="password"
                    register={register}
                    error={errors.password}
                    validation={{ required: 'Key required', minLength: { value: 8, message: 'Min 8 chars' } }}
                />

                <div className="p-10 bg-white rounded-[48px] border border-slate-100 space-y-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 h-2 w-32 bg-primary/20 group-hover:bg-primary transition-colors duration-700" />
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="h-5 w-5 text-primary" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-950">Market Preferences</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <CountrySelectField
                            name="country"
                            label="Target Market"
                            control={control}
                            error={errors.country}
                            required
                        />

                        <SelectField
                            name="investmentGoals"
                            label="Primary Strategy"
                            placeholder="Select Strategy"
                            options={INVESTMENT_GOALS}
                            control={control}
                            error={errors.investmentGoals}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <SelectField
                            name="riskTolerance"
                            label="Risk Exposure"
                            placeholder="Select Risk"
                            options={RISK_TOLERANCE_OPTIONS}
                            control={control}
                            error={errors.riskTolerance}
                            required
                        />

                        <SelectField
                            name="preferredIndustry"
                            label="Target Sector"
                            placeholder="Select Sector"
                            options={PREFERRED_INDUSTRIES}
                            control={control}
                            error={errors.preferredIndustry}
                            required
                        />
                    </div>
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
                            <Sparkles className="h-5 w-5 group-hover:scale-125 transition-transform" />
                            Create Account
                        </>
                    )}
                </button>

                <FooterLink text="Already have an account?" linkText="Sign In" href="/sign-in" />
            </form>
        </div>
    )
}
export default SignUp;
