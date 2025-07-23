"use client";

import { CarSearchForm } from "@/components/car-search-form";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

const images = [
  { src: "https://drive.google.com/uc?export=view&id=1Fr74JJ5thLLYt0kdRx7dTRi1eGklGUgs", hint: "scenic road car" },
  { src: "https://drive.google.com/uc?export=view&id=1gheuAn4sy-sx87AENYY0KMf0u-GKrTNp", hint: "luxury sedan night" },
  { src: "https://drive.google.com/uc?export=view&id=1nwe2zj7MXYifLXBcebEZ5RN3h_Qkk0QI", hint: "convertible coastline" },
  { src: "https://drive.google.com/uc?export=view&id=1rna0vSEh6zQddb-9sw_3TEnlHexWumR_", hint: "suv mountain road" },
  { src: "https://drive.google.com/uc?export=view&id=1sOG8LKstG_6PeWvyC9Wkc2WVK1NtehCb", hint: "sports car city" },
  { src: "https://drive.google.com/uc?export=view&id=1yaWrIW61TCWPhbPCAIv7-qvFMrK2dcX-", hint: "sports car city" },
];

const variants = {
  enter: { opacity: 0, scale: 1.02 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
};

export function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background slider */}
      <AnimatePresence initial={false} custom={index}>
        <motion.div
          key={index}
          className="absolute inset-0 z-0"
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Image
            src={images[index].src}
            alt="A luxury car driving on a scenic road"
            data-ai-hint={images[index].hint}
            fill
            priority={index === 0}
            className="object-cover saturate-150"
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft black gradient overlay */}
      <div className="absolute top-0 left-0 right-0 h-2/3 bg-gradient-to-b from-background via-background/ to-background/ z-10" />
      {/* Content */}
      <motion.div
        className="relative z-20 flex h-full w-full flex-col items-center justify-end p-4 pb-8 text-center"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
          <motion.h1
            className="hidden md:block text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg"
            variants={FADE_UP_ANIMATION_VARIANTS}
          >
            Find Your Perfect Drive
          </motion.h1>
          <motion.p
            className="hidden md:block mt-4 max-w-xl mx-auto text-lg text-white/90 drop-shadow"
            variants={FADE_UP_ANIMATION_VARIANTS}
          >
            Book from a stunning collection of luxury and exotic cars. Seamless rentals for an unforgettable journey.
          </motion.p>
        </div>
        <motion.div className="w-full max-w-6xl" variants={FADE_UP_ANIMATION_VARIANTS}>
          <CarSearchForm />
        </motion.div>
      </motion.div>
    </section>
  );
}
