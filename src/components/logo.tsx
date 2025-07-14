import { Car } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 p-2 hover:opacity-80 transition-opacity">
      <div className="p-2 bg-primary rounded-lg">
        <Car className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight text-sidebar-foreground">AutoPilot</span>
    </Link>
  )
}
