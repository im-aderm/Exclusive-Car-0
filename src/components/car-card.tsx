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
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative rounded-xl border border-transparent hover:border-primary transition-all overflow-hidden shadow-md hover:shadow-xl"
    >
      <Card className="flex flex-col bg-background/70 backdrop-blur-md">
        <CardHeader className="p-0 relative">
          {/* Carousel with gradient hover overlay */}
          <div className="relative">
            <Carousel className="w-full overflow-hidden">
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
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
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
      </Card>

      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-xl border-2 border-primary opacity-0 group-hover:opacity-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
