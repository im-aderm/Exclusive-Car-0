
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
import { Bot, Car, FileLock, Home, ListOrdered, User as UserIcon, Shield, Menu, X, Sun, Moon } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet';
import { Separator } from './ui/separator';
import { useTheme } from 'next-themes';

export function Header() {
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  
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

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="hidden md:flex md:ml-6 gap-6 text-sm font-medium">
          <Link href="/" className="text-foreground/60 transition-colors hover:text-foreground/80">
            Discover
          </Link>
          <Link href="/bookings" className="text-foreground/60 transition-colors hover:text-foreground/80">
            My Bookings
          </Link>
          <Link href="/ai-assistant" className="text-foreground/60 transition-colors hover:text-foreground/80">
            AI Assistant
          </Link>
        </nav>
        <div className="flex-1" />
        <div className="hidden md:flex items-center gap-2">
           <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          {user ? (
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
                <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/bookings">My Bookings</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/driver">Driver</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/admin">Admin</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
        <div className="md:hidden">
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
                <Separator className="my-4" />
                <nav className="flex flex-col gap-4">
                  <SheetClose asChild>
                    <Link href="/" className="text-lg font-medium">Discover</Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/bookings" className="text-lg font-medium">My Bookings</Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/ai-assistant" className="text-lg font-medium">AI Assistant</Link>
                  </SheetClose>
                </nav>
                <div className="mt-auto">
                  {user ? (
                    <div className="flex flex-col gap-2">
                       <Separator className="my-4" />
                       <div className="flex items-center gap-2 mb-2">
                         <Avatar className="h-10 w-10">
                            <AvatarImage src={user.photoURL || `https://placehold.co/40x40.png`} alt={user.displayName || 'User'} data-ai-hint="person avatar" />
                            <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                          </Avatar>
                          <div className="font-medium">{user.displayName}</div>
                       </div>
                       <SheetClose asChild><Link href="/profile">Profile</Link></SheetClose>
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
    </header>
  );
}
