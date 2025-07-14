import { CarDetails } from "@/components/car-details";
import { cars } from "@/lib/data";
import { notFound } from "next/navigation";

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const car = cars.find((c) => c.id === params.id);

  if (!car) {
    notFound();
  }

  return <CarDetails car={car} />;
}
