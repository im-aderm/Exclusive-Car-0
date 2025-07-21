import { AdminBookingList } from "@/components/admin-booking-list";

export default function AdminBookingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Bookings Management
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Oversee and manage all customer reservations.
        </p>
      </header>
      <AdminBookingList />
    </div>
  );
}
