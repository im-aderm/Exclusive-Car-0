"use client";

import Image from "next/image";
import { Car } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Fuel, Users, MapPin, Star } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";


export function CarCard({ car }: { car: Car }) {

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
        <div className="flex justify-between items-start">
            <CardTitle>{car.name}</CardTitle>
            <div className="flex items-center gap-1 flex-shrink-0">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold text-sm">{car.rating.toFixed(1)}</span>
            </div>
        </div>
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
        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href={`/cars/${car.id}`}>Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
