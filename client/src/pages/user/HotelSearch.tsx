import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getHotels, Hotel } from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import hotelBg from "@assets/generated_images/modern_luxury_hotel_exterior_with_pool.png";

export default function HotelSearch() {
  const [search, setSearch] = useState("");
  const { user } = useAuth();
  const { toast } = useToast();
  
  const { data: hotels, isLoading } = useQuery({
    queryKey: ["hotels", search],
    queryFn: () => getHotels({ location: search }),
  });

  const handleBook = (hotel: Hotel) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to book a hotel",
        variant: "destructive"
      });
      return;
    }
    toast({
      title: "Hotel Selected",
      description: `Proceeding to book ${hotel.name}`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
           <img src={hotelBg} className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <h1 className="text-3xl font-display font-bold mb-4">Find Your Stay</h1>
          <div className="flex gap-4 max-w-2xl bg-white/10 p-2 rounded-lg backdrop-blur-sm">
            <Input 
              placeholder="Search by Location..." 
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotels?.map((hotel) => (
              <Card key={hotel.id} className="hover:shadow-lg transition-all group overflow-hidden">
                <div className="h-48 bg-muted relative">
                  <img 
                    src={hotel.id === 'h1' ? hotelBg : `https://source.unsplash.com/random/800x600/?hotel,${hotel.location}`} 
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://placehold.co/800x600?text=Hotel+Image"
                    }}
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-sm font-bold flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {hotel.rating}
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                       <h3 className="font-bold text-lg leading-tight mb-1">{hotel.name}</h3>
                       <div className="flex items-center text-muted-foreground text-sm">
                         <MapPin className="h-3 w-3 mr-1" />
                         {hotel.location}
                       </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {hotel.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <span className="text-xl font-bold text-primary">${hotel.pricePerNight}</span>
                      <span className="text-sm text-muted-foreground"> / night</span>
                    </div>
                    <Button onClick={() => handleBook(hotel)}>
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {hotels?.length === 0 && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                No hotels found.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
