import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { officeNavItems } from "./OfficeDashboard";
import { Eye } from "lucide-react";

const callLogs = Array.from({ length: 8 }, (_, i) => ({
  logId: `7DAYS-C-${300 + i}`,
  patient: "John Smith",
  date: "Oct 21, 2025",
  phone: "+1 (555) 123-4567",
  duration: "2:27",
  type: i % 2 === 0 ? "Inbound" : "Outbound",
  office: "7 Days Dental",
}));

const columns = [
  { key: "logId", label: "Log ID" },
  { key: "patient", label: "Patient Name" },
  { key: "date", label: "Date" },
  { key: "phone", label: "Phone Number" },
  { key: "duration", label: "Duration" },
  { key: "type", label: "Type" },
  { key: "office", label: "Office" },
];

export default function OfficeCallLogs() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Call Logs</h1>
      <p className="text-sm text-muted-foreground mb-6">View all call communication logs</p>

      <div className="bg-card border rounded-lg p-6">
        <DataTable
          columns={columns}
          data={callLogs}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
          )}
        />
      </div>
    </PortalLayout>
  );
}
