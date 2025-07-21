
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
          className="object-cover saturate-150 animate-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </motion.div>
      
      <div className="relative z-10 flex h-full w-full flex-col items-center md:items-start justify-end p-4 pb-12 sm:p-8 sm:pb-24 lg:p-12">
        <div className="w-full md:w-1/3 lg:w-full lg:max-w-7xl">
          <CarSearchForm />
        </div>
      </div>
    </section>
  )
}
