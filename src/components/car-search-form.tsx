
"use client"

import React from 'react'
import { Card, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { MapPin, Calendar, Car, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const carTypes = ["SUV", "Sedan", "Hatchback", "Convertible", "Truck", "Sports Car"];

const TripForm = ({ isOneWay }: { isOneWay?: boolean }) => (
    <div className="space-y-4">
        <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 items-end", isOneWay ? "lg:grid-cols-5" : "lg:grid-cols-6")}>
            <div>
                <Label htmlFor="pickup-loc">Pick-up Location</Label>
                <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="pickup-loc" placeholder="Enter a city or airport" className="pl-10 transition-all focus:scale-[1.02]" />
                </div>
            </div>
            
            {!isOneWay && (
                 <div>
                    <Label htmlFor="dropoff-loc">Drop-off Location</Label>
                    <div className="relative mt-1">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="dropoff-loc" placeholder="Same as pick-up" className="pl-10 transition-all focus:scale-[1.02]" />
                    </div>
                </div>
            )}

            <div>
                <Label htmlFor="pickup-date">Pick-up Date & Time</Label>
                <div className="relative mt-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="pickup-date" type="datetime-local" className="pl-10 transition-all focus:scale-[1.02]" defaultValue={new Date().toISOString().slice(0, 16)} />
                </div>
            </div>

            <div>
                <Label htmlFor="dropoff-date">Drop-off Date & Time</Label>
                <div className="relative mt-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="dropoff-date" type="datetime-local" className="pl-10 transition-all focus:scale-[1.02]" defaultValue={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16)} />
                </div>
            </div>
            
            <div>
                <Label>Car Type</Label>
                <Select>
                    <SelectTrigger className="mt-1 transition-all focus:scale-[1.02]">
                        <div className="flex items-center gap-2">
                        <Car className="h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Any Type" />
                        </div>
                    </SelectTrigger>
                    <SelectContent>
                        {carTypes.map(type => <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            
             <div className="lg:col-span-1">
                <Button size="lg" className="w-full transition-transform hover:scale-105">
                    <Search className="mr-2 h-4 w-4" />
                    Find Cars
                </Button>
            </div>
        </div>
    </div>
);


export function CarSearchForm() {
  return (
    <Card className="w-full mx-auto bg-background/80 backdrop-blur-md border shadow-2xl">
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
