import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Star, Phone, Navigation } from "lucide-react";
import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/ui/status-badge";

const offices = [
  { id: 1, name: "Smile Dental Office", address: "109 44th Ave E, Ste 200, Bradenton, FL 34203", distance: "2.6 mi", rating: 4.67, reviews: 3, network: "Delta Dental", badge: "Patient Choice" },
  { id: 2, name: "Sundance Dental Care", address: "1250 S Tamiami Trl, Sarasota, FL 34236", distance: "5.1 mi", rating: 4.8, reviews: 47, network: "Cigna", badge: null },
  { id: 3, name: "FMANOY Dental", address: "4200 Cortez Rd W, Bradenton, FL 34210", distance: "3.8 mi", rating: 4.5, reviews: 22, network: "Aetna", badge: null },
  { id: 4, name: "Denta Smile Studio", address: "800 Manatee Ave W, Bradenton, FL 34205", distance: "4.2 mi", rating: 4.9, reviews: 89, network: "MetLife", badge: "Patient Choice" },
  { id: 5, name: "Bayshore Family Dental", address: "3333 Bayshore Blvd, Tampa, FL 33629", distance: "6.5 mi", rating: 4.6, reviews: 31, network: "Delta Dental", badge: null },
  { id: 6, name: "Gulf Coast Smiles", address: "555 Gulf Dr, Holmes Beach, FL 34217", distance: "7.8 mi", rating: 4.7, reviews: 15, network: "Guardian", badge: null },
];

export default function SearchPage() {
  return (
    <PublicLayout>
      {/* Search Bar */}
      <div className="bg-card border-b py-4">
        <div className="container flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search office, dentist..." className="pl-9" />
          </div>
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Toronto, Canada" className="pl-9" />
          </div>
          <Button className="bg-action text-action-foreground hover:bg-action/90">Find Dentist</Button>
        </div>
      </div>

      <div className="container py-6">
        <div className="flex gap-6">
          {/* Results */}
          <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl">Bradenton, FL Dentists</h2>
              <p className="text-sm text-muted-foreground">{offices.length} offices found</p>
            </div>

            {offices.map((office) => (
              <Link
                key={office.id}
                to={`/office/${office.id}`}
                className="flex gap-4 bg-card border rounded-lg p-4 hover:shadow-sm transition-shadow duration-150"
              >
                <div className="w-20 h-20 rounded-lg bg-action/10 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-action text-lg">{office.name.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold">{office.name}</h3>
                    {office.badge && <StatusBadge status={office.badge} />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{office.distance} • {office.address}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                    <span className="text-sm font-medium">{office.rating}</span>
                    <span className="text-sm text-muted-foreground">({office.reviews} reviews)</span>
                  </div>
                  <p className="text-xs text-success mt-1">In-network • {office.network}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline" className="text-xs"><Phone className="h-3 w-3 mr-1" /> Call</Button>
                  <Button size="sm" variant="outline" className="text-xs"><Navigation className="h-3 w-3 mr-1" /> Directions</Button>
                </div>
              </Link>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="hidden lg:block w-96 sticky top-24 h-[calc(100vh-8rem)]">
            <div className="bg-card border rounded-lg h-full flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-12 w-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm">Map View</p>
                <p className="text-xs">Interactive map integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
