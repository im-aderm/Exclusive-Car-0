import { BookingSummary } from "@/components/booking-summary";
import { bookings } from "@/lib/data";

export default function BookingsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          My Bookings
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Review and manage your past and upcoming reservations.
        </p>
      </header>
      <div className="flex flex-col gap-6">
        {bookings.map((booking) => (
          <BookingSummary key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
}
