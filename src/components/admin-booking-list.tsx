
"use client";

import React, { useState } from 'react';
import { bookings as initialBookings } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { format } from "date-fns";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import { Booking } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { MapPin } from 'lucide-react';

export function AdminBookingList() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const { toast } = useToast();
    
  const statusColors: { [key: string]: string } = {
    Confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'In Progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    Completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    Cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  };

  const handleStatusChange = (bookingId: string, newStatus: Booking['status']) => {
    // In a real app, this would be an API call to your backend.
    setBookings(prevBookings => 
      prevBookings.map(booking => 
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      )
    );
    toast({
        title: "Status Updated",
        description: `Booking ${bookingId} has been updated to "${newStatus}".`
    })
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Bookings</CardTitle>
        <CardDescription>
          View and update the status of all reservations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Car</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">{booking.car?.name}</TableCell>
                <TableCell>{booking.user?.name}</TableCell>
                <TableCell>{booking.pickupLocation?.address.split(',')[0]}</TableCell>
                <TableCell>{`${format(booking.startDate, "MMM d")} - ${format(booking.endDate, "MMM d, yyyy")}`}</TableCell>
                <TableCell>
                  <Select 
                    defaultValue={booking.status}
                    onValueChange={(newStatus: Booking['status']) => handleStatusChange(booking.id, newStatus)}
                  >
                    <SelectTrigger className="w-36 h-8 focus:ring-0">
                      <SelectValue asChild>
                         <Badge className={cn("text-xs font-semibold", statusColors[booking.status])}>
                           {booking.status}
                        </Badge>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Confirmed">Confirmed</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right font-semibold">${booking.totalPrice.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
