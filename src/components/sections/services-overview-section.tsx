
"use client";

import { motion } from "framer-motion";

const services = [
    {
        title: "Car Rentals",
        description: "We are proud to offer the most popular luxury and exotic cars in a variety of styles and models."
    },
    {
        title: "Chauffeur Services",
        description: "Order our daily chauffeur services for the city or special events with one of our professional drivers."
    },
    {
        title: "24/7 Support",
        description: "We offer professional support and roadside assistance to ensure your journey is smooth and worry-free."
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

export function ServicesOverviewSection() {
    return (
        <section className="bg-foreground text-background">
            <div className="container py-12 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-gray-700">
                    {services.map((service, index) => (
                        <motion.div 
                            key={service.title}
                            className="text-center px-4"
                            custom={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            <h3 className="text-2xl font-semibold mb-2 text-white">{service.title}</h3>
                            <p className="text-muted-foreground">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
