import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { dfNavItems } from "./DFDashboard";
import { Eye, Edit, Trash2 } from "lucide-react";

const offices = Array.from({ length: 10 }, (_, i) => ({
  name: "Downtown Dental Excellence",
  email: "contact@downtowndental.com",
  phone: "+1 (555) 123-4567",
  status: i % 3 === 1 ? "In-Active" : "Active",
  location: "Chicago, IL",
}));

const columns = [
  { key: "name", label: "Office Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
  { key: "location", label: "Location" },
];

export default function DFOffices() {
  return (
    <PortalLayout portalName="DF Portal" portalPrefix="/df-portal" navItems={dfNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Offices Management</h1>
      <p className="text-sm text-muted-foreground mb-6">Manage all registered dental offices</p>

      <div className="bg-card border rounded-lg p-6">
        <DataTable
          columns={columns}
          data={offices}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </div>
          )}
        />
      </div>
    </PortalLayout>
  );
}
