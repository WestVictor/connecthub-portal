import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { directoryNavItems } from "./DirectoryDashboard";
import { Eye, Check, X } from "lucide-react";

const requests = [
  { name: "Downtown Dental Excellence", contact: "Dr. Patricia Moore", email: "contact@downtowndental.com", phone: "+1 (555) 123-4567", date: "24-10-2024", status: "Pending" },
  { name: "Smile Care Centre", contact: "Dr. Alan Shaw", email: "alan@smilecare.com", phone: "+1 (555) 234-5678", date: "23-10-2024", status: "Pending" },
  { name: "Pacific Dental", contact: "Dr. Kim Lee", email: "kim@pacificdental.ca", phone: "+1 (555) 345-6789", date: "22-10-2024", status: "Pending" },
  { name: "Westside Family Dental", contact: "Dr. Laura Chen", email: "laura@westsidedental.com", phone: "+1 (555) 456-7890", date: "21-10-2024", status: "Rejected" },
  { name: "Metro Dental Clinic", contact: "Dr. Robert Kim", email: "robert@metrodental.ca", phone: "+1 (555) 567-8901", date: "20-10-2024", status: "Approved" },
  { name: "Bright Smile Studio", contact: "Dr. Emily Park", email: "emily@brightsmile.ca", phone: "+1 (555) 678-9012", date: "19-10-2024", status: "Approved" },
  { name: "North End Dental", contact: "Dr. James Wilson", email: "james@northeaen.ca", phone: "+1 (555) 789-0123", date: "18-10-2024", status: "Approved" },
];

const columns = [
  { key: "name", label: "Office Name" },
  { key: "contact", label: "Contact Person" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function DirectoryRequests() {
  return (
    <PortalLayout portalName="Directory Portal" portalPrefix="/directory" navItems={directoryNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Office Requests</h1>
      <p className="text-sm text-muted-foreground mb-6">Review and manage office listing requests</p>

      <div className="bg-card border rounded-lg p-6">
        <div className="flex gap-2 mb-4">
          {["All", "Pending", "Approved", "Rejected", "Hold"].map((tab, i) => (
            <Button key={tab} variant={i === 0 ? "default" : "outline"} size="sm" className={i === 0 ? "bg-action text-action-foreground" : ""}>
              {tab}
            </Button>
          ))}
        </div>
        <DataTable
          columns={columns}
          data={requests}
          searchPlaceholder="Search by name, email, phone..."
          actions={(row) => (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
              {row.status === "Pending" && (
                <>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-success"><Check className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><X className="h-4 w-4" /></Button>
                </>
              )}
            </div>
          )}
        />
      </div>
    </PortalLayout>
  );
}
