
"use client";

import { bookings } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { MapPin } from "lucide-react";

export function DriverDashboard() {
  // In a real app, you'd filter bookings for the currently logged-in driver
  const driverId = "d1"; 
  const assignedBookings = bookings.filter(b => b.driverId === driverId && b.status !== 'Completed' && b.status !== 'Cancelled');
  const jobHistory = bookings.filter(b => b.driverId === driverId && (b.status === 'Completed' || b.status === 'Cancelled'));

  const statusColors: { [key: string]: string } = {
    Confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'In Progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    Completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    Cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  };

  const renderLocationLink = (location: any) => {
    if (!location || !location.lat || !location.lng) return <TableCell>N/A</TableCell>;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;
    return (
      <TableCell>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline hover:text-primary transition-colors">
          <MapPin className="w-4 h-4 shrink-0" />
          <span className="truncate">{location.address.split(',')[0]}</span>
        </a>
      </TableCell>
    )
  }

  const renderJobTable = (jobs: typeof bookings) => (
     <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Car</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Pick-up</TableHead>
          <TableHead>Drop-off</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {jobs.length > 0 ? jobs.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="font-medium">{booking.car?.name}</TableCell>
            <TableCell>{booking.user?.name}</TableCell>
            {renderLocationLink(booking.pickupLocation)}
            {renderLocationLink(booking.dropoffLocation)}
            <TableCell>
              <Badge className={cn("text-xs", statusColors[booking.status])}>
                {booking.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/bookings/${booking.id}`}>View Details</Link>
              </Button>
            </TableCell>
          </TableRow>
        )) : (
          <TableRow>
            <TableCell colSpan={6} className="text-center h-24">No jobs found.</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <Card>
        <CardHeader>
            <CardTitle>My Jobs</CardTitle>
            <CardDescription>Manage your assigned and completed trips.</CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="assigned">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="assigned">Assigned Jobs</TabsTrigger>
                    <TabsTrigger value="history">Job History</TabsTrigger>
                </TabsList>
                <TabsContent value="assigned" className="mt-4">
                    {renderJobTable(assignedBookings)}
                </TabsContent>
                <TabsContent value="history" className="mt-4">
                    {renderJobTable(jobHistory)}
                </Tabs-Content>
            </Tabs>
        </CardContent>
    </Card>
  );
}
