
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
        <div className="w-full">
            <div className={cn(
                "grid grid-cols-1 gap-4 items-end",
                 isOneWay ? "md:grid-cols-[1fr_1fr_1fr_1fr_auto]" : "md:grid-cols-[1fr_1fr_1fr_1fr_1fr_auto]"
            )}>
                <LocationAutocomplete onLocationSelect={setPickupLocation} placeholder="Pick-up Location" />

                {!isOneWay && (
                    <LocationAutocomplete onLocationSelect={setDropoffLocation} placeholder="Drop-off Location" />
                )}

                <DateTimePicker date={pickupDate} setDate={setPickupDate} />

                <DateTimePicker date={dropoffDate} setDate={setDropoffDate} />
                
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
                
                <Button size="lg" className="w-full transition-transform hover:scale-105 md:w-auto md:bg-transparent md:hover:bg-transparent md:p-0">
                    <Search className="mr-2 h-4 w-4 md:mr-0 md:h-6 md:w-6 text-primary font-bold" />
                    <span className="md:hidden">Find Cars</span>
                </Button>
            </div>
        </div>
    );
}

export function CarSearchForm() {
  return (
    <Card className="w-full mx-auto bg-card/80 backdrop-blur-md border shadow-2xl rounded-xl">
        <CardContent className="p-4 sm:p-6">
            <Tabs defaultValue="one-way" className="space-y-4">
                <TabsList className="grid w-fit grid-cols-2">
                    <TabsTrigger value="round-trip">Round Trip</TabsTrigger>
                    <TabsTrigger value="one-way">One-Way</TabsTrigger>
                </TabsList>
                <TabsContent value="round-trip">
                    <TripForm />
                </TabsContent>
                <TabsContent value="one-way">
                   <TripForm isOneWay />
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
  )
}
