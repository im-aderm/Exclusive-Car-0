
"use client";

import React, { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import Link from 'next/link';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Logo } from './logo';
import { Menu, X, Sun, Moon, ShoppingCart, ArrowRight } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

function Topbar({ isVisible }: { isVisible: boolean }) {
  return (
    <div className={cn(
      "bg-foreground text-background py-2 transition-transform duration-300 ease-in-out",
      !isVisible && "-translate-y-full"
    )}>
      <div className="container flex items-center justify-center text-center">
        <p className="text-sm font-medium">
          Summer Sale! Get <span className="text-primary font-bold">15% off</span> on all SUV rentals this month.
          <Link href="/#car-filters" className="inline-flex items-center ml-2 underline hover:no-underline">
            Book Now <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </p>
      </div>
    </div>
  );
}


export function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call on mount to set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        title: "Logout Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return names[0][0];
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50">
       <Topbar isVisible={!isScrolled} />
      <div className={cn(
        "relative flex h-16 items-center transition-colors duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent"
      )}>
        <div className="container flex items-center">
            {/* Left: Logo */}
            <div className="flex-1 flex justify-start">
              <Logo />
            </div>

            {/* Middle: Desktop Nav */}
            <nav className="hidden md:flex flex-1 justify-center gap-6 text-sm font-medium">
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="group text-foreground/80 transition-colors hover:text-foreground flex flex-col items-center">
                   <span>{link.label}</span>
                   <span className="mt-1 block h-0.5 w-full scale-x-0 transform bg-primary transition-transform duration-300 group-hover:scale-x-100"></span>
                </Link>
              ))}
            </nav>

            {/* Right: Actions */}
            <div className="hidden md:flex flex-1 justify-end items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="hover:text-primary">
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
              {!user && (
                <Button size="icon" asChild>
                  <Link href="/bookings">
                      <ShoppingCart />
                      <span className="sr-only">Booking Cart</span>
                  </Link>
                </Button>
              )}
              {user && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.photoURL || `https://placehold.co/40x40.png`} alt={user.displayName || 'User'} data-ai-hint="person avatar" />
                        <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>{user.displayName || 'My Account'}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/dashboard/bookings">My Bookings</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/driver">Driver</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/admin">Admin</Link></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {/* Mobile: Hamburger Menu */}
            <div className="md:hidden flex-1 flex justify-end">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col h-full">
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
                      {navLinks.map(link => (
                         <SheetClose key={link.href} asChild>
                            <Link href={link.href} className="text-lg font-medium">{link.label}</Link>
                         </SheetClose>
                      ))}
                    </nav>
                    <div className="mt-auto">
                      {user ? (
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2 mb-2 pt-4 border-t">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={user.photoURL || `https://placehold.co/40x40.png`} alt={user.displayName || 'User'} data-ai-hint="person avatar" />
                                <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                              </Avatar>
                              <div className="font-medium">{user.displayName}</div>
                          </div>
                          <SheetClose asChild><Link href="/dashboard">Dashboard</Link></SheetClose>
                          <SheetClose asChild><Link href="/dashboard/bookings">My Bookings</Link></SheetClose>
                          <SheetClose asChild><Link href="/driver">Driver Dashboard</Link></SheetClose>
                          <SheetClose asChild><Link href="/admin">Admin Dashboard</Link></SheetClose>
                          <Button onClick={handleLogout} className="mt-4">Log out</Button>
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
