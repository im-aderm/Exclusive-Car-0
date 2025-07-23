"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  { 
    name: "Toyota", 
    description: "Innovative Japanese automotive manufacturer",
    component: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="h-12 w-auto">
        <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm0 384c-97.2 0-176-78.8-176-176S158.8 80 256 80s176 78.8 176 176-78.8 176-176 176z"/>
        <path d="M256 128c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zm0 224c-52.9 0-96-43.1-96-96s43.1-96 96-96 96 43.1 96 96-43.1 96-96 96z"/>
        <path d="M256 160c-53 0-96 43-96 96s43 96 96 96 96-43 96-96-43-96-96-96zm0 160c-35.3 0-64-28.7-64-64s28.7-64 64-64 64 28.7 64 64-28.7 64-64 64z"/>
      </svg>
    )
  },
  { 
    name: "Mercedes-Benz",
    description: "German luxury automotive marque",
    component: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="h-12 w-auto">
        <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm0 384c-97.2 0-176-78.8-176-176S158.8 80 256 80s176 78.8 176 176-78.8 176-176 176z"/>
        <path d="M256 128c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zm0 224c-52.9 0-96-43.1-96-96s43.1-96 96-96 96 43.1 96 96-43.1 96-96 96z"/>
        <path d="M256 160c-53 0-96 43-96 96s43 96 96 96 96-43 96-96-43-96-96-96zm0 160c-35.3 0-64-28.7-64-64s28.7-64 64-64 64 28.7 64 64-28.7 64-64 64z"/>
      </svg>
    )
  },
  { 
    name: "Honda",
    description: "Japanese multinational conglomerate",
    component: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="h-12 w-auto">
        <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm0 384c-97.2 0-176-78.8-176-176S158.8 80 256 80s176 78.8 176 176-78.8 176-176 176z"/>
        <path d="M256 128c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zm0 224c-52.9 0-96-43.1-96-96s43.1-96 96-96 96 43.1 96 96-43.1 96-96 96z"/>
      </svg>
    )
  },
  { 
    name: "Lexus",
    description: "Luxury vehicle division of Toyota",
    component: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="h-12 w-auto">
        <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm0 384c-97.2 0-176-78.8-176-176S158.8 80 256 80s176 78.8 176 176-78.8 176-176 176z"/>
        <path d="M256 128c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zm0 224c-52.9 0-96-43.1-96-96s43.1-96 96-96 96 43.1 96 96-43.1 96-96 96z"/>
      </svg>
    )
  },
  { 
    name: "BMW",
    description: "German multinational automotive company",
    component: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="h-12 w-auto">
        <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm0 384c-97.2 0-176-78.8-176-176S158.8 80 256 80s176 78.8 176 176-78.8 176-176 176z"/>
        <path d="M256 128c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zm0 224c-52.9 0-96-43.1-96-96s43.1-96 96-96 96 43.1 96 96-43.1 96-96 96z"/>
      </svg>
    )
  }
];

export function CompaniesSection() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Sticky background image */}
      <div className="fixed inset-0 h-screen w-full">
        <Image 
          src="https://images.unsplash.com/photo-1494972308805-463bc619d34e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Luxury cars showcase"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Logo cards container - takes 1/3 of screen height */}
      <div className="relative h-1/3 w-full pt-12">
        <motion.div
          className="container mx-auto px-4 sm:px-6 lg:px-8 h-full"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 h-full">
            {logos.map((logo) => (
              <motion.div
                key={logo.name}
                variants={itemVariants}
                className="relative h-full w-full"
                whileHover="hover"
                initial="rest"
              >
                <motion.div
                  className="absolute inset-0 bg-background/90 rounded-lg border border-border/50 flex flex-col items-center justify-center p-4 cursor-pointer shadow-lg"
                  variants={{
                    rest: { rotateY: 0 },
                    hover: { rotateY: 180 }
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="[backface-visibility:hidden]">
                    {logo.component}
                    <p className="mt-2 text-sm text-center font-medium">{logo.name}</p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden] bg-primary text-primary-foreground rounded-lg p-4 rotate-y-180">
                    <p className="text-sm text-center">{logo.description}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}