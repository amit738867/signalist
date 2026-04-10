import {Label} from "@/components/ui/label";
import {Controller} from "react-hook-form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const SelectField = ({ name, label, placeholder, options, control, error, required = false }: SelectFieldProps) => {
    return (
        <div className="space-y-4">
            <Label htmlFor={name} className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-1 ml-0.5">
                {label}
            </Label>

            <Controller
                name={name}
                control={control}
                rules={{
                    required: required ? `Selection required` : false,
                }}
                render={({ field }) => (
                    <div className="flex flex-col gap-1">
                        <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="h-16 bg-white border border-slate-200 text-slate-950 font-black rounded-3xl px-6 focus:border-slate-800 transition-all outline-none shadow-sm hover:bg-slate-50">
                                <SelectValue placeholder={placeholder} />
                            </SelectTrigger>
                            <SelectContent className="bg-white border border-slate-200 text-slate-950 shadow-2xl rounded-[24px] overflow-hidden p-1 p-2">
                                {options.map((option) => (
                                    <SelectItem value={option.value} key={option.value} className="focus:bg-slate-50 focus:text-primary transition-colors cursor-pointer rounded-xl mx-1 my-1 font-black h-12 uppercase text-[11px] tracking-widest">
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {error && <p className="text-[10px] font-black text-red-500 mt-2 flex items-center gap-1 uppercase tracking-widest">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                            {error.message}
                        </p>}
                    </div>
                )}
            />
        </div>
    )
}
export default SelectField
