import { CarCard } from "@/components/car-card";
import { CarFilters } from "@/components/car-filters";
import { cars } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Find your perfect ride
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our collection of premium vehicles to find the perfect match for your next adventure.
        </p>
      </header>
      
      <CarFilters />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}
