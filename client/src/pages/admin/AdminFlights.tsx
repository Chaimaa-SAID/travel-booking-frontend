import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getFlights, createFlight, deleteFlight, Flight } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminFlights() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const { data: flights, isLoading } = useQuery({
    queryKey: ["flights"],
    queryFn: () => getFlights(),
  });

  const createMutation = useMutation({
    mutationFn: createFlight,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      setIsOpen(false);
      toast({ title: "Flight created" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteFlight,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights"] });
      toast({ title: "Flight deleted" });
    },
  });

  const columns = [
    { header: "Flight No.", accessorKey: "flightNumber" as keyof Flight },
    { header: "Airline", accessorKey: "airline" as keyof Flight },
    { header: "Origin", accessorKey: "origin" as keyof Flight },
    { header: "Destination", accessorKey: "destination" as keyof Flight },
    { header: "Price", accessorKey: "price" as keyof Flight },
    { 
      header: "Actions", 
      accessorKey: (flight: Flight) => (
        <Button 
          variant="destructive" 
          size="sm"
          onClick={() => deleteMutation.mutate(flight.id)}
        >
          Delete
        </Button>
      ),
      className: "text-right"
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    createMutation.mutate({
      airline: formData.get("airline") as string,
      flightNumber: formData.get("flightNumber") as string,
      origin: formData.get("origin") as string,
      destination: formData.get("destination") as string,
      departureTime: new Date().toISOString(),
      arrivalTime: new Date().toISOString(),
      price: Number(formData.get("price")),
      availableSeats: 100,
    });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold">Manage Flights</h1>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Flight
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Flight</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="airline">Airline</Label>
                <Input id="airline" name="airline" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="flightNumber">Flight Number</Label>
                <Input id="flightNumber" name="flightNumber" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="origin">Origin</Label>
                  <Input id="origin" name="origin" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input id="destination" name="destination" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price</Label>
                <Input id="price" name="price" type="number" required />
              </div>
              <Button type="submit" className="w-full">Create Flight</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? <div>Loading...</div> : <DataTable columns={columns} data={flights || []} />}
    </AdminLayout>
  );
}
