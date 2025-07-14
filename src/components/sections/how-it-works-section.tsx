"use client"

import { Calendar, Car as CarIcon, Search } from "lucide-react";
import { motion } from "framer-motion";

export function HowItWorksSection() {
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
  );
}
