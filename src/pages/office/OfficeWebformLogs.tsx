import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { officeNavItems } from "./OfficeDashboard";
import { Eye } from "lucide-react";

const webformLogs = [
  { id: "7DAYS-W461", name: "Tamela Morton", email: "tamela.morton@gmail.com", date: "Oct 19, 2025", office: "7 Days Dental", formType: "Footer Form", status: "Unknown" },
  { id: "7DAYS-W462", name: "Sarah Lee", email: "sarah.lee@gmail.com", date: "Oct 18, 2025", office: "7 Days Dental", formType: "Contact Us", status: "New Contact" },
  { id: "7DAYS-W463", name: "James Park", email: "james.p@gmail.com", date: "Oct 17, 2025", office: "7 Days Dental", formType: "Appointment", status: "Existing Patient" },
  { id: "7DAYS-W464", name: "Emily Chen", email: "emily.c@gmail.com", date: "Oct 16, 2025", office: "7 Days Dental", formType: "Footer Form", status: "New Contact" },
];

const columns = [
  { key: "id", label: "Webform ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "date", label: "Created At" },
  { key: "office", label: "Office" },
  { key: "formType", label: "Form Type" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function OfficeWebformLogs() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Webform Logs</h1>
      <p className="text-sm text-muted-foreground mb-6">View all webform submission logs</p>

      <div className="bg-card border rounded-lg p-6">
        <DataTable
          columns={columns}
          data={webformLogs}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
          )}
        />
      </div>
    </PortalLayout>
  );
}
