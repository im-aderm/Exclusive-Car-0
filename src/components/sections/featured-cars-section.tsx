"use client"

import { CarCard } from "@/components/car-card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { cars } from "@/lib/data";
import { motion } from "framer-motion";
import Link from "next/link";

export function FeaturedCarsSection() {
  const featuredCars = cars.slice(0, 6);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      id="car-filters"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-3xl font-bold tracking-tight text-center">Featured Fleet</h2>
      <p className="text-center mt-2 text-muted-foreground">Handpicked for your driving pleasure.</p>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full mt-8"
      >
        <CarouselContent>
          {featuredCars.map((car) => (
            <CarouselItem key={car.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <CarCard car={car} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
      <div className="text-center mt-8">
        <Button asChild>
            <Link href="/#car-filters">View All Cars</Link>
        </Button>
      </div>
    </motion.section>
  );
}
