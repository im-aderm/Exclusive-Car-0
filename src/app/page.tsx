"use client"

import { AboutSection } from "@/components/sections/about-section";
import { CompaniesSection } from "@/components/sections/companies-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedCarsSection } from "@/components/sections/featured-cars-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { ServicesOverviewSection } from "@/components/sections/services-overview-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ServicesOverviewSection />
      <AboutSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 py-16">
        <FeaturedCarsSection />
      </div>
      <CtaSection />
      <HowItWorksSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 py-16">
        <TestimonialsSection />
      </div>
      <CompaniesSection />
    </div>
  );
}
