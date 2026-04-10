"use client";
import React, { useTransition } from "react";
import Link from "next/link";
import { Trash2, AlertCircle, ArrowUpCircle, ArrowDownCircle, Bell, Target } from "lucide-react";
import { deleteAlert } from "@/lib/actions/alert.actions";
import { AlertItem } from "@/database/models/alert.model";
import { toast } from "sonner";

interface SerializedAlert extends Omit<AlertItem, '_id'> {
    _id: string;
}

const AlertsList = ({ alerts, userEmail }: { alerts: SerializedAlert[]; userEmail: string }) => {
    const [isPending, startTransition] = useTransition();

    const handleDelete = async (id: string, name: string) => {
        startTransition(async () => {
            const result = await deleteAlert(userEmail, id);
            if (result.success) {
                toast.success(`Alert ${name} removed successfully.`);
            } else {
                toast.error(result.error || "Failed to remove alert.");
            }
        });
    };

    if (!alerts || alerts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500 bg-white rounded-[32px] border-dashed border-2 border-slate-100 shadow-sm">
                <div className="p-4 bg-slate-50 rounded-full mb-6">
                    <Bell className="h-8 w-8 text-slate-700" />
                </div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-700 mb-2 font-outfit">No Active Sentinels</h4>
                <p className="text-xs font-medium max-w-[200px] text-slate-700 leading-relaxed uppercase tracking-tight">Establish price targets in your watchlist to activate automated alerts.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3 mb-2 px-2">
                <Target className="h-5 w-5 text-primary" />
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-950 font-outfit">Active Thresholds</h3>
            </div>
            {alerts.map((alert) => (
                <div key={alert._id} className="flex flex-col gap-6 p-6 bg-white border border-slate-100 rounded-[32px] transition-all hover:border-slate-800 group relative overflow-hidden shadow-sm hover:shadow-2xl">
                    <div className="absolute top-0 right-0 h-1 w-24 bg-primary/10 rounded-bl-xl group-hover:bg-primary transition-all duration-500" />
                    <div className="flex justify-between items-start z-10 relative">
                        <Link href={`/stocks/${alert.symbol.toLowerCase()}`} className="flex-1">
                            <h4 className="font-outfit font-black text-slate-950 text-xl mb-1 tracking-tighter line-clamp-1 truncate pr-8 uppercase group-hover:text-primary transition-colors">{alert.alertName}</h4>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black uppercase px-2 py-1 rounded-lg bg-slate-900 text-white font-mono group-hover:bg-primary transition-colors">{alert.symbol}</span>
                                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{alert.company}</span>
                            </div>
                        </Link>
                        <button
                            disabled={isPending}
                            onClick={() => handleDelete(alert._id, alert.alertName)}
                            className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all disabled:opacity-50"
                        >
                            <Trash2 className="h-4.5 w-4.5" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50">
                        <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-slate-100 transition-colors">
                                {alert.alertType === 'upper' ? (
                                    <ArrowUpCircle className="h-6 w-6 text-primary" />
                                ) : (
                                    <ArrowDownCircle className="h-6 w-6 text-red-500" />
                                )}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">Condition</span>
                                <span className="text-xs font-black text-slate-950 uppercase leading-none tracking-tight">
                                    {alert.alertType === 'upper' ? 'Price Target Above' : 'Price Target Below'}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Threshold Target</span>
                            <span className="text-2xl font-black font-outfit text-primary tracking-tighter">
                                ${alert.threshold?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AlertsList;
