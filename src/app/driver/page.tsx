import { DriverDashboard } from "@/components/driver-dashboard";

export default function DriverPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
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
