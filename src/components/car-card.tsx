
"use client";

import Image from "next/image";
import { Car } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Fuel, Users, MapPin } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function CarCard({ car }: { car: Car }) {
  const MotionCard = motion(Card);

  return (
    <MotionCard
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-col bg-background/70 backdrop-blur-md shadow-md hover:shadow-xl rounded-xl"
    >
      <CardHeader className="p-0 relative">
        <div className="relative overflow-hidden rounded-t-xl">
          <Carousel className="w-full">
            <CarouselContent>
              {car.images.map((img, i) => (
                <CarouselItem key={i}>
                  <div className="aspect-video relative">
                    <Image
                      src={img}
                      alt={`${car.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        </div>
      </CardHeader>

      <CardContent className="flex-grow p-4 space-y-2">
        <CardTitle className="text-lg font-semibold">{car.name}</CardTitle>

        <div className="flex items-center gap-2 text-muted-foreground text-xs">
          <MapPin className="w-3 h-3" />
          <span>{car.location}</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          <Badge variant="secondary" className="flex items-center gap-1 text-xs">
            <Users className="w-3 h-3" /> {car.seats} Seats
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1 text-xs">
            <Fuel className="w-3 h-3" /> {car.fuelType}
          </Badge>
          <Badge variant="secondary" className="text-xs">{car.type}</Badge>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col items-start p-4 pt-0 gap-3">
        <div className="text-base font-semibold">
          ${car.pricePerDay}
          <span className="text-xs font-normal text-muted-foreground"> / day</span>
        </div>
        <Button
          asChild
          size="sm"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Link href={`/cars/${car.id}`}>Book Now</Link>
        </Button>
      </CardFooter>
    </MotionCard>
  );
}
