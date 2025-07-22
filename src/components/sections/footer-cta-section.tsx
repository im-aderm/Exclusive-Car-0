
"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { motion } from "framer-motion";

export function FooterCtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary via-yellow-400 to-amber-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div 
          className="text-center text-primary-foreground max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your Next Unforgettable Journey Awaits
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Don't just rent a car—rent an experience. Find the perfect vehicle for your next adventure and book it in minutes.
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-primary-foreground text-primary hover:bg-white/90 transform hover:scale-105 transition-transform"
          >
            <Link href="/#car-filters">Book Now</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
