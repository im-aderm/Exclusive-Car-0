
"use client";

import { AuthForm } from "@/components/auth-form";
import Image from "next/image";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen w-full">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="Luxury car background"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-20 blur-sm"
        data-ai-hint="dark luxury car side"
        priority
      />
      <div className="absolute inset-0 z-10 bg-black/50" />
      <div className="relative z-20 flex min-h-screen w-full items-center justify-center p-4">
        <AuthForm mode="signup" />
      </div>
    </div>
  );
}
