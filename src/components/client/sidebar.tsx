
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookMarked,
  User,
  Settings,
  ShieldCheck,
  CreditCard,
  Heart,
  LifeBuoy
} from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/bookings", label: "My Bookings", icon: BookMarked },
  { href: "/dashboard/profile", label: "Profile Settings", icon: User },
  { href: "/dashboard/security", label: "Password", icon: ShieldCheck },
  { href: "/dashboard/invoices", label: "Invoices", icon: CreditCard },
  { href: "/dashboard/saved-cars", label: "Saved Cars", icon: Heart },
  { href: "/dashboard/support", label: "Help & Support", icon: LifeBuoy },
];

export function ClientSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <nav className="sticky top-24">
        <ul className="space-y-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-muted-foreground hover:bg-accent hover:text-foreground",
                  pathname === link.href &&
                    "bg-accent font-semibold text-foreground"
                )}
              >
                <link.icon className="h-5 w-5" />
                <span className="text-sm">{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
