import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { dfNavItems } from "./DFDashboard";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

const dfAdmins = [
  { name: "Dr. Sarah Johnson", email: "sarah@clinic1.com", phone: "+1 (555) 123-4567" },
  { name: "Dr. Lisa Thompson", email: "lisa@clinic5.com", phone: "+1 (555) 234-5678" },
];

const officeUsers = [
  { name: "Dr. Michael Chen", email: "michael@clinic2.com", phone: "+1 (555) 345-6789" },
  { name: "Dr. Emily Rodriguez", email: "emily@clinic3.com", phone: "+1 (555) 456-7890" },
  { name: "Dr. James Wilson", email: "james@clinic4.com", phone: "+1 (555) 567-8901" },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
];

export default function DFUsers() {
  const [tab, setTab] = useState<"admins" | "office">("admins");

  return (
    <PortalLayout portalName="DF Portal" portalPrefix="/df-portal" navItems={dfNavItems}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Users Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage all system users and their permissions</p>
        </div>
        <Button className="bg-action text-action-foreground hover:bg-action/90">
          <Plus className="h-4 w-4 mr-2" /> Add User
        </Button>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <div className="flex gap-2 mb-4">
          <Button variant={tab === "admins" ? "default" : "outline"} size="sm" onClick={() => setTab("admins")}
            className={tab === "admins" ? "bg-action text-action-foreground" : ""}>DF Admins</Button>
          <Button variant={tab === "office" ? "default" : "outline"} size="sm" onClick={() => setTab("office")}
            className={tab === "office" ? "bg-action text-action-foreground" : ""}>Office Users</Button>
        </div>
        <DataTable
          columns={columns}
          data={tab === "admins" ? dfAdmins : officeUsers}
          searchPlaceholder="Search by name, email, phone..."
          actions={() => (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </div>
          )}
        />
      </div>
    </PortalLayout>
  );
}
