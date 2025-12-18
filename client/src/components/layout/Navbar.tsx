import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Plane, Hotel, User, LogOut, Menu } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-display font-bold text-xl text-primary">
            <Plane className="h-6 w-6" />
            <span>Horizon Travel</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/flights">
            <a className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/flights') ? 'text-primary' : 'text-muted-foreground'}`}>
              Flights
            </a>
          </Link>
          <Link href="/hotels">
            <a className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/hotels') ? 'text-primary' : 'text-muted-foreground'}`}>
              Hotels
            </a>
          </Link>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <User className="h-4 w-4" />
                  <span>{user.username}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {isAdmin ? (
                   <DropdownMenuItem asChild>
                     <Link href="/admin/dashboard">Admin Dashboard</Link>
                   </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem asChild>
                    <Link href="/bookings">My Bookings</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-2">
              <Link href="/auth/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/auth/register">
                <Button>Sign Up</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-4 mt-8">
                <Link href="/flights">
                  <a className="text-lg font-medium">Flights</a>
                </Link>
                <Link href="/hotels">
                  <a className="text-lg font-medium">Hotels</a>
                </Link>
                {user ? (
                  <>
                     {isAdmin ? (
                       <Link href="/admin/dashboard">
                         <a className="text-lg font-medium">Admin Dashboard</a>
                       </Link>
                     ) : (
                        <Link href="/bookings">
                          <a className="text-lg font-medium">My Bookings</a>
                        </Link>
                     )}
                     <Button onClick={logout} variant="destructive" className="w-full">
                       Logout
                     </Button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 mt-4">
                    <Link href="/auth/login">
                      <Button variant="outline" className="w-full">Login</Button>
                    </Link>
                    <Link href="/auth/register">
                      <Button className="w-full">Sign Up</Button>
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
