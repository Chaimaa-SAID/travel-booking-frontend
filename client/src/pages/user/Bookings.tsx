import { useQuery } from "@tanstack/react-query"; 
import { getUserBookings } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import Navbar from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plane, Building2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Bookings() {
  const { user } = useAuth();

  const { data: bookings, isLoading } = useQuery({
  queryKey: ["user-bookings", user?.id],
  queryFn: async () => {
    try {
      if (!user?.id) return [];
      console.log("Fetching bookings for user ID:", user.id); 
      const result = await getUserBookings(user.id);
      console.log("Bookings fetched:", result); 
      return result;
    } catch (err) {
      console.error("Error fetching bookings:", err);
      return [];
    }
  },
  enabled: !!user && !!user.id,
});


  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold mb-8">My Bookings</h1>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings?.map((booking) => (
              <Card key={booking.id}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-2">
                    {booking.flightId ? <Plane className="h-5 w-5 text-primary" /> : booking.hotelId ? <Building2 className="h-5 w-5 text-secondary" /> : null}
                    <CardTitle className="text-xl">
                      {booking.flightId ? `Flight Booking #${booking.id}` : booking.hotelId ? `Hotel Booking #${booking.id}` : `Booking #${booking.id}`}
                    </CardTitle>
                  </div>
                  <Badge variant={booking.status === 'CONFIRMED' ? 'default' : 'destructive'}>
                    {booking.status}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">Booking ID: {booking.id}</div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4" />
                        {booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : ''}
                      </div>
                      <div className="font-bold text-lg mt-2">
                        Total: ${booking.totalPrice}
                      </div>
                    </div>
                    <Button variant="outline">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {bookings?.length === 0 && (
              <div className="text-center py-20 text-muted-foreground bg-white rounded-lg border">
                You haven't made any bookings yet.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
