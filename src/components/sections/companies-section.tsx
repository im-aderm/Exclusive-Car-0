"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  { name: "Toyota", src: "/images/logos/toyota-logo.png" },
  { name: "Mercedes-Benz", src: "/images/logos/benz-logo.png" },
  { name: "Honda", src: "/images/logos/honda-logo.png" },
  { name: "Lexus", src: "/images/logos/lexus-logo.png" },
];

export function CompaniesSection() {
  return (
    <section
      className="relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/images/companies-section.png')" }}
      data-ai-hint="woman with shopping bags car"
    >
      <div className="sticky top-0 h-[60vh] "> {/* change to half screen height */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent" />
        <div className="absolute top-0 w-full h-1/3">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center py-24 sm:py-32">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {logos.map((logo) => (
                <motion.div
                  key={logo.name}
                  className="relative flex justify-center items-center p-6 bg-background/50 rounded-lg border border-border/50 text-primary aspect-video perspective-1000"
                  whileHover="hover"
                >
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center backface-hidden"
                    variants={{
                      hidden: { rotateY: 0 },
                      hover: { rotateY: 180 },
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Image
                      src={logo.src}
                      alt={`${logo.name} Logo`}
                      width={240} // triple size
                      height={240}
                      className="h-24 w-auto"
                    />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
