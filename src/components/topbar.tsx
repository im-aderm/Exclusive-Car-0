
"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export function Topbar() {
  return (
    <div className="bg-foreground text-background py-2">
      <div className="container flex items-center justify-center text-center">
        <p className="text-sm font-medium">
          Summer Sale! Get <span className="text-primary font-bold">15% off</span> on all SUV rentals this month.
          <Link href="/#car-filters" className="inline-flex items-center ml-2 underline hover:no-underline">
            Book Now <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </p>
      </div>
    </div>
  );
}
