
"use client"

import { CarSearchForm } from "@/components/car-search-form";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

const images = [
  { src: "https://placehold.co/1920x1080.png", hint: "scenic road car" },
  { src: "https://placehold.co/1920x1080.png", hint: "luxury sedan night" },
  { src: "https://placehold.co/1920x1080.png", hint: "convertible coastline" },
  { src: "https://placehold.co/1920x1080.png", hint: "suv mountain road" },
  { src: "https://placehold.co/1920x1080.png", hint: "sports car city" },
];

const variants = {
  enter: {
    x: "100%",
    opacity: 0,
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: {
    zIndex: 0,
    x: "-100%",
    opacity: 0,
  },
};

export function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, []);
  
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence initial={false} custom={index}>
        <motion.div
          key={index}
          className="absolute inset-0 z-0"
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 }
          }}
        >
          <Image
            src={images[index].src}
            alt="A luxury car driving on a scenic road"
            data-ai-hint={images[index].hint}
            fill
            className="object-cover saturate-150"
            priority={index === 0}
          />
        </motion.div>
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-5" />
      
      <motion.div 
        className="relative z-10 flex h-full w-full flex-col items-center justify-end p-4 pb-8 text-center"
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
            className="w-full max-w-6xl"
            variants={FADE_UP_ANIMATION_VARIANTS}
        >
          <CarSearchForm />
        </motion.div>
      </motion.div>
    </section>
  )
}
