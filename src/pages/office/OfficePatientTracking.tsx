import { PortalLayout } from "@/components/layouts/PortalLayout";
import { officeNavItems } from "./OfficeDashboard";
import { Activity } from "lucide-react";

export default function OfficePatientTracking() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Patient Tracking</h1>
      <p className="text-sm text-muted-foreground mb-6">Track patient journey and status</p>

      <div className="bg-card border rounded-lg p-12 text-center">
        <Activity className="h-12 w-12 mx-auto mb-3 text-muted-foreground/30" />
        <p className="text-muted-foreground">Patient tracking data will appear here</p>
        <p className="text-sm text-muted-foreground/60 mt-1">Monitor patient status and journey through your practice</p>
      </div>
    </PortalLayout>
  );
}
