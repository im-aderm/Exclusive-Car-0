"use client";

import { PlayCircle } from "lucide-react";
import { Button } from "../ui/button";

export function CtaSection() {
  return (
    <section 
        className="relative py-24 sm:py-32 bg-cover bg-center bg-fixed" 
        style={{ backgroundImage: "url('https://drive.google.com/uc?export=view&id=1vWcibmldEkjIh9b9ZmYz9YPgkS2H4jOl')" }}
        data-ai-hint="woman with shopping bags car"
    >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-md">
                <div className="bg-black/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
                    <p className="font-semibold text-sm uppercase tracking-wider text-primary mb-2">
                        WATCH VIDEO
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Make Life Easier with AutoPilot
                    </h2>
                    <p className="text-white/80 mb-6">
                        Find out how our service works with this video.
                    </p>
                    <Button variant="ghost" className="text-white hover:text-white p-0 h-auto text-lg group">
                        <PlayCircle className="w-10 h-10 text-primary mr-3 transition-transform group-hover:scale-110" />
                        Play Now
                    </Button>
                </div>
            </div>
        </div>
    </section>
  )
}
