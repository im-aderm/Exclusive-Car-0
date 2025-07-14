"use client";

import Image from "next/image";
import { Car } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Fuel, Users, MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";
import React from "react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function CarCard({ car }: { car: Car }) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });
  const { toast } = useToast();
  const router = useRouter();

  const handleBooking = () => {
    toast({
      title: "Booking Successful!",
      description: `You have booked the ${car.name}.`,
    });
    // In a real app, you would handle state management differently.
    // We use a query param to simulate a new booking on the next page.
    router.push('/bookings?new=true');
  };

  const days = date?.from && date?.to ? Math.round((date.to.getTime() - date.from.getTime()) / (1000 * 3600 * 24)) : 0;
  const total = days * car.pricePerDay;

  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        <Carousel className="w-full rounded-t-lg overflow-hidden">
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
      </CardHeader>
      <CardContent className="flex-grow pt-6">
        <CardTitle>{car.name}</CardTitle>
        <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
          <MapPin className="w-4 h-4" />
          <span>{car.location}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="secondary" className="flex items-center gap-1"><Users className="w-3 h-3" />{car.seats} Seats</Badge>
          <Badge variant="secondary" className="flex items-center gap-1"><Fuel className="w-3 h-3" />{car.fuelType}</Badge>
          <Badge variant="secondary">{car.type}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="text-2xl font-bold">
          ${car.pricePerDay} <span className="text-sm font-normal text-muted-foreground">/ day</span>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Book Now</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Book {car.name}</DialogTitle>
              <DialogDescription>
                Complete your booking details below.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" defaultValue="Your Name" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">Email</Label>
                <Input id="email" type="email" defaultValue="your.email@example.com" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dates" className="text-right">Dates</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="date"
                      variant={"outline"}
                      className={cn(
                        "w-[240px] justify-start text-left font-normal col-span-3",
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
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="text-right font-bold text-lg col-span-4">
                Total: ${total.toFixed(2)}
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Close</Button>
              </DialogClose>
              <DialogClose asChild>
                 <Button type="submit" onClick={handleBooking}>Confirm Booking</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
