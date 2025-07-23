"use client";

import { motion } from "framer-motion";
import { CalendarDaysIcon, KeyIcon, MapPinIcon } from "@heroicons/react/24/outline";

const steps = [
  {
    title: "Find Your Car",
    description: "Browse our diverse fleet to find the perfect vehicle for your needs.",
    icon: KeyIcon,
  },
  {
    title: "Book Your Dates",
    description: "Select your rental period with our easy-to-use calendar and confirm.",
    icon: CalendarDaysIcon,
  },
  {
    title: "Pick Up & Drive",
    description: "Pick up your car from the designated location and start your journey.",
    icon: MapPinIcon,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const iconVariants = {
  rest: { 
    y: 0,
    scale: 1,
    rotate: 0,
  },
  hover: {
    y: [-5, 5, -5],
    scale: [1, 1.1, 1],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 1.5,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse" as const,
    },
  },
};

const pulseVariants = {
  rest: {
    scale: 1,
    boxShadow: "0px 0px 0px 0px rgba(59, 130, 246, 0)",
  },
  hover: {
    scale: 1.05,
    boxShadow: "0px 5px 15px 0px rgba(59, 130, 246, 0.2)",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export function HowItWorksSection() {
  return (
    <section className="bg-secondary w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className="text-3xl font-bold tracking-tight text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Get on the Road with Ease
        </motion.h2>
        
        <motion.div 
          className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              custom={index}
              variants={cardVariants}
              className="flex-1 flex flex-col items-center text-center p-6"
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <motion.div
                variants={pulseVariants}
                className="bg-background/20 rounded-lg p-8 w-full h-full"
              >
                <motion.div
                  variants={iconVariants}
                  className="inline-flex items-center justify-center bg-primary/10 p-4 rounded-full mb-4"
                >
                  <step.icon className="h-10 w-10 text-primary" />
                </motion.div>
                
                <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}