"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";

const features = [
  { text: "Flexible Payment Plans" },
  { text: "Hundreds of Luxury Cars Near You" },
  { text: "24/7 Premium Support" },
];

export function AboutSection() {
    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.3, duration: 0.5 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants} className="relative aspect-square">
            <Image
              src="https://placehold.co/800x800.png"
              alt="Luxury car with a two-tone design"
              fill
              className="object-contain"
              data-ai-hint="two-tone luxury car"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-sm font-semibold uppercase text-primary tracking-widest mb-2">
              WELCOME TO AUTOPILOT
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Freedom of Movement in a Busy World
            </h2>
             <span className="block w-20 h-1 bg-primary mb-6"></span>
            <p className="text-muted-foreground mb-6">
              Need to get somewhere urgently? Planning a great shopping day?
              Book a car to move freely around with comfort and style!
            </p>
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <span className="font-medium">{feature.text}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mb-8">
              AutoPilot is a premium carsharing service that makes every day more comfortable and exciting. You can book a car when you need it and pay only for the time you drive. No hidden fees or complicated payments.
            </p>
            <Button asChild variant="link" className="p-0 h-auto text-primary text-base font-semibold group">
                 <Link href="/vendor/register">
                    Become a Vendor
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
