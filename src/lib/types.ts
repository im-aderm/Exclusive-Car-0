export interface Car {
  id: string;
  name: string;
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Convertible' | 'Truck';
  pricePerDay: number;
  location: string;
  images: string[];
  features: string[];
  seats: number;
  fuelType: 'Gasoline' | 'Diesel' | 'Electric';
}

export interface Booking {
  id: string;
  car: Car;
  user: {
    name: string;
    email: string;
  };
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
}
