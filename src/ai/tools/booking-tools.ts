'use server';
/**
 * @fileOverview Tools for booking and managing car rentals.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { cars, bookings } from '@/lib/data';
import { Car, Booking } from '@/lib/types';

// Helper function to find a car
function findCar(carType: string, location: string): Car | undefined {
  return cars.find(car => 
    car.type.toLowerCase() === carType.toLowerCase() && 
    car.location.toLowerCase().includes(location.toLowerCase()) &&
    car.isAvailable
  );
}

export const getCarAvailability = ai.defineTool(
  {
    name: 'getCarAvailability',
    description: 'Check if a car type is available for specific dates and location.',
    inputSchema: z.object({
      carType: z.string().describe('The type of car (e.g., SUV, Sedan).'),
      location: z.string().describe('The city and state for pickup (e.g., San Francisco, CA).'),
      startDate: z.string().describe('The start date in YYYY-MM-DD format.'),
      endDate: z.string().describe('The end date in YYYY-MM-DD format.'),
    }),
    outputSchema: z.object({
      isAvailable: z.boolean(),
      pricePerDay: z.number().optional(),
      totalPrice: z.number().optional(),
    }),
  },
  async ({ carType, location, startDate, endDate }) => {
    console.log('Checking availability for:', { carType, location, startDate, endDate });
    const car = findCar(carType, location);

    if (!car) {
      return { isAvailable: false };
    }

    // Check for booking conflicts (simple check for demo purposes)
    const start = new Date(startDate);
    const end = new Date(endDate);
    const isBooked = bookings.some(booking =>
      booking.carId === car.id &&
      (start < booking.endDate && end > booking.startDate)
    );

    if (isBooked) {
      return { isAvailable: false };
    }
    
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
    const totalPrice = days * car.pricePerDay;

    return { isAvailable: true, pricePerDay: car.pricePerDay, totalPrice };
  }
);


export const createBooking = ai.defineTool(
  {
    name: 'createBooking',
    description: 'Creates a booking for a user after they have confirmed the details.',
    inputSchema: z.object({
      carType: z.string().describe('The type of car (e.g., SUV, Sedan).'),
      location: z.string().describe('The city and state for pickup (e.g., San Francisco, CA).'),
      startDate: z.string().describe('The start date in YYYY-MM-DD format.'),
      endDate: z.string().describe('The end date in YYYY-MM-DD format.'),
       // In a real app, you'd get the userId from the authenticated session
      userName: z.string().describe("The user's full name."),
      userEmail: z.string().email().describe("The user's email address."),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      bookingId: z.string().optional(),
      message: z.string(),
    }),
  },
  async ({ carType, location, startDate, endDate, userName, userEmail }) => {
    const car = findCar(carType, location);

    if (!car) {
      return { success: false, message: `Sorry, we could not find an available ${carType} in ${location}.` };
    }

    // First, verify availability again to be sure
    const availability = await getCarAvailability({ carType, location, startDate, endDate });
    if (!availability.isAvailable) {
        return { success: false, message: `Sorry, the ${car.name} is no longer available for those dates.` };
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
    const totalPrice = days * car.pricePerDay;

    const newBookingId = `b${bookings.length + 1}`;
    const newBooking: Booking = {
      id: newBookingId,
      carId: car.id,
      userId: 'whatsapp-user', // Placeholder
      startDate: start,
      endDate: end,
      totalPrice,
      status: 'Pending',
      createdAt: new Date(),
      car,
      user: { name: userName, email: userEmail },
      pickupLocation: { address: location, lat: 0, lng: 0 }, // Placeholder
    };

    bookings.push(newBooking);

    return {
      success: true,
      bookingId: newBookingId,
      message: `Great! I've created a booking for you. Your booking ID is ${newBookingId}. The total price is $${totalPrice.toFixed(2)}.`,
    };
  }
);
