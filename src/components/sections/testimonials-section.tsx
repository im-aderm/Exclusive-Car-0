
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import * as React from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "../ui/button";

export function TestimonialsSection() {
  const testimonials = [
    { name: "Sarah J.", avatar: "https://placehold.co/40x40.png", hint: "woman portrait", text: "The booking process was seamless and the car was immaculate. AutoPilot is my new go-to for car rentals!", rating: 5 },
    { name: "Mike L.", avatar: "https://placehold.co/40x40.png", hint: "man portrait", text: "Excellent customer service and a fantastic selection of vehicles. The Tesla Model S was an absolute dream to drive.", rating: 5 },
    { name: "Emily R.", avatar: "https://placehold.co/40x40.png", hint: "person smiling", text: "I rented a Jeep for a weekend trip and it couldn't have been better. The car was ready on time and the whole experience was hassle-free.", rating: 5 },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.2 } },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
     <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid md:grid-cols-2 gap-12 items-center"
    >
       <motion.div variants={itemVariants}>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What Our Customers Say</h2>
        <p className="text-muted-foreground">
            We are trusted by thousands of clients. Here's what they have to say about their experience with us.
        </p>
       </motion.div>
        <motion.div variants={itemVariants}>
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent>
                    {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index}>
                        <Card className="bg-card/80 border-border/50 backdrop-blur-sm">
                            <CardContent className="pt-6">
                                <p className="text-foreground/80 mb-6 text-lg">&quot;{testimonial.text}&quot;</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Avatar className="h-10 w-10 border">
                                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="ml-4">
                                        <p className="font-semibold">{testimonial.name}</p>
                                            <p className="text-sm text-muted-foreground">Regular Customer</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                 <div className="flex items-center justify-end gap-2 mt-4">
                    <CarouselPrevious />
                    <CarouselNext />
                </div>
            </Carousel>
        </motion.div>
    </motion.section>
  )
}
