import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getFlights, Flight } from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Calendar, Clock, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import flightBg from "@assets/generated_images/airplane_window_view_of_clouds_and_sunset.png";

export default function FlightSearch() {
  const [search, setSearch] = useState("");
  const { user } = useAuth();
  const { toast } = useToast();
  
  const { data: flights, isLoading } = useQuery({
    queryKey: ["flights", search],
    queryFn: () => getFlights({ origin: search }),
  });

  const handleBook = (flight: Flight) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to book a flight",
        variant: "destructive"
      });
      return;
    }
    // In a real app, this would go to a booking summary page
    toast({
      title: "Flight Selected",
      description: `Proceeding to book flight ${flight.flightNumber}`,
    });
    // Add logic to redirect to booking/payment
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
           <img src={flightBg} className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <h1 className="text-3xl font-display font-bold mb-4">Find Your Flight</h1>
          <div className="flex gap-4 max-w-2xl bg-white/10 p-2 rounded-lg backdrop-blur-sm">
            <Input 
              placeholder="Search by Origin City..." 
              className="bg-white text-foreground border-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button variant="secondary">Search</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 flex-1">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid gap-4">
            {flights?.map((flight) => (
              <Card key={flight.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                      <span className="bg-muted px-2 py-1 rounded">{flight.airline}</span>
                      <span>{flight.flightNumber}</span>
                    </div>
                    <div className="flex items-center gap-8">
                      <div>
                        <div className="text-2xl font-bold">{new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                        <div className="text-muted-foreground">{flight.origin}</div>
                      </div>
                      <div className="flex flex-col items-center flex-1 min-w-[100px]">
                         <div className="text-xs text-muted-foreground mb-1">Direct</div>
                         <div className="w-full h-[2px] bg-border relative">
                           <Plane className="h-4 w-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground rotate-90" />
                         </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                        <div className="text-muted-foreground">{flight.destination}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 min-w-[150px] border-l pl-6">
                    <div className="text-2xl font-bold text-primary">${flight.price}</div>
                    <div className="text-sm text-muted-foreground">{flight.availableSeats} seats left</div>
                    <Button className="w-full" onClick={() => handleBook(flight)}>
                      Select
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {flights?.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                No flights found matching your criteria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
