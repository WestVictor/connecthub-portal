import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="bg-card rounded-xl p-8 w-full max-w-sm shadow-xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-action flex items-center justify-center mx-auto mb-4">
            <span className="text-action-foreground font-display font-bold">DF</span>
          </div>
          <h1 className="font-display text-xl font-bold text-foreground">DentistFind</h1>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <Input type="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Password</label>
            <Input type="password" placeholder="••••••••" />
          </div>
          <Button className="w-full bg-action text-action-foreground hover:bg-action/90">Log In</Button>
        </div>

        <div className="mt-6 space-y-2">
          <p className="text-center text-sm text-muted-foreground">Select your portal:</p>
          <div className="grid grid-cols-1 gap-2">
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/directory">Directory Portal</Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/office-portal">Office Portal</Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/df-portal">DF Portal</Link>
            </Button>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Need help? Visit our Help Center
        </p>
        <p className="text-center text-xs text-muted-foreground mt-2">
          © 2025 Dentist Find, Inc. <Link to="/" className="text-action">Terms</Link> <Link to="/" className="text-action">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
