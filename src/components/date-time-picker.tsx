
"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DateTimePickerProps {
    date: Date | undefined;
    setDate: (date: Date | undefined) => void;
}

export function DateTimePicker({ date, setDate }: DateTimePickerProps) {
    const handleDateSelect = (newDate: Date | undefined) => {
        if (!newDate) return;
        if (!date) {
            setDate(newDate);
            return;
        }
        const newFullDate = new Date(
            newDate.getFullYear(),
            newDate.getMonth(),
            newDate.getDate(),
            date.getHours(),
            date.getMinutes()
        );
        setDate(newFullDate);
    }
    
    const handleTimeChange = (type: 'h' | 'm', value: string) => {
        const newDate = date ? new Date(date) : new Date();
        if(type === 'h') newDate.setHours(parseInt(value));
        if(type === 'm') newDate.setMinutes(parseInt(value));
        setDate(newDate);
    }

    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
    const minutes = Array.from({ length: 4 }, (_, i) => (i * 15).toString().padStart(2, '0'));

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant={"outline"}
                    className={cn(
                        "w-full justify-start text-left font-normal transition-all focus:scale-[1.02] hover:scale-[1.01]",
                        !date && "text-muted-foreground"
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP, h:mm a") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleDateSelect}
                    initialFocus
                />
                <div className="p-3 border-t border-border">
                   <div className="flex items-center justify-center gap-2">
                     <Select onValueChange={(value) => handleTimeChange('h', value)} defaultValue={date?.getHours().toString().padStart(2, '0')}>
                        <SelectTrigger className="w-[80px]">
                            <SelectValue placeholder="Hour" />
                        </SelectTrigger>
                        <SelectContent>
                           {hours.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    :
                     <Select onValueChange={(value) => handleTimeChange('m', value)} defaultValue={date?.getMinutes().toString().padStart(2, '0')}>
                        <SelectTrigger className="w-[80px]">
                            <SelectValue placeholder="Min" />
                        </SelectTrigger>
                        <SelectContent>
                            {minutes.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                        </SelectContent>
                    </Select>
                   </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}
