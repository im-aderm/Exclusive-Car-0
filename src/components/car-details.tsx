"use client";

import Image from "next/image";
import React from "react";
import { addDays, format } from "date-fns";
import { DateRange } from "react-day-picker";
import { Car } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Fuel, Users, MapPin, Calendar as CalendarIcon, CheckCircle } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Separator } from "./ui/separator";
import { bookings } from "@/lib/data";

export function CarDetails({ car }: { car: Car }) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });
  const { toast } = useToast();
  const router = useRouter();

  const handleBooking = () => {
    if (!date?.from || !date?.to) {
      toast({
        title: "Incomplete Dates",
        description: "Please select a start and end date.",
        variant: "destructive",
      });
      return;
    }

    const days = Math.round((date.to.getTime() - date.from.getTime()) / (1000 * 3600 * 24));
    const total = days * car.pricePerDay;
    
    // In a real app, this would come from the authenticated user session
    const mockUser = { name: "Jane Smith", email: "jane.smith@example.com" };
    const newBookingId = `b${bookings.length + 1}`;

    const newBooking = {
      id: newBookingId,
      carId: car.id,
      userId: 'u2', // Mock user ID
      startDate: date.from,
      endDate: date.to,
      totalPrice: total,
      status: 'Confirmed' as const,
      createdAt: new Date(),
      car,
      user: mockUser,
    };
    
    bookings.push(newBooking);

    toast({
      title: "Booking Successful!",
      description: `You have booked the ${car.name}.`,
    });
    router.push(`/bookings/${newBookingId}`);
  };

  const days = date?.from && date?.to ? Math.max(1, Math.ceil((date.to.getTime() - date.from.getTime()) / (1000 * 3600 * 24))) : 0;
  const total = days * car.pricePerDay;

  return (
    <div className="flex flex-col gap-8">
       <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {car.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {car.type} - {car.location}
        </p>
      </header>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Carousel className="w-full rounded-lg overflow-hidden border">
                <CarouselContent>
                    {car.images.map((img, i) => (
                    <CarouselItem key={i}>
                        <div className="aspect-video relative">
                        <Image src={img} alt={`${car.name} view ${i + 1}`} fill className="object-cover" data-ai-hint={`${car.type.toLowerCase()} car`} />
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-4" />
                <CarouselNext className="absolute right-4" />
            </Carousel>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Features</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                        {car.features.map(feature => (
                            <li key={feature} className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-primary" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                     <Separator className="my-6" />
                    <div className="flex flex-wrap gap-4">
                        <Badge variant="secondary" className="flex items-center gap-1 text-base p-2"><Users className="w-4 h-4" />{car.seats} Seats</Badge>
                        <Badge variant="secondary" className="flex items-center gap-1 text-base p-2"><Fuel className="w-4 h-4" />{car.fuelType}</Badge>
                        <Badge variant="secondary" className="text-base p-2">{car.type}</Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div>
            <Card className="sticky top-24">
                <CardHeader>
                    <CardTitle>Booking</CardTitle>
                    <CardDescription>Select your dates to book this car.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                     <div className="text-3xl font-bold">
                        ${car.pricePerDay} <span className="text-sm font-normal text-muted-foreground">/ day</span>
                    </div>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            id="date"
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                            )}
                            >
                            <CalendarIcon className="mr-2 h-4 w-4" />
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
                                <span>Pick a date</span>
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
                            numberOfMonths={1}
                            />
                        </PopoverContent>
                    </Popover>
                    <Separator />
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">{days} days</span>
                        <span className="font-bold text-lg">${total.toFixed(2)}</span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleBooking} className="w-full">Confirm Booking</Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
