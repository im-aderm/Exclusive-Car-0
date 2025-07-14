"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminCarList } from "./admin-car-list";
import { AdminBookingList } from "./admin-booking-list";

export function AdminDashboard() {
  return (
    <Tabs defaultValue="cars">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="cars">Cars</TabsTrigger>
        <TabsTrigger value="bookings">Bookings</TabsTrigger>
      </TabsList>
      <TabsContent value="cars">
        <AdminCarList />
      </TabsContent>
      <TabsContent value="bookings">
        <AdminBookingList />
      </TabsContent>
    </Tabs>
  );
}
