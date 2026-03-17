import { PortalLayout } from "@/components/layouts/PortalLayout";
import { officeNavItems } from "./OfficeDashboard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const tabs = ["Office Profile", "SEO & Meta", "Verification", "Gallery"];

export default function OfficeSettings() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-6">Office Settings</h1>

      <div className="flex gap-2 mb-6">
        {tabs.map((tab, i) => (
          <Button key={tab} variant={i === activeTab ? "default" : "outline"} size="sm" onClick={() => setActiveTab(i)}
            className={i === activeTab ? "bg-action text-action-foreground" : ""}>
            {tab}
          </Button>
        ))}
      </div>

      <div className="bg-card border rounded-lg p-6">
        {activeTab === 0 && (
          <div className="space-y-6">
            <h2 className="font-display font-semibold text-lg">Tell us about your dental office</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Office Name *</label><Input defaultValue="Abc Dental Clinic" /></div>
              <div><label className="text-sm font-medium mb-1 block">Owner/Director Name *</label><Input defaultValue="Dr. John" /></div>
              <div><label className="text-sm font-medium mb-1 block">Email Address</label><Input defaultValue="contact@office.com" /></div>
              <div><label className="text-sm font-medium mb-1 block">Phone Number</label><Input defaultValue="+1 (555)000-0000" /></div>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Street Address</label><Input defaultValue="123 Main Street" /></div>
            <div className="grid grid-cols-3 gap-4">
              <div><label className="text-sm font-medium mb-1 block">City *</label><Input defaultValue="Toronto" /></div>
              <div><label className="text-sm font-medium mb-1 block">State *</label><Input defaultValue="Ontario" /></div>
              <div><label className="text-sm font-medium mb-1 block">Zip Code *</label><Input defaultValue="10001" /></div>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Office Description</label><Textarea defaultValue="Tell patients about your office, specialties, and what makes you unique..." rows={3} /></div>
            <div><label className="text-sm font-medium mb-1 block">Services Offered</label><Input defaultValue="General Dentistry, Cosmetic Dentistry, Orthodontics" /></div>
            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90">Save</Button>
            </div>
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-6">
            <h2 className="font-display font-semibold text-lg">SEO & Meta</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">URL Slug * (SEO-friendly URL)</label><Input defaultValue="dentistfind.com/offices/" /><p className="text-xs text-muted-foreground mt-1">Use lowercase letters, numbers, and hyphens only</p></div>
              <div><label className="text-sm font-medium mb-1 block">Meta Title *</label><Input defaultValue="Best Dental office in Toronto" /><p className="text-xs text-muted-foreground mt-1">Appears in search results. Keep under 60 characters.</p></div>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Meta Description *</label><Textarea defaultValue="Professional dental care in a comfortable environment" rows={2} /><p className="text-xs text-muted-foreground mt-1">Brief summary for search engines. Keep under 160 characters.</p></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Meta Keywords</label><Input defaultValue="dentist nyc, dental care, teeth cleaning" /><p className="text-xs text-muted-foreground mt-1">Use commas to separate</p></div>
              <div><label className="text-sm font-medium mb-1 block">Open Graph Image URL</label><Input defaultValue="https://example.com/image.jpg" /><p className="text-xs text-muted-foreground mt-1">Recommended size: 1200×630px</p></div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90">Save</Button>
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <div className="space-y-6">
            <h2 className="font-display font-semibold text-lg">Office Verification</h2>
            <p className="text-sm text-muted-foreground">Upload your credentials and documentation for verification</p>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Medical License Number *</label><Input defaultValue="DTN78531GFD" /></div>
              <div><label className="text-sm font-medium mb-1 block">Tax ID / EIN</label><Input defaultValue="45-675645213" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Medical License Document *</label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground text-sm">
                  <p>Upload your medical license (PDF, JPG, PNG)</p>
                  <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Liability Insurance (Optional)</label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground text-sm">
                  <p>Upload your insurance document</p>
                  <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90">Save</Button>
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div className="space-y-6">
            <h2 className="font-display font-semibold text-lg">Upload Gallery</h2>
            <p className="text-sm text-muted-foreground">Add images for your office</p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Add Logo *</label>
                <div className="border-2 border-dashed rounded-lg p-12 text-center text-muted-foreground text-sm">
                  <p>Upload your image (JPG, PNG)</p>
                  <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Add images/video *</label>
                <div className="border-2 border-dashed rounded-lg p-12 text-center text-muted-foreground text-sm">
                  <p>Upload media (MP4, JPG, PNG)</p>
                  <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-action text-action-foreground hover:bg-action/90">Save</Button>
            </div>
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
