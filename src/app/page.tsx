"use client"

import { FeaturedCarsSection } from "@/components/sections/featured-cars-section";
import { HeroSlider } from "@/components/sections/hero-slider";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSlider />
      <div className="container space-y-16 sm:space-y-24 py-16">
        <FeaturedCarsSection />
        <HowItWorksSection />
        <TestimonialsSection />
      </div>
    </div>
  );
}
