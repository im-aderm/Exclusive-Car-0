"use client"

import { CarSearchForm } from "@/components/car-search-form";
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
            className="flex flex-col items-center text-center mb-8"
          >
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl text-shadow-lg">
                  Drive Your Next Adventure
              </h1>
              <p className="mt-6 text-lg max-w-2xl text-white/90 text-shadow">
                  Experience the freedom of the open road with our premium selection of rental cars. Seamless booking, exceptional service.
              </p>
          </motion.div>

          <div className="w-full px-4">
              <CarSearchForm />
          </div>
      </div>
    </section>
  )
}
