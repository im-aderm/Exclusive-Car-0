
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah J.",
      avatar: "https://placehold.co/40x40.png",
      hint: "woman portrait",
      text: "The booking process was seamless and the car was immaculate. Exclusiv Car is my new go-to for car rentals!",
    },
    {
      name: "Mike L.",
      avatar: "https://placehold.co/40x40.png",
      hint: "man portrait",
      text: "Excellent customer service and a fantastic selection of vehicles. The Tesla Model S was an absolute dream to drive.",
    },
    {
      name: "Emily R.",
      avatar: "https://placehold.co/40x40.png",
      hint: "person smiling",
      text: "I rented a Jeep for a weekend trip and it couldn't have been better. The car was ready on time and the whole experience was hassle-free.",
    },
  ];

    const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplay.current]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);


  return (
    <motion.section
      id="testimonials"
      className="py-12 md:py-20 bg-background/70 backdrop-blur"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 md:px-8 text-center space-y-8">
        <motion.h2 className="text-3xl md:text-4xl font-bold">What Our Customers Say</motion.h2>
        <motion.p className="text-muted-foreground max-w-2xl mx-auto">
          We are trusted by thousands of clients. Here’s what they say about their experience.
        </motion.p>

        <div className="relative">
          <Carousel className="w-full max-w-xl mx-auto">
            <CarouselContent ref={emblaRef}>
              {testimonials.map((t, idx) => (
                <CarouselItem key={idx} className="px-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="bg-card/80 border-border/40 backdrop-blur-md shadow-sm rounded-xl">
                      <CardContent className="p-6 space-y-4">
                        <p className="text-lg leading-relaxed text-foreground">&ldquo;{t.text}&rdquo;</p>
                        <div className="flex items-center justify-center gap-3">
                          <Avatar className="h-10 w-10 border">
                            <AvatarImage src={t.avatar} alt={t.name} data-ai-hint={t.hint} />
                            <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="text-left">
                            <p className="font-semibold">{t.name}</p>
                            <p className="text-xs text-muted-foreground">Regular Customer</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Dot indicators */}
          <div className="flex justify-center mt-4 space-x-2">
            {testimonials.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-2 rounded-full transition-colors ${
                  selectedIndex === idx ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
