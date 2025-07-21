
"use client"

import React from 'react'
import { Card, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { MapPin, Calendar, Car, Search } from 'lucide-react'

const carTypes = ["SUV", "Sedan", "Hatchback", "Convertible", "Truck", "Sports Car"];

const TripForm = ({ isOneWay }: { isOneWay?: boolean }) => (
    <div className="space-y-4">
        <div className="grid grid-cols-1 lg:flex lg:flex-row lg:items-end gap-2 space-y-4 lg:space-y-0">
            <div className="flex-1">
                <Label htmlFor="pickup-loc">Pick-up Location</Label>
                <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="pickup-loc" placeholder="Enter a city or airport" className="pl-10" />
                </div>
            </div>
            
            {isOneWay && (
                <div className="flex-1">
                    <Label htmlFor="dropoff-loc">Drop-off Location</Label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="dropoff-loc" placeholder="Enter a city or airport" className="pl-10" />
                    </div>
                </div>
            )}

            <div className="flex-1">
                <Label htmlFor="pickup-date">Pick-up Date</Label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="pickup-date" type="datetime-local" className="pl-10" defaultValue={new Date().toISOString().slice(0, 16)} />
                </div>
            </div>

            <div className="flex-1">
                <Label htmlFor="dropoff-date">Drop-off Date</Label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="dropoff-date" type="datetime-local" className="pl-10" defaultValue={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16)} />
                </div>
            </div>
            
            <div className="flex-1">
                 <Label>Car Type</Label>
                <Select>
                    <SelectTrigger>
                        <Car className="mr-2 h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Any Type" />
                    </SelectTrigger>
                    <SelectContent>
                        {carTypes.map(type => <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            
            <Button size="lg" className="w-full lg:w-auto h-10">
                <Search className="mr-2 h-4 w-4" />
                Find
            </Button>
        </div>
    </div>
);


export function CarSearchForm() {
  return (
    <Card className="w-full mx-auto max-w-lg lg:max-w-7xl bg-background/80 backdrop-blur-md border shadow-2xl">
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
