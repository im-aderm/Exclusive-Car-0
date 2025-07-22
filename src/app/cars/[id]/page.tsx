import { CarDetails } from "@/components/car-details";
import { cars } from "@/lib/data";
import { notFound } from "next/navigation";

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const car = cars.find((c) => c.id === params.id);

  if (!car) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CarDetails car={car} />
    </div>
  );
}
