
import { Car, Facebook, Twitter, Instagram } from 'lucide-react';
import Link from 'next/link';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-muted-foreground text-sm">
              Your premium car rental service for unforgettable journeys.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary hover:underline">Home</Link></li>
              <li><Link href="/#car-filters" className="text-muted-foreground hover:text-primary hover:underline">Cars</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary hover:underline">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary hover:underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary hover:underline">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary hover:underline">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AutoPilot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
