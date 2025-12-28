import { getToken, setToken, clearToken } from "./auth";

// ================= TYPES =================
export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  description?: string;
  pricePerNight: number;
  rating?: number;
  availableRooms?: number;
  imageUrl?: string;
}

export interface Booking {
  id: number;
  userId: number;
  flightId?: number;
  hotelId?: number;
  bookingDate: string;
  status: string;
  totalPrice: number;
}

export interface DecodedToken {
  sub?: string;
  email?: string;
  role?: string;
  exp?: number;
}

// ================= BASE URLs =================
const USER_SERVICE = "http://localhost:8084";
const FLIGHT_SERVICE = "http://localhost:8086";
const HOTEL_SERVICE = "http://localhost:8082";
const BOOKING_SERVICE = "http://localhost:8083";
const PAYMENT_SERVICE = "http://localhost:8085";


// ================= JWT HELPERS =================
export function decodeToken(token: string): DecodedToken | null {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

export function getUserRoleFromToken(): string | null {
  const token = getToken();
  if (!token) return null;
  const decoded = decodeToken(token);
  return decoded?.role || null;
}

export function getCurrentUser() {
  const token = getToken();
  if (!token) return null;

  const decoded = decodeToken(token);
  if (!decoded) return null;

  return {
    id: decoded.sub ? Number(decoded.sub) : null, 
    email: decoded.email || "",
    role: decoded.role || "",
  };
}


// ================= AUTH =================
export async function login(credentials: { email: string; password: string }) {
  const res = await fetch(`${USER_SERVICE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) throw new Error("Login failed");

  const data = await res.json();
  if (data?.token) setToken(data.token);

  return data;
}

export async function registerUser(data: { username: string; email: string; password: string }) {
  const res = await fetch(`${USER_SERVICE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, role: "USER" }),
  });

  const text = await res.text();
  if (!res.ok) throw new Error(`Registration failed: ${text}`);
  return JSON.parse(text);
}

export function logout() {
  clearToken();
}

// ================= FLIGHTS =================
export async function getFlights(params?: { origin?: string }): Promise<Flight[]> {
  const query = params?.origin ? `?origin=${params.origin}` : "";
  const res = await fetch(`${FLIGHT_SERVICE}/api/flights${query}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Failed to fetch flights");

  const data = await res.json();
  return data.map((f: any) => ({
    id: f.id.toString(),
    flightNumber: f.flightNumber,
    airline: "AT",
    origin: f.departureCity,
    destination: f.destinationCity,
    departureTime: f.departureDate,
    arrivalTime: f.arrivalDate,
    price: f.price,
    availableSeats: f.availableSeats,
  }));
}

// ================= FLIGHTS =================
export async function createFlight(flight: Partial<Flight>) {
  const res = await fetch(`${FLIGHT_SERVICE}/api/flights`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(flight),
  });

  if (!res.ok) throw new Error("Failed to create flight");
  return res.json();
}

export async function deleteFlight(id: string) {
  const res = await fetch(`${FLIGHT_SERVICE}/api/flights/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Failed to delete flight");
  return true;
}


// ================= HOTELS =================
export async function getHotels(params?: { location?: string }): Promise<Hotel[]> {
  const query = params?.location ? `?city=${params.location}` : "";
  const res = await fetch(`${HOTEL_SERVICE}/api/hotels${query}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Failed to fetch hotels");

  const data = await res.json();
  return data.map((h: any) => ({
    id: h.id.toString(),
    name: h.name,
    location: h.city,
    description: h.address,
    pricePerNight: h.pricePerNight,
    availableRooms: h.availableRooms,
    rating: 4,
    imageUrl: undefined,
  }));
}

// ================= HOTELS =================
export async function createHotel(hotel: Partial<Hotel>) {
  const res = await fetch(`${HOTEL_SERVICE}/api/hotels`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(hotel),
  });

  if (!res.ok) throw new Error("Failed to create hotel");
  return res.json();
}

export async function deleteHotel(id: string) {
  const res = await fetch(`${HOTEL_SERVICE}/api/hotels/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Failed to delete hotel");
  return true;
}


// ================= BOOKINGS =================
export async function getUserBookings(userId: number): Promise<Booking[]> {
  if (!userId) return [];
  const res = await fetch(`${BOOKING_SERVICE}/api/bookings/user/${userId}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error("Failed to fetch bookings");
  return res.json();
}

export async function createBooking(req: {
  flightId?: number;
  hotelId?: number;
  paymentMethod: string;
}) {
  const res = await fetch(`${BOOKING_SERVICE}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error("Failed to create booking");
  return res.json();
}
export async function getBookings(): Promise<Booking[]> {
  const res = await fetch(`${BOOKING_SERVICE}/api/bookings`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch all bookings");
  return res.json();
}
