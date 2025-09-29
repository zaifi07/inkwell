import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PenSquare, User } from "lucide-react";
import { useAuthState } from "@/hooks/useAuthState";

export const Header = () => {
  const { user, signOut } = useAuthState();

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <PenSquare className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">InkWell</span>
        </Link>
        
        <nav className="flex items-center space-x-4">
          <Link to="/">
            <Button variant="ghost">Home</Button>
          </Link>
          
          {user ? (
            <>
              <Link to="/admin">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Button 
                variant="ghost" 
                onClick={signOut}
                className="flex items-center space-x-2"
              >
                <User className="h-4 w-4" />
                <span>Sign Out</span>
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="default">Sign In</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};