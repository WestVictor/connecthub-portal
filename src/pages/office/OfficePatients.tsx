import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { officeNavItems } from "./OfficeDashboard";
import { Plus, Eye, Edit, Trash2, Phone, MessageSquare } from "lucide-react";

const patients = Array.from({ length: 9 }, () => ({
  name: "John Smith",
  createdAt: "2024-01-15 10:30:00",
  mobile: "+1 (555) 729 6296",
  email: "abcx@gmail.com",
  status: "New Contact",
}));

const columns = [
  { key: "name", label: "Name" },
  { key: "createdAt", label: "Created At" },
  { key: "mobile", label: "Mobile Number" },
  { key: "email", label: "Email" },
  { key: "status", label: "Patient Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function OfficePatients() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Patients</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your patient records</p>
        </div>
        <Button className="bg-action text-action-foreground hover:bg-action/90">
          <Plus className="h-4 w-4 mr-2" /> Add Patient
        </Button>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <DataTable
          columns={columns}
          data={patients}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Phone className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><MessageSquare className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </div>
          )}
        />
      </div>
    </PortalLayout>
  );
}
