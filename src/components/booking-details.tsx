
"use client";

import Image from "next/image";
import { Booking } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Car, Clock, Mail, Tag, User, Wallet, Phone, MessageSquare, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "./ui/separator";
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';
import { processPayment } from "@/ai/flows/payment-flow";
import Link from "next/link";

export function BookingDetails({ booking }: { booking: Booking }) {
  const { toast } = useToast();

  const handleFlutterwavePayment = useFlutterwave({
    public_key: 'FLWPUBK_TEST-b0162a859d519b59632f144d1f467b7f-X', // Replace with your public key
    tx_ref: `${booking.id}-${Date.now()}`,
    amount: booking.totalPrice,
    currency: 'USD',
    payment_options: 'card,mobilemoney,ussd',
    customer: {
      email: booking.user?.email || 'guest@example.com',
      phone_number: '08102909304',
      name: booking.user?.name || 'Guest User',
    },
    customizations: {
      title: 'AutoPilot Car Rental',
      description: `Payment for booking ${booking.id}`,
      logo: 'https://www.logolynx.com/images/logolynx/22/2239ca38f5505fbfce7e55bbc0604386.jpeg',
    },
  });

  const handlePayment = async () => {
    handleFlutterwavePayment({
      callback: async (response) => {
        console.log(response);
        if (response.status === 'successful') {
          // Verify payment with our backend
          const paymentResult = await processPayment({
            bookingId: booking.id,
            amount: booking.totalPrice,
            currency: 'USD',
            transactionId: response.transaction_id!.toString(),
          });

          if (paymentResult.success) {
            toast({
              title: "Payment Successful",
              description: "Your payment has been processed and booking is confirmed.",
            });
            // Here you would typically update the booking status in your UI
            // For example, by refetching the booking data.
          } else {
             toast({
              title: "Payment Verification Failed",
              description: paymentResult.message,
              variant: "destructive",
            });
          }
        } else {
          toast({
            title: "Payment Failed",
            description: "Your payment could not be processed.",
            variant: "destructive",
          });
        }
        closePaymentModal();
      },
      onClose: () => {
        console.log('Payment modal closed');
      },
    });
  };

  if (!booking.car || !booking.user) {
    return <div>Loading booking details...</div>;
  }

  const statusConfig = {
    Confirmed: {
      label: "Confirmed",
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
      description: "Your booking is confirmed. We look forward to seeing you.",
    },
    'In Progress': {
      label: "In Progress",
      color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
      description: "Your trip is currently in progress. Enjoy the ride!",
    },
    Completed: {
      label: "Completed",
      color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      description: "This trip has been completed. We hope you had a great time!",
    },
    Pending: {
      label: "Pending",
      color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      description: "Your booking is pending confirmation. We'll notify you soon.",
    },
    Cancelled: {
      label: "Cancelled",
      color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
      description: "This booking has been cancelled.",
    },
  };

  const currentStatus = statusConfig[booking.status];

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{booking.car.name}</CardTitle>
                <CardDescription>{booking.car.type}</CardDescription>
              </div>
              <Badge className={cn("text-sm", currentStatus.color)}>
                {currentStatus.label}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-64 rounded-lg overflow-hidden mb-6">
              <Image src={booking.car.images[0]} alt={booking.car.name} fill className="object-cover" data-ai-hint={`${booking.car.type.toLowerCase()} car`} />
            </div>
            
            <p className="text-muted-foreground mb-6">{currentStatus.description}</p>

            <div className="grid gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Trip Information</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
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
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-2">Renter Details</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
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
              </div>
               <Separator />
               <div>
                <h3 className="font-semibold text-lg mb-2">Payment Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base price ({Math.round((booking.endDate.getTime() - booking.startDate.getTime()) / (1000 * 3600 * 24))} days)</span>
                    <span>${booking.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Taxes & Fees</span>
                    <span>Included</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>${booking.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            {booking.status === 'Confirmed' && <Button variant="outline">Modify Booking</Button>}
            {booking.status === 'Confirmed' && <Button onClick={handlePayment}>Pay Now</Button>}
            {booking.status === 'Completed' && <Button asChild variant="secondary"><Link href={`/cars/${booking.carId}#reviews`}>Leave a Review</Link></Button>}
          </CardFooter>
        </Card>
      </div>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <Button variant="outline" className="w-full justify-start"><Phone className="mr-2"/>Call Support</Button>
             <Button variant="outline" className="w-full justify-start"><MessageSquare className="mr-2"/>Chat with us</Button>
             <Button variant="outline" className="w-full justify-start"><AlertCircle className="mr-2"/>Report an issue</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

    