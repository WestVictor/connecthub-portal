import { Link, useLocation } from "react-router-dom";
import { Search, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-action flex items-center justify-center">
              <span className="text-action-foreground font-display font-bold text-sm">DF</span>
            </div>
            <span className="font-display font-bold text-lg text-primary">DentistFind</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-action ${location.pathname === "/" ? "text-action" : "text-foreground"}`}>
              Home
            </Link>
            <Link to="/search" className={`text-sm font-medium transition-colors hover:text-action ${location.pathname === "/search" ? "text-action" : "text-foreground"}`}>
              Find Dentist
            </Link>
            <Link to="/blog" className={`text-sm font-medium transition-colors hover:text-action ${location.pathname === "/blog" ? "text-action" : "text-foreground"}`}>
              Blog
            </Link>
            <Link to="/register" className={`text-sm font-medium transition-colors hover:text-action ${location.pathname === "/register" ? "text-action" : "text-foreground"}`}>
              Register as Office
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link to="/login">Portal Login</Link>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t bg-card p-4 space-y-3">
            <Link to="/" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/search" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>Find Dentist</Link>
            <Link to="/blog" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>Blog</Link>
            <Link to="/register" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>Register as Office</Link>
            <Link to="/login" className="block text-sm font-medium text-action" onClick={() => setMobileOpen(false)}>Portal Login</Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-action flex items-center justify-center">
                <span className="text-action-foreground font-display font-bold text-sm">DF</span>
              </div>
              <span className="font-display font-bold text-lg">DentistFind</span>
            </div>
            <p className="text-sm opacity-70">Connecting patients with trusted dental professionals across Canada.</p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">For Patients</h4>
            <div className="space-y-2 text-sm opacity-70">
              <p>Find a Dentist</p>
              <p>Dental Services</p>
              <p>Blog & Resources</p>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">For Offices</h4>
            <div className="space-y-2 text-sm opacity-70">
              <p>Register Your Office</p>
              <p>Office Portal</p>
              <p>Pricing</p>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-3">Company</h4>
            <div className="space-y-2 text-sm opacity-70">
              <p>About Us</p>
              <p>Contact</p>
              <p>Terms & Privacy</p>
            </div>
          </div>
        </div>
        <div className="container mt-8 pt-8 border-t border-primary-foreground/10 text-sm opacity-50">
          © 2025 Dentist Find, Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
