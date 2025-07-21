
import { BookingSummary } from "@/components/booking-summary";
import { bookings } from "@/lib/data";

// In a real app, you would filter bookings for the logged-in user
const userBookings = bookings.filter(b => b.userId === 'u1' || b.userId === 'u2');


export default function ClientBookingsPage() {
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
        {userBookings.map((booking) => (
          <BookingSummary key={booking.id} booking={booking} />
        ))}
         {userBookings.length === 0 && (
            <p className="text-muted-foreground text-center py-8">You have no bookings yet.</p>
        )}
      </div>
    </div>
  );
}
