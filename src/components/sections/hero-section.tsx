"use client"

import { CarFilters } from "@/components/car-filters";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);
  
  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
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
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 pt-16">
          <motion.div
          style={{ y: textY }}
          className="flex flex-col items-center text-center"
          >
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                  Drive Your Next Adventure
              </h1>
              <p className="mt-6 text-lg max-w-2xl text-muted-foreground">
                  Experience the freedom of the open road with our premium selection of rental cars. Seamless booking, exceptional service.
              </p>
          </motion.div>

          <div className="absolute bottom-10 w-full max-w-5xl px-4">
              <CarFilters />
          </div>
      </div>
    </section>
  )
}
