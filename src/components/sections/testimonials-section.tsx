"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

export function TestimonialsSection() {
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
  )
}
