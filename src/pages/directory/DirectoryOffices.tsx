import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { directoryNavItems } from "./DirectoryDashboard";
import { Plus, Eye, Edit, Trash2 } from "lucide-react";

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

export default function DirectoryOffices() {
  return (
    <PortalLayout portalName="Directory Portal" portalPrefix="/directory" navItems={directoryNavItems}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Office Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage all dental office listings</p>
        </div>
        <Button className="bg-action text-action-foreground hover:bg-action/90">
          <Plus className="h-4 w-4 mr-2" /> Add Office
        </Button>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <div className="flex gap-2 mb-4">
          {["All Offices", "Active", "In-Active"].map((tab, i) => (
            <Button key={tab} variant={i === 0 ? "default" : "outline"} size="sm" className={i === 0 ? "bg-action text-action-foreground" : ""}>
              {tab}
            </Button>
          ))}
        </div>
        <DataTable
          columns={columns}
          data={offices}
          searchPlaceholder="Search by name, email, phone..."
          actions={(row) => (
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
