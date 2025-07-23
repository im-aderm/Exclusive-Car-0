
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminCarList } from "./admin-car-list";

export function AdminDashboard() {
  return (
    <Tabs defaultValue="cars">
      <TabsList className="grid w-full grid-cols-1 md:w-[200px]">
        <TabsTrigger value="cars">Cars</TabsTrigger>
      </TabsList>
      <TabsContent value="cars">
        <AdminCarList />
      </TabsContent>
    </Tabs>
  );
}
