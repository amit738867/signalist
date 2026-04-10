/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import { Control, Controller, FieldError } from 'react-hook-form';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Check, ChevronsUpDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import countryList from 'react-select-country-list';

type CountrySelectProps = {
    name: string;
    label: string;
    control: Control<any>;
    error?: FieldError;
    required?: boolean;
};

const CountrySelect = ({
                           value,
                           onChange,
                       }: {
    value: string;
    onChange: (value: string) => void;
}) => {
    const [open, setOpen] = useState(false);

    // Get country options with flags
    const countries = countryList().getData();

    // Helper function to get flag emoji
    const getFlagEmoji = (countryCode: string) => {
        const codePoints = countryCode
            .toUpperCase()
            .split('')
            .map((char) => 127397 + char.charCodeAt(0));
        return String.fromCodePoint(...codePoints);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant='outline'
                    role='combobox'
                    aria-expanded={open}
                    className='h-16 w-full bg-white border border-slate-200 text-slate-950 font-black rounded-3xl px-6 focus:border-slate-800 transition-all outline-none shadow-sm hover:bg-slate-50 justify-between'
                >
                    {value ? (
                        <span className='flex items-center gap-3'>
                            <span className="text-xl">{getFlagEmoji(value)}</span>
                            <span className="uppercase tracking-tight">{countries.find((c) => c.value === value)?.label}</span>
                        </span>
                    ) : (
                        <span className="text-slate-300 uppercase tracking-widest text-[10px] font-black">Select Jurisdiction...</span>
                    )}
                    <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-20' />
                </Button>
            </PopoverTrigger>
            <PopoverContent
                className='w-[var(--radix-popover-trigger-width)] p-0 bg-white border border-slate-200 shadow-2xl rounded-[24px] overflow-hidden'
                align='start'
            >
                <Command className='bg-white'>
                    <div className="flex items-center px-4 border-b border-slate-50">
                        <Globe className="h-4 w-4 text-slate-300 mr-2" />
                        <CommandInput
                            placeholder='Search global nodes...'
                            className='h-12 w-full bg-transparent text-slate-950 font-bold placeholder:text-slate-200 text-sm outline-none'
                        />
                    </div>
                    <CommandEmpty className='py-6 text-center text-[10px] font-black uppercase tracking-widest text-slate-300'>
                        No Country Found.
                    </CommandEmpty>
                    <CommandList className='max-h-64 bg-white scrollbar-hide-default p-2'>
                        <CommandGroup className='bg-white'>
                            {countries.map((country) => (
                                <CommandItem
                                    key={country.value}
                                    value={`${country.label} ${country.value}`}
                                    onSelect={() => {
                                        onChange(country.value);
                                        setOpen(false);
                                    }}
                                    className='flex items-center justify-between px-4 py-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group'
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-xl">{getFlagEmoji(country.value)}</span>
                                        <span className="text-xs font-black text-slate-900 uppercase tracking-tight group-hover:text-primary transition-colors">{country.label}</span>
                                    </div>
                                    <Check
                                        className={cn(
                                            'h-4 w-4 text-primary transition-opacity',
                                            value === country.value ? 'opacity-100' : 'opacity-0'
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export const CountrySelectField = ({
                                       name,
                                       label,
                                       control,
                                       error,
                                       required = false,
                                   }: CountrySelectProps) => {
    return (
        <div className='space-y-4'>
            <Label htmlFor={name} className='flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-1 ml-0.5 leading-none'>
                {label}
            </Label>
            <Controller
                name={name}
                control={control}
                rules={{
                    required: required ? `Please select ${label.toLowerCase()}` : false,
                }}
                render={({ field }) => (
                    <CountrySelect value={field.value} onChange={field.onChange} />
                )}
            />
            {error && <p className='text-[10px] font-black text-red-500 mt-2 flex items-center gap-1 uppercase tracking-widest'>
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                {error.message}
            </p>}
            <p className='text-[10px] font-black uppercase tracking-widest text-slate-200 ml-1'>
                Regional Data Settings
            </p>
        </div>
    );
};
