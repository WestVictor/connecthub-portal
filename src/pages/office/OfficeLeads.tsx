import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { officeNavItems } from "./OfficeDashboard";
import { Plus, Eye, Edit, Trash2 } from "lucide-react";

const leads = [
  { name: "Michael Brown", email: "michael@gmail.com", phone: "+1 (555) 111-2222", source: "Website", status: "New Contact" },
  { name: "Sarah Johnson", email: "sarah.j@gmail.com", phone: "+1 (555) 333-4444", source: "Google Ads", status: "Contacted" },
  { name: "David Kim", email: "david.k@gmail.com", phone: "+1 (555) 555-6666", source: "Referral", status: "Qualified" },
  { name: "Lisa Wang", email: "lisa.w@gmail.com", phone: "+1 (555) 777-8888", source: "Social Media", status: "Patient Lead" },
  { name: "Robert Chen", email: "robert.c@gmail.com", phone: "+1 (555) 999-0000", source: "Website", status: "New Contact" },
  { name: "Jennifer Park", email: "jen.p@gmail.com", phone: "+1 (555) 222-3333", source: "Other", status: "Contacted" },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "source", label: "Source" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function OfficeLeads() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Leads</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage potential patient leads</p>
        </div>
        <Button className="bg-action text-action-foreground hover:bg-action/90">
          <Plus className="h-4 w-4 mr-2" /> Add Lead
        </Button>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <div className="flex gap-2 mb-4">
          {["All", "New Contact", "Contacted", "Qualified", "Patient Lead"].map((tab, i) => (
            <Button key={tab} variant={i === 0 ? "default" : "outline"} size="sm" className={i === 0 ? "bg-action text-action-foreground" : ""}>
              {tab}
            </Button>
          ))}
        </div>
        <DataTable
          columns={columns}
          data={leads}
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
