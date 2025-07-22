"use client"

import { motion } from "framer-motion";

const steps = [
    {
        title: "Find Your Car",
        description: "Browse our diverse fleet to find the perfect vehicle for your needs."
    },
    {
        title: "Book Your Dates",
        description: "Select your rental period with our easy-to-use calendar and confirm."
    },
    {
        title: "Pick Up & Drive",
        description: "Pick up your car from the designated location and start your journey."
    }
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut"
    },
  }),
};


export function HowItWorksSection() {
  return (
    <section className="bg-secondary w-full py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Get on the Road with Ease</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-border">
                {steps.map((step, index) => (
                    <motion.div 
                        key={step.title}
                        className="text-center px-4"
                        custom={index}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
}
