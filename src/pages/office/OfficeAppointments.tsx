import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { officeNavItems } from "./OfficeDashboard";
import { Eye, Edit } from "lucide-react";

const appointments = Array.from({ length: 10 }, (_, i) => ({
  name: "John Smith",
  email: "john.smith@email.com",
  phone: "+1 (555) 123-4567",
  service: "RTC, Filling",
  lastVisit: "2 months ago",
  status: i < 3 ? "Confirmed" : i < 7 ? "Pending" : "Cancelled",
}));

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "service", label: "Service Required" },
  { key: "lastVisit", label: "Last Dental Visit" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function OfficeAppointments() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Appointment Requests</h1>
      <p className="text-sm text-muted-foreground mb-6">Manage and schedule patient appointments</p>

      <div className="bg-card border rounded-lg p-6">
        <DataTable
          columns={columns}
          data={appointments}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
            </div>
          )}
        />
      </div>
    </PortalLayout>
  );
}
