
"use client";

import React from "react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, MapPin, Car, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { cn } from "@/lib/utils";
import { format, addDays } from "date-fns";
import { DateRange } from "react-day-picker";

export function CarFilters() {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 7),
  });

  return (
    <div className="p-4 bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-white/30 dark:border-black/30 shadow-lg">
      <div className="flex flex-col md:flex-row items-center gap-4">
        
        <div className="flex-1 w-full flex items-center gap-2 bg-white/50 dark:bg-black/50 p-2 rounded-lg">
          <MapPin className="h-5 w-5 text-muted-foreground ml-2" />
          <Select>
            <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="sfo">San Francisco, CA</SelectItem>
                <SelectItem value="lax">Los Angeles, CA</SelectItem>
                <SelectItem value="den">Denver, CO</SelectItem>
                <SelectItem value="jfk">New York, NY</SelectItem>
                <SelectItem value="aus">Austin, TX</SelectItem>
                <SelectItem value="mia">Miami, FL</SelectItem>
                <SelectItem value="sea">Seattle, WA</SelectItem>
                <SelectItem value="ord">Chicago, IL</SelectItem>
                <SelectItem value="atl">Atlanta, GA</SelectItem>
                <SelectItem value="bos">Boston, MA</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 w-full flex items-center gap-2 bg-white/50 dark:bg-black/50 p-2 rounded-lg">
          <Car className="h-5 w-5 text-muted-foreground ml-2" />
          <Select>
            <SelectTrigger className="w-full border-0 bg-transparent focus:ring-0">
              <SelectValue placeholder="Car Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="suv">SUV</SelectItem>
              <SelectItem value="sedan">Sedan</SelectItem>
              <SelectItem value="hatchback">Hatchback</SelectItem>
              <SelectItem value="convertible">Convertible</SelectItem>
              <SelectItem value="truck">Truck</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant={"outline"}
              className={cn(
                "flex-1 w-full justify-start text-left font-normal bg-white/50 dark:bg-black/50 border-0 hover:bg-white/70 dark:hover:bg-black/70 p-2 rounded-lg h-10 md:h-auto md:p-2",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-5 w-5 ml-2" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, "LLL dd, y")} -{" "}
                    {format(date.to, "LLL dd, y")}
                  </>
                ) : (
                  format(date.from, "LLL dd, y")
                )
              ) : (
                <span>Pick a date range</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
        
        <Button className="w-full md:w-auto md:flex-initial" size="lg">
            <Search className="mr-2 h-4 w-4" />
            Search
        </Button>
      </div>
    </div>
  );
}

