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
    }
  })
};

export function ServicesOverviewSection() {
  return (
    <section className="bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="text-center p-6 flex flex-col items-center justify-center
                         hover:scale-[1.03] hover:shadow-lg transition-transform duration-300
                         bg-background/20 rounded-lg"
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
