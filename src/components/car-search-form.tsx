
"use client"

import React from 'react'
import { Card, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Button } from './ui/button'
import { Car, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DateTimePicker } from './date-time-picker'
import { addHours } from 'date-fns'
import { LocationAutocomplete } from './location-autocomplete'

const carTypes = ["SUV", "Sedan", "Hatchback", "Convertible", "Truck", "Sports Car"];

const TripForm = ({ isOneWay }: { isOneWay?: boolean }) => {
    const [pickupDate, setPickupDate] = React.useState<Date | undefined>(undefined);
    const [dropoffDate, setDropoffDate] = React.useState<Date | undefined>(undefined);
    const [pickupLocation, setPickupLocation] = React.useState(null);
    const [dropoffLocation, setDropoffLocation] = React.useState(null);


    React.useEffect(() => {
        const now = new Date();
        const initialPickup = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours());
        const initialDropoff = addHours(initialPickup, 4);

        setPickupDate(initialPickup);
        setDropoffDate(initialDropoff);
    }, []);


    return (
        <div className="space-y-4">
            <div className={cn(
                "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end",
                isOneWay && "lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]" // Custom grid for one-way on LG
            )}>
                <LocationAutocomplete onLocationSelect={setPickupLocation} placeholder="Pick-up Location" />

                {!isOneWay && (
                    <LocationAutocomplete onLocationSelect={setDropoffLocation} placeholder="Drop-off Location" />
                )}

                <DateTimePicker date={pickupDate} setDate={setPickupDate} />

                <DateTimePicker date={dropoffDate} setDate={setDropoffDate} />
                
                <div className="lg:col-span-1">
                    <Select>
                        <SelectTrigger className="transition-all focus:scale-[1.02] hover:scale-[1.01]">
                            <div className="flex items-center gap-2">
                            <Car className="h-4 w-4 text-muted-foreground" />
                            <SelectValue placeholder="Car Type" />
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            {carTypes.map(type => <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                
                 <div className={cn(
                    "md:col-span-3 lg:col-span-1",
                    isOneWay && "md:col-span-1"
                )}>
                    <Button size="lg" className="w-full transition-transform hover:scale-105">
                        <Search className="mr-2 h-4 w-4" />
                        Find Cars
                    </Button>
                </div>
            </div>
        </div>
    );
}

export function CarSearchForm() {
  return (
    <Card className="w-full mx-auto bg-card/80 backdrop-blur-md border shadow-2xl rounded-xl">
        <CardContent className="p-4 sm:p-6">
            <Tabs defaultValue="round-trip">
                <TabsList className="grid w-fit grid-cols-2">
                    <TabsTrigger value="round-trip">Round Trip</TabsTrigger>
                    <TabsTrigger value="one-way">One-Way</TabsTrigger>
                </TabsList>
                <TabsContent value="round-trip" className="pt-4">
                    <TripForm />
                </TabsContent>
                <TabsContent value="one-way" className="pt-4">
                   <TripForm isOneWay />
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
  )
}
