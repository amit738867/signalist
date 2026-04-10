import React from 'react'
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {cn} from "@/lib/utils";

const InputField = ({ name, label, placeholder, type = "text", register, error, validation, disabled, value }: FormInputProps) => {
    return (
        <div className="space-y-4">
            <Label htmlFor={name} className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-1 ml-0.5 leading-none">
                {label}
            </Label>
            <div className="relative group">
                <Input
                    type={type}
                    id={name}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    className={cn('h-16 bg-white border border-slate-200 text-slate-950 font-black rounded-3xl px-8 focus:border-slate-800 transition-all placeholder:text-slate-200 outline-none shadow-sm hover:bg-slate-50', { 
                        'opacity-50 cursor-not-allowed': disabled, 
                        'border-red-500 focus:border-red-600 focus:ring-red-100': !!error 
                    })}
                    {...register(name, validation)}
                />
            </div>
            {error && <p className="text-[10px] font-black text-red-500 mt-2 flex items-center gap-1 uppercase tracking-widest leading-none">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                {error.message}
            </p>}
        </div>
    )
}
export default InputField
