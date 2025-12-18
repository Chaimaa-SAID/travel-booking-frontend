import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Building2, MapPin, Calendar, Search } from "lucide-react";
import heroImage from "@assets/generated_images/cinematic_travel_hero_image_with_airplane_and_tropical_beach.png";

export default function Home() {
  const [_, setLocation] = useLocation();

  const handleSearch = (type: 'flights' | 'hotels') => {
    setLocation(`/${type}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Travel Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Discover Your Next Adventure
            </h1>
            <p className="text-xl text-white/90">
              Book flights and hotels for your dream destination with ease.
            </p>
          </div>

          {/* Search Widget */}
          <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm shadow-xl text-foreground animate-in fade-in zoom-in-95 duration-500 delay-200">
            <CardContent className="p-6">
              <Tabs defaultValue="flights" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 h-12">
                  <TabsTrigger value="flights" className="text-base gap-2">
                    <Plane className="h-4 w-4" /> Flights
                  </TabsTrigger>
                  <TabsTrigger value="hotels" className="text-base gap-2">
                    <Building2 className="h-4 w-4" /> Hotels
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="flights" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="From (City)" className="pl-9" />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="To (City)" className="pl-9" />
                    </div>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input type="date" className="pl-9" />
                    </div>
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90" onClick={() => handleSearch('flights')}>
                      <Search className="mr-2 h-4 w-4" /> Search Flights
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="hotels" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2 relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Destination (City or Hotel)" className="pl-9" />
                    </div>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input type="date" className="pl-9" />
                    </div>
                    <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90" onClick={() => handleSearch('hotels')}>
                      <Search className="mr-2 h-4 w-4" /> Search Hotels
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Destinations (Static Mock) */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-10 text-center">Popular Destinations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Paris, France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800" },
              { title: "Tokyo, Japan", img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800" },
              { title: "New York, USA", img: "https://images.unsplash.com/photo-1496442226666-8d4a0e62e6e9?auto=format&fit=crop&q=80&w=800" }
            ].map((dest, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl aspect-[4/5] cursor-pointer shadow-md hover:shadow-xl transition-all">
                <img 
                  src={dest.img} 
                  alt={dest.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">{dest.title}</h3>
                  <p className="text-sm opacity-90 mt-1">Explore flights & hotels</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
