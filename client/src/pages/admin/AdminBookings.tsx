import AdminLayout from "@/components/layout/AdminLayout";
import { DataTable } from "@/components/ui/data-table";
import { useQuery } from "@tanstack/react-query";
import { getBookings, Booking } from "@/lib/api";
import { Badge } from "@/components/ui/badge";

export default function AdminBookings() {

  const { data: bookings, isLoading } = useQuery({
    queryKey: ["bookings"],
    queryFn: () => getBookings(),
  });

  const columns = [
    { header: "Booking ID", accessorKey: "id" as keyof Booking },

    { header: "User ID", accessorKey: "userId" as keyof Booking },

    { header: "Flight ID", accessorKey: "flightId" as keyof Booking },

    { header: "Hotel ID", accessorKey: "hotelId" as keyof Booking },

    {
      header: "Booking Date",
      accessorKey: (b: Booking) =>
        b.bookingDate ? new Date(b.bookingDate).toLocaleString() : ""
    },

    {
      header: "Total Price",
      accessorKey: (b: Booking) => `${b.totalPrice} DH`
    },

    {
      header: "Status",
      accessorKey: (booking: Booking) => (
        <Badge
          variant={
            booking.status === "CONFIRMED"
              ? "default"
              : booking.status === "PENDING"
              ? "secondary"
              : "destructive"
          }
        >
          {booking.status}
        </Badge>
      ),
    },
  ];

  return (
    <AdminLayout>
      <h1 className="text-3xl font-display font-bold mb-8">
        All Bookings
      </h1>

      {isLoading
        ? <div>Loading...</div>
        : <DataTable columns={columns} data={bookings || []} />}
    </AdminLayout>
  );
}
