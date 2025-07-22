export interface Location {
  address: string;
  lat: number;
  lng: number;
  placeId?: string;
}

export interface Car {
  id: string;
  name: string;
  type: 'SUV' | 'Sedan' | 'Hatchback' | 'Convertible' | 'Truck' | 'Sports Car';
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
  role: 'user' | 'driver' | 'admin' | 'vendor' | 'vendor_pending_approval';
  createdAt: Date;
  photoURL?: string;
  displayName?: string;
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
  pickupLocation?: Location;
  dropoffLocation?: Location;

  // For convenience, we can still hold the denormalized data
  // for easier display in the UI without extra lookups.
  car?: Car;
  user?: {
    name: string;
    email: string;
  };
}
