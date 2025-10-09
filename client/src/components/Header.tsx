import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const handleLogin = () => {
    // Force full page navigation to backend auth route
    window.location.assign("/api/auth/login");
  };

  const handleLogout = () => {
    // Force full page navigation to backend logout route
    window.location.assign("/api/auth/logout");
  };

  const handleGetStarted = () => {
    navigate("/");
    // Scroll to feasibility checker after a short delay to allow navigation
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const getUserDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    if (user?.firstName) return user.firstName;
    if (user?.email) return user.email;
    return "User";
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 -m-2 p-2 rounded-md">
            <Home className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">Nuance ADU</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/plans" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Browse Plans
            </Link>
            <Link href="/builders" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Find Builders
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground" data-testid="text-user-name">
                  {getUserDisplayName()}
                </span>
                <Button variant="ghost" asChild data-testid="button-logout">
                  <a href="/api/auth/logout">Log Out</a>
                </Button>
              </>
            ) : (
              <Button variant="ghost" asChild data-testid="button-login">
                <a href="/api/auth/login">Log In</a>
              </Button>
            )}
            <Button onClick={handleGetStarted} data-testid="button-get-started">
              Get Started
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 gap-3">
            <Link href="/plans" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors p-2">
              Browse Plans
            </Link>
            <Link href="/builders" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors p-2">
              Find Builders
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors p-2">
              How It Works
            </Link>
            <div className="flex flex-col gap-2 pt-2 border-t border-border mt-2">
              {user ? (
                <>
                  <span className="text-sm text-muted-foreground px-2" data-testid="text-user-name-mobile">
                    {getUserDisplayName()}
                  </span>
                  <Button variant="ghost" className="w-full" asChild data-testid="button-logout-mobile">
                    <a href="/api/auth/logout">Log Out</a>
                  </Button>
                </>
              ) : (
                <Button variant="ghost" className="w-full" asChild data-testid="button-login-mobile">
                  <a href="/api/auth/login">Log In</a>
                </Button>
              )}
              <Button className="w-full" onClick={handleGetStarted} data-testid="button-get-started-mobile">
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
