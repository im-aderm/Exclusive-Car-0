
"use client"

import React from 'react'
import { Card, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Button } from './ui/button'
import { MapPin, Car, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DateTimePicker } from './date-time-picker'
import { addHours } from 'date-fns'

const carTypes = ["SUV", "Sedan", "Hatchback", "Convertible", "Truck", "Sports Car"];

const TripForm = ({ isOneWay }: { isOneWay?: boolean }) => {
    const [pickupDate, setPickupDate] = React.useState<Date | undefined>(undefined);
    const [dropoffDate, setDropoffDate] = React.useState<Date | undefined>(undefined);

    React.useEffect(() => {
        const now = new Date();
        const initialPickup = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours());
        const initialDropoff = addHours(initialPickup, 4);

        setPickupDate(initialPickup);
        setDropoffDate(initialDropoff);
    }, []);


    return (
        <div className="space-y-4">
            <div className={cn("grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end")}>
                <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input id="pickup-loc" placeholder="Pick-up Location" className="pl-10 transition-all focus:scale-[1.02] hover:scale-[1.01]" />
                </div>
                
                {!isOneWay && (
                     <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                        <Input id="dropoff-loc" placeholder="Drop-off Location" className="pl-10 transition-all focus:scale-[1.02] hover:scale-[1.01]" />
                    </div>
                )}

                <DateTimePicker date={pickupDate} setDate={setPickupDate} placeholder="Pick-up Date & Time" />

                <DateTimePicker date={dropoffDate} setDate={setDropoffDate} placeholder="Drop-off Date & Time" />
                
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
                
                 <div className={cn("md:col-span-1", isOneWay ? "lg:col-span-2" : "lg:col-span-1")}>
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
