
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookMarked, Car } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
        <header>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome, User
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
            Here's a quick overview of your account.
            </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BookMarked className="w-6 h-6" />
                        <span>Recent Booking</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">You have a booking for a <span className="font-semibold text-foreground">Tesla Model S</span> from <span className="font-semibold text-foreground">Aug 25 to Aug 28.</span></p>
                    <Button asChild variant="outline" className="mt-4">
                        <Link href="/dashboard/bookings">View All Bookings</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="bg-primary/10 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Car className="w-6 h-6" />
                        <span>Find Your Next Ride</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Ready for a new adventure? Browse our fleet and find the perfect car for your next trip.</p>
                    <Button asChild className="mt-4">
                        <Link href="/#car-filters">Browse Cars</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
