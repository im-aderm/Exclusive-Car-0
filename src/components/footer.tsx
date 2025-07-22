
"use client";

import { Phone, Mail, Send, Twitter, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';
import { Logo } from './logo';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <motion.footer 
        className="relative -mt-5 mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
         <div className="bg-background/80 backdrop-blur-lg border rounded-lg shadow-lg">
            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                
                {/* Column 1: Logo & About */}
                <div className="flex flex-col gap-4">
                    <Logo />
                    <p className="text-muted-foreground text-sm">
                    Experience the pinnacle of luxury and performance with our curated selection of exclusive vehicles.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div>
                    <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                    <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
                    <li><Link href="/#car-filters" className="text-muted-foreground hover:text-primary transition-colors">Our Fleet</Link></li>
                    <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ & Help</Link></li>
                    <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Column 3: Legal & Policies */}
                <div>
                    <h4 className="font-semibold text-lg mb-4">Legal & Policies</h4>
                    <ul className="space-y-3 text-sm">
                    <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
                    <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Cancellation Policy</Link></li>
                    <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Insurance Information</Link></li>
                    </ul>
                </div>

                {/* Column 4: Stay Connected */}
                <div>
                    <h4 className="font-semibold text-lg mb-4">Stay Connected</h4>
                    <p className="text-muted-foreground text-sm mb-4">Subscribe for updates and special offers.</p>
                    <form className="flex gap-2 mb-4">
                        <Input type="email" placeholder="Enter your email" className="bg-background" />
                        <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                    <div className="space-y-3 text-sm">
                        <a href="tel:+1234567890" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Phone className="h-4 w-4" />
                            <span>+1 (234) 567-890</span>
                        </a>
                        <a href="mailto:support@autopilot.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Mail className="h-4 w-4" />
                            <span>support@autopilot.com</span>
                        </a>
                    </div>
                    <div className="flex space-x-4 mt-4">
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
                    </div>
                </div>
                </div>
                <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} AutoPilot. All rights reserved.</p>
                </div>
            </div>
        </div>
      </div>
    </motion.footer>
  );
}
