"use client";
import React, { useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createAlert } from "@/lib/actions/alert.actions";
import { toast } from "sonner";
import { Loader2, BellPlus, ShieldAlert, Target, Zap, Globe } from "lucide-react";

interface AlertModalProps {
  symbol: string;
  company: string;
  userEmail: string;
  trigger?: React.ReactNode;
}

const AlertModal = ({ symbol, company, userEmail, trigger }: AlertModalProps) => {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [formData, setFormData] = useState({
    name: `${symbol} Sentinel`,
    type: "upper" as "upper" | "lower",
    threshold: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.threshold) return toast.error("Set a threshold before activation.");

    startTransition(async () => {
      const result = await createAlert(userEmail, {
        symbol,
        company,
        alertName: formData.name,
        alertType: formData.type,
        threshold: parseFloat(formData.threshold),
      });

      if (result.success) {
        toast.success(`Alert created: ${symbol} is monitored at $${formData.threshold}`);
        setOpen(false);
        setFormData({ name: `${symbol} Sentinel`, type: "upper", threshold: "" });
      } else {
        toast.error(result.error || "Failed to synchronize sentinel.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="flex items-center gap-2 yellow-btn">
            <BellPlus className="h-4 w-4" />
            Create Alert
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px] bg-white border border-slate-200 p-0 overflow-hidden rounded-[40px] shadow-2xl">
        <div className="bg-slate-950 p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 bg-primary/10 rounded-bl-full blur-3xl opacity-50" />
            <DialogHeader>
              <DialogTitle className="text-3xl font-black font-outfit text-white flex items-center gap-4 uppercase tracking-tighter relative">
                <ShieldAlert className="h-8 w-8 text-primary" />
                Alert <span className="text-primary italic">Sentinel</span>
              </DialogTitle>
            </DialogHeader>
            <p className="text-slate-400 text-sm mt-4 font-medium max-w-[300px] leading-relaxed relative uppercase tracking-tight">Configure an automated price trigger for price monitoring.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-10 bg-white">
          <div className="grid grid-cols-2 gap-8 pb-2">
             <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 ml-1">Asset Identity</span>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between shadow-inner">
                    <span className="font-black text-slate-950 font-outfit text-lg uppercase tracking-tighter">{symbol}</span>
                    <span className="text-[10px] font-black text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">LIVE</span>
                </div>
             </div>
             <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 ml-1">Company</span>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between shadow-inner">
                    <span className="text-xs font-black text-slate-600 truncate max-w-[120px] uppercase tracking-tight">{company}</span>
                </div>
             </div>
          </div>

          <div className="space-y-4">
            <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-1">Sentinel Identifier</Label>
            <div className="relative">
                <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-16 bg-white border-slate-200 text-slate-950 rounded-2xl px-6 font-bold text-base focus:border-slate-950 transition-all placeholder:text-slate-200 shadow-sm"
                placeholder="e.g. BTC Moon Watch"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-20">
                    <Globe className="h-5 w-5" />
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-1">Logic Condition</Label>
              <Select 
                value={formData.type} 
                onValueChange={(v: "upper" | "lower") => setFormData({ ...formData, type: v })}
              >
                <SelectTrigger className="h-16 bg-white border-slate-200 text-slate-950 rounded-2xl px-6 font-bold focus:border-slate-950 transition-all shadow-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 text-slate-950 rounded-2xl overflow-hidden p-1 shadow-2xl">
                  <SelectItem value="upper" className="focus:bg-slate-50 focus:text-primary font-bold rounded-xl h-12">Price Above</SelectItem>
                  <SelectItem value="lower" className="focus:bg-slate-50 focus:text-red-500 font-bold rounded-xl h-12">Price Below</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <Label htmlFor="threshold" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-1">Price Threshold ($)</Label>
              <div className="relative">
                <Input
                    id="threshold"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.threshold}
                    onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
                    className="h-16 bg-white border-slate-200 text-slate-950 rounded-2xl px-6 font-bold text-base focus:border-slate-950 transition-all placeholder:text-slate-200 shadow-sm"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2">
                    <Target className="h-6 w-6 text-slate-200" />
                  </div>
              </div>
            </div>
          </div>
          
          <DialogFooter className="pt-8">
            <Button 
                type="submit" 
                className="yellow-btn h-16 w-full font-black text-sm tracking-[0.3em] uppercase group"
                disabled={isPending}
            >
              {isPending ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                  <>
                    <Zap className="h-5 w-5 mr-3 group-hover:scale-125 transition-transform" />
                    Create Alert
                  </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AlertModal;
