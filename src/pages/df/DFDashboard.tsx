import { PortalLayout } from "@/components/layouts/PortalLayout";
import { StatsCard } from "@/components/ui/stats-card";
import { DataTable } from "@/components/ui/data-table";
import { LayoutDashboard, Users, Building, Receipt, Building2, Clock, UserCheck } from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/df-portal" },
  { label: "Users", icon: Users, path: "/df-portal/users" },
  { label: "Offices", icon: Building, path: "/df-portal/offices" },
  { label: "Billings", icon: Receipt, path: "/df-portal/billings" },
];

const recentOffices = [
  { name: "Downtown Dental Excellence", email: "contact@downtowndental.com", phone: "+1 (555) 123-4567", location: "Chicago, IL" },
  { name: "Smile Care Toronto", email: "info@smilecare.ca", phone: "+1 (416) 555-0199", location: "Toronto, ON" },
  { name: "Pacific Dental Group", email: "hello@pacificdental.ca", phone: "+1 (604) 555-0234", location: "Vancouver, BC" },
  { name: "Ottawa Family Dental", email: "office@ottawafamily.ca", phone: "+1 (613) 555-0145", location: "Ottawa, ON" },
  { name: "Calgary Smile Centre", email: "info@calgarysmile.ca", phone: "+1 (403) 555-0178", location: "Calgary, AB" },
  { name: "Winnipeg Dental Clinic", email: "info@wpgdental.ca", phone: "+1 (204) 555-0222", location: "Winnipeg, MB" },
  { name: "Montreal Dental Studio", email: "contact@mtldental.ca", phone: "+1 (514) 555-0333", location: "Montreal, QC" },
];

const columns = [
  { key: "name", label: "Office Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "location", label: "Location" },
];

export default function DFDashboard() {
  return (
    <PortalLayout portalName="DF Portal" portalPrefix="/df-portal" navItems={navItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Super Admin Dashboard</h1>
      <p className="text-muted-foreground text-sm mb-6">Overview of your EHR platform performance</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatsCard label="Total Offices" value={24} icon={Building2} />
        <StatsCard label="Total Users" value={156} icon={UserCheck} />
        <StatsCard label="Pending Office Requests" value={4} icon={Clock} />
      </div>

      <div className="bg-card border rounded-lg p-6">
        <h2 className="font-display font-semibold text-lg mb-1">Recently Added Offices</h2>
        <p className="text-sm text-muted-foreground mb-4">Latest offices added to the directory</p>
        <DataTable columns={columns} data={recentOffices} searchPlaceholder="Search by name, email, phone..." />
      </div>
    </PortalLayout>
  );
}

export { navItems as dfNavItems };
