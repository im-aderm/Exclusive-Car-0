import { BookingDetails } from "@/components/booking-details";
import { bookings } from "@/lib/data";
import { notFound } from "next/navigation";

export default function BookingDetailPage({ params }: { params: { id: string } }) {
  const booking = bookings.find((b) => b.id === params.id);

  if (!booking) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Booking Details
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A summary of your booking with status and support options.
        </p>
      </header>
      <BookingDetails booking={booking} />
    </div>
  );
}
