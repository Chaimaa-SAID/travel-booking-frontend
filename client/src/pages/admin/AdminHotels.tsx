import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getHotels, createHotel, deleteHotel, Hotel } from "@/lib/api";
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

export default function AdminHotels() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const { data: hotels, isLoading } = useQuery({
    queryKey: ["hotels"],
    queryFn: () => getHotels(),
  });

  const createMutation = useMutation({
    mutationFn: createHotel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
      setIsOpen(false);
      toast({ title: "Hotel added" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteHotel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels"] });
      toast({ title: "Hotel removed" });
    },
  });

  const columns = [
    { header: "Name", accessorKey: "name" as keyof Hotel },
    { header: "Location", accessorKey: "location" as keyof Hotel },
    { header: "Price/Night", accessorKey: "pricePerNight" as keyof Hotel },
    { header: "Rating", accessorKey: "rating" as keyof Hotel },
    { 
      header: "Actions", 
      accessorKey: (hotel: Hotel) => (
        <Button 
          variant="destructive" 
          size="sm"
          onClick={() => deleteMutation.mutate(hotel.id)}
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
      name: formData.get("name") as string,
      location: formData.get("location") as string,
      description: "New hotel description",
      pricePerNight: Number(formData.get("price")),
      rating: 5,
      availableRooms: 50,
      imageUrl: "default"
    });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold">Manage Hotels</h1>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Hotel
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Hotel</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Hotel Name</Label>
                <Input id="name" name="name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price Per Night</Label>
                <Input id="price" name="price" type="number" required />
              </div>
              <Button type="submit" className="w-full">Create Hotel</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? <div>Loading...</div> : <DataTable columns={columns} data={hotels || []} />}
    </AdminLayout>
  );
}
