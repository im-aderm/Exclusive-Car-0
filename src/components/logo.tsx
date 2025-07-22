
import { Car } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 mr-6 hover:opacity-80 transition-opacity", className)}>
      <div className="p-2 bg-primary rounded-lg">
        <Car className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">AutoPilot</span>
    </Link>
  )
}
