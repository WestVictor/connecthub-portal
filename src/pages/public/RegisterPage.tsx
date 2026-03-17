import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Check } from "lucide-react";

export default function RegisterPage() {
  const [step, setStep] = useState(1);

  if (step === 3) {
    return (
      <PublicLayout>
        <div className="container max-w-lg py-20 text-center">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-8 w-8 text-success" />
          </div>
          <h1 className="font-display text-2xl font-bold mb-3">All Done!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for your application. We are reviewing it and may contact you for further information.
          </p>
          <Button className="bg-action text-action-foreground hover:bg-action/90" onClick={() => setStep(1)}>
            Back to Home Page
          </Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="container max-w-2xl py-12">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-8">
          {["Office Profile", "Verification"].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                i + 1 <= step ? "bg-action text-action-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {i + 1}
              </div>
              <span className={`text-sm font-medium ${i + 1 <= step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
              {i < 1 && <div className="w-12 h-px bg-border" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="bg-card border rounded-lg p-6 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold">Tell us about your dental office</h2>
              <p className="text-sm text-muted-foreground mt-1">Office Profile</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Office Name *</label><Input placeholder="ABC Dental Office" /></div>
              <div><label className="text-sm font-medium mb-1 block">Owner/Director Name *</label><Input placeholder="Dr. John Smith" /></div>
              <div><label className="text-sm font-medium mb-1 block">Email Address *</label><Input placeholder="contact@office.com" /></div>
              <div><label className="text-sm font-medium mb-1 block">Phone Number *</label><Input placeholder="+1(555)000-0000" /></div>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Street Address</label><Input placeholder="123 Main Street" /></div>
            <div className="grid grid-cols-3 gap-4">
              <div><label className="text-sm font-medium mb-1 block">City</label><Input placeholder="Toronto" /></div>
              <div><label className="text-sm font-medium mb-1 block">State</label><Input placeholder="ON" /></div>
              <div><label className="text-sm font-medium mb-1 block">ZIP Code</label><Input placeholder="10001" /></div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Office Description</label>
              <Textarea placeholder="Tell patients about your office, specialties, and what makes you unique..." rows={3} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Services Offered</label>
              <Input placeholder="General Dentistry, Cosmetic Dentistry, Orthodontics..." />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90" onClick={() => setStep(2)}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-card border rounded-lg p-6 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold">Office Verification</h2>
              <p className="text-sm text-muted-foreground mt-1">Upload your credentials and documentation for verification</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Medical License Number *</label><Input /></div>
              <div><label className="text-sm font-medium mb-1 block">Tax ID / EIN</label><Input /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Medical License Document *</label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground text-sm cursor-pointer hover:border-action/50 transition-colors">
                  Choose File
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Liability Insurance (Optional)</label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground text-sm cursor-pointer hover:border-action/50 transition-colors">
                  Choose File
                </div>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <h3 className="font-display font-semibold text-sm mb-2">What happens next?</h3>
              <ul className="text-sm text-muted-foreground space-y-1.5">
                <li>• Our team will review your application within 2-3 business days</li>
                <li>• We'll verify your credentials and documentation</li>
                <li>• You'll receive an email once your office is approved</li>
                <li>• After approval, you can start receiving patient appointments</li>
              </ul>
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90" onClick={() => setStep(3)}>Submit Application</Button>
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
