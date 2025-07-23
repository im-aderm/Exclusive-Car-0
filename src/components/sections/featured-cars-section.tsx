
"use client"

import { cars } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export function FeaturedCarsSection() {
  const featuredCars = cars.slice(0, 10);
  const autoplayPlugin = useRef(
    Autoplay({ delay: 3500, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplayPlugin.current]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Listen to carousel change
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <motion.section
      id="featured-cars"
      className="w-full py-12 md:py-20 bg-background"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 items-center">
          {/* Left text */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Featured Cars
            </h2>
            <p className="text-muted-foreground">
              Discover our top picks — curated for style, quality, and comfort.
            </p>
            <Button asChild variant="link" className="p-0 h-auto text-primary font-semibold group">
              <Link href="/#car-filters">
                View All Cars
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Carousel */}
          <div className="lg:col-span-2 flex flex-col">
            <Carousel ref={emblaRef} className="w-full">
              <CarouselContent className="-ml-4">
                {featuredCars.map((car) => (
                  <CarouselItem
                    key={car.id}
                    className="pl-4 basis-full sm:basis-1/2"
                  >
                    <motion.div
                      whileHover={{ scale: 1.03, y: -4 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="rounded-xl shadow-md overflow-hidden bg-background/80 backdrop-blur-sm border"
                    >
                      <div className="relative w-full h-48 sm:h-56 md:h-64">
                        <img
                          src="https://placehold.co/600x400.png"
                          alt={car.name}
                          className="w-full h-full object-cover"
                          data-ai-hint={`${car.type.toLowerCase()} car`}
                        />
                        <div className="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black/60 to-transparent">
                          <p className="text-white text-lg font-semibold">{car.name}</p>
                          <p className="text-gray-200 text-sm">From ${car.pricePerDay}/day</p>
                        </div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            {/* Dot indicators */}
            <div className="flex justify-center mt-4 space-x-2">
              {featuredCars.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    selectedIndex === idx ? "bg-primary" : "bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
