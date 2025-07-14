import { BookingSummary } from "@/components/booking-summary";
import { bookings } from "@/lib/data";

export default function BookingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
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
