import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Star, ArrowRight, Shield, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

const featuredOffices = [
  { name: "Smile Dental Care", location: "Toronto, ON", rating: 4.9, reviews: 447, specialty: "General & Cosmetic" },
  { name: "Downtown Dentistry", location: "Vancouver, BC", rating: 4.8, reviews: 312, specialty: "Orthodontics" },
  { name: "Bright Smile Clinic", location: "Ottawa, ON", rating: 4.7, reviews: 198, specialty: "Pediatric Dentistry" },
  { name: "Family Dental Group", location: "Calgary, AB", rating: 4.9, reviews: 256, specialty: "Implants & Surgery" },
];

const services = [
  { name: "General Dentistry", desc: "Routine checkups, cleanings, and preventive care" },
  { name: "Cosmetic Dentistry", desc: "Teeth whitening, veneers, and smile makeovers" },
  { name: "Orthodontics", desc: "Braces, Invisalign, and teeth alignment" },
  { name: "Oral Surgery", desc: "Extractions, implants, and surgical procedures" },
  { name: "Pediatric Dentistry", desc: "Specialized dental care for children" },
  { name: "Emergency Care", desc: "Same-day emergency dental services" },
];

export default function HomePage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container text-center">
          <p className="text-action font-medium text-sm mb-3">Meet your dentist in Toronto</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Top Dentists in Downtown Toronto
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-8 text-lg">
            Find trusted dental professionals in your neighbourhood. Book appointments, read reviews, and get the care you deserve.
          </p>

          <div className="max-w-2xl mx-auto flex gap-2 bg-card rounded-lg p-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search office, dentist..." className="pl-9 border-0 bg-transparent text-foreground" />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Toronto, Canada" className="pl-9 border-0 bg-transparent text-foreground" />
            </div>
            <Button className="bg-action text-action-foreground hover:bg-action/90" asChild>
              <Link to="/search">Find Dentist</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Verified Offices", value: "2,500+", icon: Shield },
            { label: "Happy Patients", value: "150K+", icon: Users },
            { label: "Cities Covered", value: "120+", icon: MapPin },
            { label: "Avg. Response Time", value: "< 2hrs", icon: Clock },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <stat.icon className="h-6 w-6 text-action" />
              <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-display text-2xl font-bold text-center mb-2">Discover More About Dental Care & Services</h2>
          <p className="text-muted-foreground text-center mb-10">Browse services offered by dental offices in your area</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <div key={s.name} className="bg-card border rounded-lg p-5 hover:border-action/30 transition-colors duration-150 cursor-pointer">
                <h3 className="font-display font-semibold mb-1">{s.name}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Offices */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl font-bold">Top Dentists in Your Area</h2>
              <p className="text-muted-foreground text-sm mt-1">Showing you top dentists in your neighbourhood</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/search">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredOffices.map((office, i) => (
              <Link key={i} to={`/office/${i + 1}`} className="bg-background border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-150">
                <div className="h-36 bg-gradient-to-br from-action/10 to-action/5 flex items-center justify-center">
                  <span className="font-display font-bold text-action text-lg">{office.name.charAt(0)}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-sm">{office.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {office.location}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                    <span className="text-xs font-medium">{office.rating}</span>
                    <span className="text-xs text-muted-foreground">({office.reviews} reviews)</span>
                  </div>
                  <p className="text-xs text-action mt-2">{office.specialty}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold mb-3">Are You a Dental Professional?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join DentistFind to reach more patients. Register your office and start receiving appointments today.
          </p>
          <Button className="bg-action text-action-foreground hover:bg-action/90" asChild>
            <Link to="/register">Register Your Office</Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
