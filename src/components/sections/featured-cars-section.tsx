"use client"

import { CarCard } from "@/components/car-card";
import { Button } from "@/components/ui/button";
import { cars } from "@/lib/data";
import { motion } from "framer-motion";
import Link from "next/link";
import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ArrowRight } from "lucide-react";

export function FeaturedCarsSection() {
    const featuredCars = cars.slice(0, 8);
    
    const plugin = React.useRef(
        Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true })
    )

    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.3, duration: 0.5 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    };

  return (
    <motion.section
      id="featured-cars"
      className="w-full py-12 md:py-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 items-center">
            <motion.div 
                className="md:col-span-1"
                variants={itemVariants}
            >
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Featured Cars
                </h2>
                <p className="text-muted-foreground mb-6">
                Explore our top picks, handpicked for quality, comfort, and style.
                </p>
                <Button asChild variant="link" className="p-0 h-auto text-primary text-base font-semibold group">
                    <Link href="/#car-filters">
                        View All Cars
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </motion.div>
            <motion.div 
                className="md:col-span-1 lg:col-span-2"
                variants={itemVariants}
            >
                 <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    plugins={[plugin.current]}
                    className="w-full"
                    >
                    <CarouselContent className="-ml-4">
                        {featuredCars.map((car) => (
                        <CarouselItem key={car.id} className="basis-full sm:basis-1/2 pl-4">
                            <motion.div
                                whileHover={{ scale: 1.03, y: -5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <CarCard car={car} />
                            </motion.div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden sm:flex" />
                    <CarouselNext className="hidden sm:flex" />
                </Carousel>
            </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
