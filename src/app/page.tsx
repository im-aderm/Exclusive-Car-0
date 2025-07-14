"use client"

import Image from "next/image";
import Link from "next/link";
import { CarCard } from "@/components/car-card";
import { CarFilters } from "@/components/car-filters";
import { cars } from "@/lib/data";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Search, Calendar, Car as CarIcon } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);

  const featuredCars = cars.slice(0, 6);
  const testimonials = [
    { name: "Sarah J.", avatar: "https://placehold.co/40x40.png", hint: "woman portrait", text: "The booking process was seamless and the car was immaculate. AutoPilot is my new go-to for car rentals!", rating: 5 },
    { name: "Mike L.", avatar: "https://placehold.co/40x40.png", hint: "man portrait", text: "Excellent customer service and a fantastic selection of vehicles. The Tesla Model S was an absolute dream to drive.", rating: 5 },
    { name: "Emily R.", avatar: "https://placehold.co/40x40.png", hint: "person smiling", text: "I rented a Jeep for a weekend trip and it couldn't have been better. The car was ready on time and the whole experience was hassle-free.", rating: 5 },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="flex flex-col gap-16 sm:gap-24 -mt-8">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[80vh] w-full -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="A luxury car driving on a scenic road"
            data-ai-hint="scenic road car"
            fill
            className="object-cover saturate-150"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </motion.div>
        <motion.div
          style={{ y: textY }}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4"
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Drive Your Next Adventure
          </h1>
          <p className="mt-6 text-lg max-w-2xl text-muted-foreground">
            Experience the freedom of the open road with our premium selection of rental cars. Seamless booking, exceptional service.
          </p>
          <div className="mt-10 flex gap-4">
            <Button asChild size="lg">
              <Link href="#car-filters">
                Browse Cars <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      <div id="car-filters" className="container -mt-40 relative z-20">
        <CarFilters />
      </div>

      <div className="container space-y-16 sm:space-y-24">
        {/* Featured Cars Section */}
        <motion.section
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

        {/* How It Works Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-center">Get on the Road in 3 Easy Steps</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mb-4">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">1. Find Your Car</h3>
              <p className="text-muted-foreground mt-2">Browse our diverse fleet to find the perfect vehicle for your needs.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mb-4">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">2. Book Your Dates</h3>
              <p className="text-muted-foreground mt-2">Select your rental period with our easy-to-use calendar and confirm.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 text-primary mb-4">
                <CarIcon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">3. Pick Up & Drive</h3>
              <p className="text-muted-foreground mt-2">Pick up your car from the designated location and start your journey.</p>
            </div>
          </div>
        </motion.section>

        {/* Testimonials Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-center">What Our Customers Say</h2>
          <div className="mt-12 grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <Avatar className="h-10 w-10 border">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4">
                      <p className="font-semibold">{testimonial.name}</p>
                      <div className="flex items-center">
                        {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
