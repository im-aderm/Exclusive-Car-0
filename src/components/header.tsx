
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Car, LogOut, ShieldCheck, Wrench, LayoutDashboard, Menu, X, ShoppingCart, Sun, Moon, User as UserIcon } from "lucide-react";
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
import { Logo } from "./logo";
import { Separator } from "./ui/separator";


export function Header() {
  const { currentUser, userProfile, signOut, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname === '/forgot-password';
  const isAdminDashboard = pathname.startsWith('/admin');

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

  if (isAuthPage) {
    return null;
  }

  const AuthNav = () => (
     <div className="flex items-center gap-2">
        {loading ? (
            <div className="h-7 w-20 bg-primary/80 rounded-full animate-pulse"></div>
        ) : currentUser && userProfile ? (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-7 w-7 rounded-full">
                    <Avatar className="h-7 w-7">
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
            <Button variant="ghost" size="icon" asChild className="h-7 w-7">
                <Link href="/login"><UserIcon className="h-5 w-5"/></Link>
            </Button>
        )}
        <Button variant="ghost" size="icon" asChild className="h-7 w-7">
            <Link href="/bookings">
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Booking Cart</span>
            </Link>
        </Button>
    </div>
  )

  if(isAdminDashboard){
      return(
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                 <Logo />
                 <div className="flex flex-1 items-center justify-end space-x-4">
                     <AuthNav />
                </div>
            </div>
        </header>
      )
  }

  // This check prevents header rendering on full-screen auth pages and dashboards.
  const isSpecialPage = pathname.startsWith('/dashboard') || pathname.startsWith('/driver');

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300",
      isScrolled ? 'top-0' : 'top-8'
    )}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              {/* Top Bar */}
              <div className={cn(
                "h-10 flex items-center justify-end mb-2 transition-all duration-300",
                isScrolled || isSpecialPage ? 'opacity-0 -translate-y-12' : 'opacity-100'
              )}>
                  <div className="bg-card/80 backdrop-blur-lg border rounded-lg px-4 h-full flex items-center">
                      <div className="flex items-center gap-4 text-sm font-medium">
                          <Link href="/vendor/register" className="hidden lg:block hover:text-primary transition-colors text-xs">
                              Register as a Vendor
                          </Link>
                          <Separator orientation="vertical" className="h-4 bg-border/50 hidden lg:block" />
                          <div className="hidden md:block"><AuthNav /></div>
                      </div>
                  </div>
              </div>


                {/* Main Navigation */}
                <div className={cn(
                  "relative flex h-16 items-center px-6 transition-all duration-300",
                  isScrolled || isSpecialPage ? 'bg-card/80 backdrop-blur-lg border rounded-lg shadow-md' : ''
                )}>
                    {/* Left: Logo */}
                    <div className="flex-1 flex justify-start">
                        <Logo />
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
                        <div className="md:hidden"><AuthNav /></div>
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
                            <div className="flex flex-col h-full p-4">
                                <div className="flex justify-between items-center">
                                    <Logo />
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
                                <div className="mt-auto border-t pt-4">
                                    <AuthNav />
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
