import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 mr-6 hover:opacity-80 transition-opacity"
    >
      <div className="p-2 rounded-lg">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={40}
          height={40}
        />
      </div>
    </Link>
  );
}
