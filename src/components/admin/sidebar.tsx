
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  Calendar,
  Users,
  Settings,
  HelpCircle,
  BarChart,
  FileText,
  DollarSign,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "../logo";
import { Separator } from "../ui/separator";

const navLinks = [
  {
    title: "Main",
    links: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/cars", label: "Cars", icon: Car },
      { href: "/admin/bookings", label: "Bookings", icon: Calendar },
      { href: "/admin/users", label: "Users", icon: Users },
      { href: "/admin/vendors", label: "Vendors", icon: Store },
    ],
  },
  {
    title: "Modules",
    links: [
        { href: "/admin/analytics", label: "Analytics", icon: BarChart },
        { href: "/admin/enquiries", label: "Enquiries", icon: HelpCircle },
        { href: "/admin/expenses", label: "Expenses", icon: DollarSign },
        { href: "/admin/reports", label: "Reports", icon: FileText },
    ]
  },
  {
      title: "System",
      links: [
        { href: "/admin/settings", label: "Settings", icon: Settings }
      ]
  }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 h-full bg-sidebar/50 backdrop-blur-lg border-r border-sidebar-border">
      <div className="h-16 flex items-center px-6">
        <Logo />
      </div>
      <nav className="flex-1 px-4 py-4 space-y-6">
        {navLinks.map((section) => (
          <div key={section.title}>
            <h3 className="px-2 mb-2 text-xs font-semibold tracking-wider text-sidebar-foreground/50 uppercase">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                      pathname === link.href
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    <link.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <Separator className="bg-sidebar-border" />
      <div className="p-4">
        <div className="p-4 rounded-lg bg-sidebar-accent/50 text-center">
            <h4 className="font-semibold text-sidebar-accent-foreground">Exclusiv Car Pro</h4>
            <p className="text-xs text-sidebar-foreground/70 mt-1">Upgrade to unlock advanced features.</p>
            <button className="mt-3 w-full text-sm py-2 px-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">Upgrade</button>
        </div>
      </div>
    </aside>
  );
}
