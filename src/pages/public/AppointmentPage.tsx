import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useParams, Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";

export default function AppointmentPage() {
  const { id } = useParams();

  return (
    <PublicLayout>
      <div className="container max-w-4xl py-12">
        <h1 className="font-display text-2xl font-bold mb-6">Appointment Request</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Office Info Sidebar */}
          <div className="bg-card border rounded-lg p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-action/10 flex items-center justify-center">
                <span className="font-display font-bold text-action">S</span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm">Smile Dental Office</h3>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-warning text-warning" />
                  <span className="text-xs">4.9 (447 reviews)</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3" /> 109 44th Ave E, Ste 200, Bradenton, FL 34203
            </p>
            <p className="text-xs text-success mt-2">In-network • Delta Dental</p>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-card border rounded-lg p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Full Name</label><Input placeholder="John Doe" /></div>
              <div><label className="text-sm font-medium mb-1 block">Contact Number</label><Input placeholder="+1(555)000-0000" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Service Required</label>
                <Select><SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Checkup</SelectItem>
                    <SelectItem value="cleaning">Teeth Cleaning</SelectItem>
                    <SelectItem value="filling">Filling</SelectItem>
                    <SelectItem value="rootcanal">Root Canal</SelectItem>
                    <SelectItem value="cosmetic">Cosmetic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Last Dental Visit</label>
                <Select><SelectTrigger><SelectValue placeholder="Select Timeframe" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Less than 6 months</SelectItem>
                    <SelectItem value="2">6-12 months</SelectItem>
                    <SelectItem value="3">1-2 years</SelectItem>
                    <SelectItem value="4">More than 2 years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm mb-3">Dental Health Questions</h3>
              <div className="space-y-3">
                {["Are you experiencing any toothache?", "Do you have tooth sensitivity to hot/cold?", "Do you have bleeding gums?"].map((q) => (
                  <div key={q} className="flex items-center justify-between text-sm">
                    <span>{q}</span>
                    <div className="flex gap-3">
                      <label className="flex items-center gap-1"><input type="radio" name={q} className="text-action" /> Yes</label>
                      <label className="flex items-center gap-1"><input type="radio" name={q} className="text-action" /> No</label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" asChild><Link to={`/office/${id}`}>Cancel</Link></Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90">Submit Request</Button>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
