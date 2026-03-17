import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Phone, Navigation, Clock, Shield } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function OfficeDetailPage() {
  const { id } = useParams();

  return (
    <PublicLayout>
      {/* Office Header */}
      <div className="bg-card border-b">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 rounded-xl bg-action/10 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-bold text-action text-3xl">S</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-action/10 text-action text-xs font-medium px-2 py-0.5 rounded">Patient Choice</span>
              </div>
              <h1 className="font-display text-2xl font-bold">Smile Dental Office</h1>
              <p className="text-muted-foreground">A Dental Practice in Bradenton</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">2.6 mi • 109 44th Ave E, Ste 200, Bradenton, FL 34203</span>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-medium">4.67</span>
                <span className="text-muted-foreground text-sm">(3 reviews)</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <Button className="bg-action text-action-foreground hover:bg-action/90" asChild>
                <Link to={`/office/${id}/appointment`}>Book Appointment</Link>
              </Button>
              <Button variant="outline"><Phone className="h-4 w-4 mr-2" /> Call Office</Button>
              <Button variant="outline"><Navigation className="h-4 w-4 mr-2" /> Get Directions</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border rounded-lg p-6">
            <h2 className="font-display font-semibold text-lg mb-3">About This Office</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Smile Dental Office is a comprehensive dental practice providing a full range of dental services.
              Our team of experienced professionals is dedicated to providing the highest quality dental care in a comfortable, 
              welcoming environment. We utilize the latest technology and techniques to ensure optimal results for our patients.
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h2 className="font-display font-semibold text-lg mb-3">Services Offered</h2>
            <div className="flex flex-wrap gap-2">
              {["General Dentistry", "Cosmetic Dentistry", "Orthodontics", "Teeth Whitening", "Root Canal", "Dental Implants", "Invisalign", "Pediatric Dentistry"].map(s => (
                <span key={s} className="bg-muted text-muted-foreground text-xs px-3 py-1.5 rounded-full">{s}</span>
              ))}
            </div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h2 className="font-display font-semibold text-lg mb-3">Office Gallery</h2>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Photo {i}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h2 className="font-display font-semibold text-lg mb-3">Reviews</h2>
            {[
              { name: "Sarah M.", rating: 5, text: "Excellent service! Dr. Smith was very professional and made me feel comfortable throughout the procedure.", date: "2 weeks ago" },
              { name: "James K.", rating: 4, text: "Great office, clean and modern. Wait time was a bit long but the quality of care made up for it.", date: "1 month ago" },
              { name: "Linda P.", rating: 5, text: "Best dental experience I've ever had. Highly recommend Smile Dental to anyone looking for quality dental care.", date: "2 months ago" },
            ].map((review, i) => (
              <div key={i} className={`py-4 ${i > 0 ? 'border-t' : ''}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{review.name}</span>
                  <div className="flex">{Array.from({ length: review.rating }).map((_, j) => <Star key={j} className="h-3 w-3 fill-warning text-warning" />)}</div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-sm text-muted-foreground">{review.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-card border rounded-lg p-6">
            <h3 className="font-display font-semibold mb-3">Office Location</h3>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-3">
              <MapPin className="h-8 w-8 text-muted-foreground opacity-30" />
            </div>
            <p className="text-sm text-muted-foreground">109 44th Ave E, Ste 200<br />Bradenton, FL 34203</p>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h3 className="font-display font-semibold mb-3">Office Hours</h3>
            <div className="space-y-2 text-sm">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map(day => (
                <div key={day} className="flex justify-between">
                  <span className="text-muted-foreground">{day}</span>
                  <span>9:00 AM - 5:00 PM</span>
                </div>
              ))}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sat</span>
                <span>9:00 AM - 2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sun</span>
                <span className="text-destructive">Closed</span>
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h3 className="font-display font-semibold mb-3">Insurance Accepted</h3>
            <div className="flex flex-wrap gap-2">
              {["Delta Dental", "Cigna", "Aetna", "MetLife"].map(ins => (
                <span key={ins} className="bg-success/10 text-success text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Shield className="h-3 w-3" /> {ins}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
