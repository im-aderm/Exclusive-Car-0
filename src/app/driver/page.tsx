import { DriverDashboard } from "@/components/driver-dashboard";

export default function DriverPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Driver Dashboard
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          View and manage your assigned trips.
        </p>
      </header>
      <DriverDashboard />
    </div>
  );
}
