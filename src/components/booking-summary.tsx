
"use client";

import Image from "next/image";
import Link from "next/link";
import { Booking } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Car, Clock, Mail, Tag, User, Wallet, Eye } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export function BookingSummary({ booking }: { booking: Booking }) {
  const { toast } = useToast();

  const handlePayment = () => {
    toast({
      title: "Payment Successful",
      description: "Your payment has been processed.",
    });
  };

  if (!booking.car || !booking.user) {
    // This can happen if the denormalized data isn't loaded yet.
    // You could show a loading skeleton here.
    return <div>Loading booking...</div>;
  }

  const statusColors: { [key: string]: string } = {
    Confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    Completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    Cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    'In Progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ scale: 1.02, y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <Card>
        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
          <div className="relative w-32 h-20 rounded-lg overflow-hidden">
            <Image src={booking.car.images[0]} alt={booking.car.name} fill className="object-cover" data-ai-hint={`${booking.car.type.toLowerCase()} car`}/>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>{booking.car.name}</CardTitle>
                <CardDescription>{booking.car.type}</CardDescription>
              </div>
              <Badge className={cn("text-xs", statusColors[booking.status])}>
                {booking.status}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2 text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span>{booking.user.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>{booking.user.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              <span>Booking ID: {booking.id}</span>
            </div>
          </div>
          <div className="grid gap-2 text-sm">
             <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>{format(booking.startDate, "MMM dd, yyyy")} - {format(booking.endDate, "MMM dd, yyyy")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span>
                {Math.round((booking.endDate.getTime() - booking.startDate.getTime()) / (1000 * 3600 * 24))} Days
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold">${booking.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <Button variant="ghost" asChild>
            <Link href={`/bookings/${booking.id}`}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </Link>
          </Button>
          <div className="flex gap-2">
            {booking.status === 'Confirmed' && <Button variant="outline">Modify Booking</Button>}
            {booking.status === 'Confirmed' && <Button onClick={handlePayment}>Pay Now</Button>}
            {booking.status === 'Completed' && <Button asChild variant="secondary"><Link href={`/cars/${booking.carId}#reviews`}>Leave a Review</Link></Button>}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

    