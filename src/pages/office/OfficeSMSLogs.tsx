import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { officeNavItems } from "./OfficeDashboard";
import { Eye } from "lucide-react";

const smsLogs = Array.from({ length: 9 }, (_, i) => ({
  logId: `7DAYS-S-${461 + i}`,
  patient: "John Smith",
  date: "24-06-2024",
  phone: "+1 (555) 123-4567",
  message: "Appointment reminder for tomorrow a...",
  patientStatus: "New Contact",
  smsStatus: "Delivered",
}));

const columns = [
  { key: "logId", label: "Log ID" },
  { key: "patient", label: "Patient Name" },
  { key: "date", label: "Created At" },
  { key: "phone", label: "Phone Number" },
  { key: "message", label: "Message" },
  { key: "patientStatus", label: "Patient Status", render: (v: string) => <StatusBadge status={v} /> },
  { key: "smsStatus", label: "SMS Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function OfficeSMSLogs() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">SMS Logs</h1>
      <p className="text-sm text-muted-foreground mb-6">View all SMS communication logs</p>

      <div className="bg-card border rounded-lg p-6">
        <div className="flex gap-2 mb-4">
          {["All", "Inbound", "Outbound"].map((tab, i) => (
            <Button key={tab} variant={i === 0 ? "default" : "outline"} size="sm" className={i === 0 ? "bg-action text-action-foreground" : ""}>
              {tab}
            </Button>
          ))}
        </div>
        <DataTable
          columns={columns}
          data={smsLogs}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
          )}
        />
      </div>
    </PortalLayout>
  );
}
