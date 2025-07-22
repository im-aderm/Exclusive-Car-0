
import { VendorRegistrationForm } from "@/components/vendor-registration-form";
import Image from "next/image";

export default function VendorRegistrationPage() {
  return (
    <div className="relative min-h-screen w-full">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="Person signing a contract for a car"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-20 blur-sm"
        data-ai-hint="happy person with car keys"
        priority
      />
      <div className="absolute inset-0 z-10 bg-black/50" />
      <div className="relative z-20 flex min-h-screen w-full items-center justify-center p-4">
        <VendorRegistrationForm />
      </div>
    </div>
  );
}
