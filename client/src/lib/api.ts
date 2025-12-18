import { nanoid } from 'nanoid';

// Types
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string; // ISO string
  arrivalTime: string; // ISO string
  price: number;
  availableSeats: number;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  description: string;
  pricePerNight: number;
  rating: number;
  availableRooms: number;
  imageUrl?: string;
}

export interface Booking {
  id: string;
  userId: string;
  type: 'FLIGHT' | 'HOTEL';
  itemId: string; // Flight ID or Hotel ID
  itemDetails: any; // Snapshot of the item
  status: 'CONFIRMED' | 'CANCELLED';
  date: string;
  totalPrice: number;
}

// Mock Data Store
const MOCK_DELAY = 800;

// Helper for delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API SERVICES ---

// AUTH SERVICE
export const login = async (credentials: any) => {
  await delay(MOCK_DELAY);
  // Mock Admin
  if (credentials.username === 'admin' && credentials.password === 'admin') {
    return {
      token: 'mock-jwt-admin-' + nanoid(),
      user: { id: 'admin-1', username: 'admin', email: 'admin@travel.com', role: 'ADMIN' }
    };
  }
  // Mock User
  return {
    token: 'mock-jwt-user-' + nanoid(),
    user: { id: 'user-1', username: credentials.username, email: 'user@test.com', role: 'USER' }
  };
};

export const register = async (data: any) => {
  await delay(MOCK_DELAY);
  return { success: true };
};

// FLIGHT SERVICE
const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'f1',
    airline: 'SkyHigh Airways',
    flightNumber: 'SH101',
    origin: 'New York (JFK)',
    destination: 'London (LHR)',
    departureTime: new Date(Date.now() + 86400000 * 2).toISOString(),
    arrivalTime: new Date(Date.now() + 86400000 * 2 + 25200000).toISOString(),
    price: 450,
    availableSeats: 120
  },
  {
    id: 'f2',
    airline: 'Oceanic',
    flightNumber: 'OC815',
    origin: 'Los Angeles (LAX)',
    destination: 'Sydney (SYD)',
    departureTime: new Date(Date.now() + 86400000 * 5).toISOString(),
    arrivalTime: new Date(Date.now() + 86400000 * 5 + 54000000).toISOString(),
    price: 1200,
    availableSeats: 45
  },
  {
    id: 'f3',
    airline: 'EuroWing',
    flightNumber: 'EW202',
    origin: 'London (LHR)',
    destination: 'Paris (CDG)',
    departureTime: new Date(Date.now() + 86400000 * 3).toISOString(),
    arrivalTime: new Date(Date.now() + 86400000 * 3 + 3600000).toISOString(),
    price: 150,
    availableSeats: 80
  },
  {
    id: 'f4',
    airline: 'Asian Air',
    flightNumber: 'AA99',
    origin: 'Tokyo (NRT)',
    destination: 'Singapore (SIN)',
    departureTime: new Date(Date.now() + 86400000 * 10).toISOString(),
    arrivalTime: new Date(Date.now() + 86400000 * 10 + 21600000).toISOString(),
    price: 600,
    availableSeats: 200
  },
  {
    id: 'f5',
    airline: 'US Trans',
    flightNumber: 'UT45',
    origin: 'Chicago (ORD)',
    destination: 'Miami (MIA)',
    departureTime: new Date(Date.now() + 86400000 * 1).toISOString(),
    arrivalTime: new Date(Date.now() + 86400000 * 1 + 10800000).toISOString(),
    price: 250,
    availableSeats: 15
  },
];

export const getFlights = async (searchParams?: any) => {
  await delay(MOCK_DELAY);
  let flights = [...MOCK_FLIGHTS];
  if (searchParams?.origin) {
    flights = flights.filter(f => f.origin.toLowerCase().includes(searchParams.origin.toLowerCase()));
  }
  if (searchParams?.destination) {
    flights = flights.filter(f => f.destination.toLowerCase().includes(searchParams.destination.toLowerCase()));
  }
  return flights;
};

export const createFlight = async (flight: Omit<Flight, 'id'>) => {
  await delay(MOCK_DELAY);
  const newFlight = { ...flight, id: nanoid() };
  MOCK_FLIGHTS.push(newFlight);
  return newFlight;
};

export const deleteFlight = async (id: string) => {
  await delay(MOCK_DELAY);
  const index = MOCK_FLIGHTS.findIndex(f => f.id === id);
  if (index > -1) MOCK_FLIGHTS.splice(index, 1);
  return { success: true };
};

// HOTEL SERVICE
const MOCK_HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'The Grand Resort',
    location: 'Maldives',
    description: 'Luxury overwater bungalows with stunning ocean views.',
    pricePerNight: 850,
    rating: 5,
    availableRooms: 10,
    imageUrl: 'hotel-luxury'
  },
  {
    id: 'h2',
    name: 'City Central Hotel',
    location: 'New York',
    description: 'Modern hotel in the heart of Manhattan.',
    pricePerNight: 350,
    rating: 4,
    availableRooms: 25,
    imageUrl: 'hotel-city'
  },
  {
    id: 'h3',
    name: 'Alpine Lodge',
    location: 'Swiss Alps',
    description: 'Cozy wooden lodge perfect for ski trips.',
    pricePerNight: 400,
    rating: 4.5,
    availableRooms: 5,
    imageUrl: 'hotel-snow'
  },
  {
    id: 'h4',
    name: 'Desert Oasis',
    location: 'Dubai',
    description: 'Experience the desert in ultimate luxury.',
    pricePerNight: 600,
    rating: 5,
    availableRooms: 15,
    imageUrl: 'hotel-desert'
  },
];

export const getHotels = async (searchParams?: any) => {
  await delay(MOCK_DELAY);
  let hotels = [...MOCK_HOTELS];
  if (searchParams?.location) {
    hotels = hotels.filter(h => h.location.toLowerCase().includes(searchParams.location.toLowerCase()));
  }
  return hotels;
};

export const createHotel = async (hotel: Omit<Hotel, 'id'>) => {
  await delay(MOCK_DELAY);
  const newHotel = { ...hotel, id: nanoid() };
  MOCK_HOTELS.push(newHotel);
  return newHotel;
};

export const deleteHotel = async (id: string) => {
  await delay(MOCK_DELAY);
  const index = MOCK_HOTELS.findIndex(h => h.id === id);
  if (index > -1) MOCK_HOTELS.splice(index, 1);
  return { success: true };
};

// BOOKING SERVICE
let MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    userId: 'user-1',
    type: 'FLIGHT',
    itemId: 'f1',
    itemDetails: MOCK_FLIGHTS[0],
    status: 'CONFIRMED',
    date: new Date().toISOString(),
    totalPrice: 450
  }
];

export const getBookings = async () => {
  await delay(MOCK_DELAY);
  return MOCK_BOOKINGS;
};

export const getUserBookings = async (userId: string) => {
  await delay(MOCK_DELAY);
  return MOCK_BOOKINGS.filter(b => b.userId === userId);
};

export const createBooking = async (bookingData: any) => {
  await delay(MOCK_DELAY);
  const newBooking = {
    id: nanoid(),
    status: 'CONFIRMED',
    date: new Date().toISOString(),
    ...bookingData
  };
  MOCK_BOOKINGS.push(newBooking);
  return newBooking;
};

// PAYMENT SERVICE
export const processPayment = async (paymentData: any) => {
  await delay(1500); // Simulate processing
  return { success: true, transactionId: nanoid() };
};
