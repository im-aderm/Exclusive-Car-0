
"use client"

import { CarSearchForm } from "@/components/car-search-form";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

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
          className="object-cover saturate-150"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </motion.div>
      
      <motion.div 
        className="relative z-10 flex h-full w-full flex-col items-center justify-end p-4 text-center sm:p-8 lg:p-12"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.2 } },
        }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
            <motion.h1 
                className="hidden md:block text-4xl md:text-5xl lg:text-6xl font-bold text-white text-shadow-lg"
                variants={FADE_UP_ANIMATION_VARIANTS}
                >
                Find Your Perfect Drive
            </motion.h1>
            <motion.p 
                className="hidden md:block mt-4 max-w-xl mx-auto text-lg text-white/90 text-shadow"
                variants={FADE_UP_ANIMATION_VARIANTS}
                >
                Book from a stunning collection of luxury and exotic cars. Seamless rentals for an unforgettable journey.
            </motion.p>
        </div>
        <motion.div 
            className="w-full md:w-[85%] lg:w-[95%] absolute bottom-12"
            variants={FADE_UP_ANIMATION_VARIANTS}
        >
          <CarSearchForm />
        </motion.div>
      </motion.div>
    </section>
  )
}
