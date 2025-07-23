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
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.25, duration: 0.8 } 
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <motion.section
      className="py-12 md:py-24 bg-background/90 backdrop-blur"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="relative aspect-square rounded-2xl overflow-hidden shadow-lg"
          >
            <Image
              src="https://drive.google.com/uc?export=view&id=1QmOPHA6ZDwzfRX5rg9TOxPFDqsaEG-0x"
              alt="Luxury car with a two-tone design"
              fill
              className="object-cover"
              data-ai-hint="two-tone luxury car"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-xs font-semibold uppercase text-primary tracking-wider">
              Welcome to Exclusiv Car
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Freedom of Movement in a Busy World
            </h2>
            <motion.span 
              className="block w-20 h-1 bg-primary rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            ></motion.span>
            <p className="text-muted-foreground">
              Need to get somewhere urgently? Planning a great shopping day? 
              Book a car to move freely around with comfort and style!
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-center gap-3"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-medium">{feature.text}</span>
                </motion.li>
              ))}
            </ul>
            <p className="text-muted-foreground">
              Exclusiv Car is a premium carsharing service that makes every day more comfortable and exciting. 
              Book a car when you need it and pay only for the time you drive. No hidden fees.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Button 
                asChild 
                variant="link" 
                className="p-0 h-auto text-primary text-base font-semibold group"
              >
                <Link href="/vendor/register">
                  Become a Vendor
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
