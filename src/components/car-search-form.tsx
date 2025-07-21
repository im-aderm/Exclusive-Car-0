
"use client"

import React from 'react'
import { Card, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { MapPin, Calendar, Car, Search, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { Slider } from './ui/slider'
import { Checkbox } from './ui/checkbox'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible'

const locations = [
  "San Francisco, CA", "Los Angeles, CA", "New York, NY", "Denver, CO", 
  "Miami, FL", "Chicago, IL", "Austin, TX", "Seattle, WA", "Boston, MA", "Atlanta, GA"
];
const carTypes = ["SUV", "Sedan", "Hatchback", "Convertible", "Truck", "Sports Car"];
const features = [
    { id: "gps", label: "GPS Navigation" },
    { id: "babySeat", label: "Baby Seat" },
    { id: "bluetooth", label: "Bluetooth" },
    { id: "ac", label: "Air Conditioning" },
    { id: "sunroof", label: "Sunroof" },
    { id: "allWheelDrive", label: "All-Wheel Drive" }
];

const TripForm = ({ isOneWay }: { isOneWay?: boolean }) => (
    <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end md:gap-2 space-y-4 md:space-y-0">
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
            
            <Button size="lg" className="w-full md:w-auto">
                <Search className="mr-2 h-4 w-4" />
                Find
            </Button>
        </div>

        <Collapsible>
            <CollapsibleTrigger asChild>
                <Button variant="link" className="p-0 text-primary">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Advanced Filters
                    <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-6 pt-4">
                <div>
                    <Label>Price Range ($/day)</Label>
                    <Slider defaultValue={[50, 250]} max={500} step={10} className="mt-2" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>$0</span>
                        <span>$500</span>
                    </div>
                </div>
                <div>
                    <Label>Features</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mt-2">
                        {features.map(feature => (
                            <div key={feature.id} className="flex items-center space-x-2">
                                <Checkbox id={feature.id} />
                                <label htmlFor={feature.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    {feature.label}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            </CollapsibleContent>
        </Collapsible>
    </div>
);


export function CarSearchForm() {
  return (
    <Card className="w-full max-w-5xl bg-background/80 backdrop-blur-md border shadow-2xl">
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
