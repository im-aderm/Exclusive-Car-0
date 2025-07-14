"use client";

import { cars } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import Image from "next/image";

export function AdminCarList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Cars</CardTitle>
        <CardDescription>
          View, edit, or unlist your vehicle inventory.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Car</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Price/Day</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cars.map((car) => (
              <TableRow key={car.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-20 rounded-md overflow-hidden">
                       <Image src={car.images[0]} alt={car.name} fill className="object-cover" data-ai-hint={`${car.type.toLowerCase()} car`} />
                    </div>
                    <div className="flex flex-col">
                      <span>{car.name}</span>
                      <span className="text-sm text-muted-foreground">{car.type}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{car.location}</TableCell>
                <TableCell>${car.pricePerDay.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant={car.isAvailable ? "secondary" : "destructive"}>
                    {car.isAvailable ? "Listed" : "Unlisted"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
