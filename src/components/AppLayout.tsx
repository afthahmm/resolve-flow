import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, FileText, LayoutDashboard, Plus, Shield } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function AppLayout() {
  const { profile, role, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const studentLinks = [
    { to: "/dashboard", label: "My Complaints", icon: FileText },
    { to: "/new-complaint", label: "New Complaint", icon: Plus },
  ];

  const adminLinks = [
    { to: "/admin", label: "All Complaints", icon: LayoutDashboard },
  ];

  const links = role === "admin" ? adminLinks : studentLinks;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to={role === "admin" ? "/admin" : "/dashboard"} className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-heading text-xl font-bold">ResolveX</span>
          </Link>

          <nav className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <Link key={link.to} to={link.to}>
                <Button
                  variant={isActive(link.to) ? "secondary" : "ghost"}
                  size="sm"
                  className="gap-2"
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-muted-foreground sm:block">
              {profile?.full_name || profile?.email}
            </span>
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={signOut}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="flex border-t sm:hidden">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="flex-1">
              <Button
                variant="ghost"
                className={`w-full gap-2 rounded-none ${isActive(link.to) ? "bg-secondary" : ""}`}
                size="sm"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Button>
            </Link>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
