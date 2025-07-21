
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Car, LogOut, ShieldCheck, Wrench, LayoutDashboard, Menu, X, ShoppingCart, Sun, Moon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";
import { useTheme } from "next-themes";


export function Header() {
  const { currentUser, userProfile, signOut, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  // This check prevents header rendering on full-screen auth pages and dashboards.
  const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname === '/forgot-password';
  const isDashboardPage = pathname.startsWith('/admin') || pathname.startsWith('/dashboard') || pathname.startsWith('/driver');

  const handleSignOut = async () => {
    await signOut();
    closeMobileMenu();
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services/long-term", label: "Services" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
  ];

  if (isAuthPage || isDashboardPage) {
    return null; // Don't render a header on auth or dashboard pages
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className={cn(
        "relative flex h-16 items-center transition-colors duration-300",
        isScrolled && "bg-background/80 backdrop-blur-sm border-b"
      )}>
        <div className="container flex items-center">
            {/* Left: Logo */}
             <div className="flex-1 flex justify-start">
                 <Link href="/" className="flex items-center gap-2 mr-6 hover:opacity-80 transition-opacity">
                  <div className="p-2 bg-primary rounded-lg">
                    <Car className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-foreground">AutoPilot</span>
                </Link>
            </div>

            {/* Middle: Desktop Nav */}
            <nav className="hidden md:flex flex-1 justify-center gap-6 text-sm font-medium">
              {navItems.map(link => (
                <Link key={link.href} href={link.href} className="group text-foreground/80 transition-colors hover:text-foreground flex flex-col items-center">
                   <span>{link.label}</span>
                   <span className={cn("mt-1 block h-0.5 w-full transform bg-primary transition-transform duration-300", pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100')}></span>
                </Link>
              ))}
            </nav>

            {/* Right: Actions */}
            <div className="hidden md:flex flex-1 justify-end items-center gap-2">
               <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
              <Button size="icon" asChild>
                  <Link href="/bookings">
                      <ShoppingCart />
                      <span className="sr-only">Booking Cart</span>
                  </Link>
              </Button>
              {loading ? (
                <div className="h-9 w-20 bg-muted rounded-full animate-pulse"></div>
              ) : currentUser && userProfile ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={userProfile.photoURL || `https://placehold.co/40x40.png`} alt={userProfile.displayName || 'User'} data-ai-hint="person avatar" />
                        <AvatarFallback>{getInitials(userProfile.displayName, userProfile.email)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>{userProfile.displayName || 'My Account'}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                     <DropdownMenuGroup>
                        {(userProfile.role === 'user' || userProfile.role === 'admin') && (
                        <Link href="/dashboard" passHref>
                            <DropdownMenuItem className="cursor-pointer">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Client Dashboard
                            </DropdownMenuItem>
                        </Link>
                        )}
                        {userProfile.role === 'admin' && (
                        <Link href="/admin" passHref>
                            <DropdownMenuItem className="cursor-pointer">
                            <ShieldCheck className="mr-2 h-4 w-4" />
                            Admin Portal
                            </DropdownMenuItem>
                        </Link>
                        )}
                        {(userProfile.role === 'driver' || userProfile.role === 'admin') && (
                        <Link href="/driver" passHref>
                            <DropdownMenuItem className="cursor-pointer">
                            <Wrench className="mr-2 h-4 w-4" />
                            Driver Portal
                            </DropdownMenuItem>
                        </Link>
                        )}
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>Log out</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild>
                    <Link href="/login">Login</Link>
                </Button>
              )}
            </div>

            {/* Mobile: Hamburger Menu */}
            <div className="md:hidden flex-1 flex justify-end">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center">
                        <Link href="/" onClick={closeMobileMenu} className="flex items-center gap-2 mr-6 hover:opacity-80 transition-opacity">
                            <div className="p-2 bg-primary rounded-lg">
                                <Car className="h-6 w-6 text-primary-foreground" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-foreground">AutoPilot</span>
                        </Link>
                      <SheetClose asChild>
                          <Button variant="ghost" size="icon">
                            <X />
                            <span className="sr-only">Close menu</span>
                          </Button>
                      </SheetClose>
                    </div>
                    <nav className="flex flex-col gap-4 mt-8">
                      {navItems.map(link => (
                         <SheetClose key={link.href} asChild>
                            <Link href={link.href} className="text-lg font-medium">{link.label}</Link>
                         </SheetClose>
                      ))}
                    </nav>
                     <div className="mt-4 pt-4 border-t">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-lg font-medium"
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                      >
                        <Sun className="h-5 w-5 mr-3 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-5 w-5 mr-3 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        Toggle Theme
                      </Button>
                    </div>
                    <div className="mt-auto">
                      {currentUser ? (
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2 mb-2 pt-4 border-t">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={userProfile?.photoURL || `https://placehold.co/40x40.png`} alt={userProfile?.displayName || 'User'} data-ai-hint="person avatar" />
                                <AvatarFallback>{getInitials(userProfile?.displayName, userProfile?.email)}</AvatarFallback>
                              </Avatar>
                              <div className="font-medium">{userProfile?.displayName}</div>
                          </div>
                          <SheetClose asChild><Link href="/dashboard">Dashboard</Link></SheetClose>
                          <SheetClose asChild><Link href="/admin">Admin</Link></SheetClose>
                           <SheetClose asChild><Link href="/driver">Driver</Link></SheetClose>
                          <Button onClick={handleSignOut} className="mt-4">Log out</Button>
                        </div>
                      ) : (
                        <SheetClose asChild>
                          <Button asChild className="w-full">
                            <Link href="/login">Login</Link>
                          </Button>
                        </SheetClose>
                      )}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}
