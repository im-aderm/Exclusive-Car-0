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
  isAvailable?: boolean;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface User {
  uid: string;
  name: string;
  email: string;
  role: 'user' | 'driver' | 'admin';
  createdAt: Date;
}

export interface Booking {
  id: string;
  userId: string;
  carId: string;
  driverId?: string;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'In Progress';
  createdAt: Date;

  // For convenience, we can still hold the denormalized data
  // for easier display in the UI without extra lookups.
  car?: Car;
  user?: {
    name: string;
    email: string;
  };
}
