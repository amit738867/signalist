"use client";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import SelectField from "@/components/forms/SelectField";
import { INVESTMENT_GOALS, PREFERRED_INDUSTRIES, RISK_TOLERANCE_OPTIONS } from "@/lib/constants";
import { CountrySelectField } from "@/components/forms/CountrySelectField";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTransition } from "react";
import { updateUserProfile } from "@/lib/actions/user.actions";
import { ShieldCheck, UserCog, Zap, Sparkles, Loader2 } from "lucide-react";

const OnboardingPage = ({ userEmail, userName }: { userEmail: string; userName: string }) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<SignUpFormData>({
        defaultValues: {
            country: 'US',
            investmentGoals: 'Growth',
            riskTolerance: 'Medium',
            preferredIndustry: 'Technology',
            fullName: userName || '',
            email: userEmail || '',
        },
        mode: 'onBlur'
    });

    const onSubmit = (data: SignUpFormData) => {
        startTransition(async () => {
            const result = await updateUserProfile(userEmail, data);
            if (result.success) {
                toast.success('Account ready. Redirecting to Dashboard.');
                router.push('/');
            } else {
                toast.error(result.error || 'Failed to synchronize preferences.');
            }
        });
    }

    return (
        <div className="max-w-5xl mx-auto py-24 px-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <header className="mb-20 flex flex-col items-center text-center">
                <div className="p-6 bg-white rounded-[32px] mb-10 shadow-2xl border border-slate-100 group hover:border-slate-800 transition-all duration-500">
                    <UserCog className="h-10 w-10 text-slate-950 group-hover:text-primary" />
                </div>
                <h1 className="heading-large tracking-tighter uppercase mb-6 leading-[0.85]">
                    Set up / <span className="text-primary italic">Account</span>
                </h1>
                <p className="text-slate-500 text-xl md:text-2xl font-medium max-w-3xl leading-relaxed tracking-tight">
                    Personalize your experience. We&apos;ll set up your news feed and alert sensitivity based on your strategy.
                </p>
            </header>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-16 bg-white p-12 md:p-20 rounded-[48px] border border-slate-100 shadow-[0_48px_100px_-20px_rgba(0,0,0,0.06)] relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-slate-900 group-hover:bg-primary transition-colors duration-700" />
                
                <div className="flex items-center gap-4 mb-4">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-950">Strategy Preferences</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <CountrySelectField
                        name="country"
                        label="Primary Market Jurisdiction"
                        control={control}
                        error={errors.country}
                        required
                    />

                    <SelectField
                        name="investmentGoals"
                        label="Core Investment Logic"
                        placeholder="Choose Strategy"
                        options={INVESTMENT_GOALS}
                        control={control}
                        error={errors.investmentGoals}
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <SelectField
                        name="riskTolerance"
                        label="Risk Exposure Threshold"
                        placeholder="Select Risk"
                        options={RISK_TOLERANCE_OPTIONS}
                        control={control}
                        error={errors.riskTolerance}
                        required
                    />

                    <SelectField
                        name="preferredIndustry"
                        label="Target Sector Focus"
                        placeholder="Choose Focus"
                        options={PREFERRED_INDUSTRIES}
                        control={control}
                        error={errors.preferredIndustry}
                        required
                    />
                </div>

                <Button 
                    type="submit" 
                    disabled={isPending}
                    className="yellow-btn h-20 w-full font-black text-lg tracking-[0.2em] uppercase group"
                >
                    {isPending ? (
                        <span className="flex items-center gap-3">
                            <Loader2 className="h-6 w-6 animate-spin" />
                            Synchronizing Calibration...
                        </span>
                    ) : (
                        <span className="flex items-center gap-4">
                            <Zap className="h-6 w-6 group-hover:scale-125 transition-transform" />
                            Complete Setup & Launch Dashboard
                        </span>
                    )}
                </Button>
            </form>
            
            <footer className="mt-16 text-center flex flex-col items-center gap-4">
                <Sparkles className="h-5 w-5 text-slate-100" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Encrypted Environment Configuration / Phase 0 Completed</span>
            </footer>
        </div>
    );
};

export default OnboardingPage;
