import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 mr-6 hover:opacity-80 transition-opacity", className)}
    >
      <div className="p-2 rounded-lg">
        <Image
          src="/images/logo2.png"  
          alt="Logo"
          width={200}
          height={40}
          className="h-[6.5vh] w-[20vw]"
        />
      </div>
    </Link>
  );
}
