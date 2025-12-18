import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import NotFound from "@/pages/not-found";

// User Pages
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Home from "@/pages/user/Home";
import FlightSearch from "@/pages/user/FlightSearch";
import HotelSearch from "@/pages/user/HotelSearch";
import Bookings from "@/pages/user/Bookings";

// Admin Pages
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminFlights from "@/pages/admin/AdminFlights";
import AdminHotels from "@/pages/admin/AdminHotels";
import AdminBookings from "@/pages/admin/AdminBookings";
import { Loader2 } from "lucide-react";

// Guards
function PrivateRoute({ component: Component, adminOnly = false }: { component: any, adminOnly?: boolean }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="h-screen w-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  }

  if (!user) {
    return <Redirect to="/auth/login" />;
  }

  if (adminOnly && user.role !== "ADMIN") {
    return <Redirect to="/" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/auth/login" component={Login} />
      <Route path="/auth/register" component={Register} />
      <Route path="/flights" component={FlightSearch} />
      <Route path="/hotels" component={HotelSearch} />

      {/* User Protected Routes */}
      <Route path="/bookings">
        <PrivateRoute component={Bookings} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/dashboard">
        <PrivateRoute component={AdminDashboard} adminOnly />
      </Route>
      <Route path="/admin/flights">
        <PrivateRoute component={AdminFlights} adminOnly />
      </Route>
      <Route path="/admin/hotels">
        <PrivateRoute component={AdminHotels} adminOnly />
      </Route>
      <Route path="/admin/bookings">
        <PrivateRoute component={AdminBookings} adminOnly />
      </Route>

      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
