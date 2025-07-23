"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  {
    name: "Toyota",
    src: "https://drive.google.com/uc?export=view&id=1HhltAm4K0z6tU7thduFZncP4ZpPjPCAb",
    description: "Toyota: Renowned for reliability and design.",
    gradient: "from-red-600 via-red-500 to-red-400"
  },
  {
    name: "Mercedes-Benz",
    src: "https://drive.google.com/uc?export=view&id=1cBQ3jlmTtKKLnrjLG94L3skrCSEXCL3m",
    description: "Mercedes-Benz: Ultimate luxury engineering.",
    gradient: "from-gray-800 via-gray-700 to-gray-600"
  },
  {
    name: "Honda",
    src: "https://drive.google.com/uc?export=view&id=1ixQVZq-dOVuxwejJ3J4BBnFjPHvGhfAj",
    description: "Honda: Versatile stylish performance.",
    gradient: "from-red-700 via-red-600 to-red-500"
  },
  {
    name: "Lexus",
    src: "https://drive.google.com/uc?export=view&id=1xx-fUbsmPT7oiDGGUSmoHtQNAxa5y_-L",
    description: "Lexus: Refined luxury innovation.",
    gradient: "from-yellow-600 via-yellow-500 to-yellow-400"
  },
];

export function CompaniesSection() {
  return (
    <section
      className="relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/images/companies-bg.png')" }}
      data-ai-hint="luxury car brands logos"
    >
      {/* Responsive height container */}
      <div className="lg:h-[60vh] relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
        
        <div className="relative flex items-center justify-center h-full py-8 sm:py-12"> 
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {logos.map((logo) => (
                <motion.div
                  key={logo.name}
                  className="relative overflow-hidden rounded-lg border border-border/50 aspect-square group flex items-center justify-center bg-card/30 backdrop-blur-md w-full max-h-[180px] sm:max-h-[250px] lg:h-1/2"
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Logo with responsive sizing */}
                  <div className="relative w-3/5 h-2/5">
                    <Image
                      src={logo.src}
                      alt={`${logo.name} Logo`}
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 flex items-center justify-center text-center text-xs md:text-sm text-white font-medium
                    bg-gradient-to-t ${logo.gradient}
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                    <span className="p-2">{logo.description}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}