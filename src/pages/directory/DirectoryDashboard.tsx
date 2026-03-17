import { PortalLayout } from "@/components/layouts/PortalLayout";
import { StatsCard } from "@/components/ui/stats-card";
import { DataTable } from "@/components/ui/data-table";
import { Building2, CheckCircle, Clock, Video, LayoutDashboard, Building, FileCheck, Film } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/directory" },
  { label: "Office Management", icon: Building, path: "/directory/offices" },
  { label: "Office Requests", icon: FileCheck, path: "/directory/requests" },
  { label: "Video Manager", icon: Film, path: "/directory/videos" },
];

const recentOffices = [
  { name: "Downtown Dental Excellence", email: "contact@downtowndental.com", phone: "+1 (555) 123-4567", location: "Chicago, IL" },
  { name: "Smile Care Toronto", email: "info@smilecare.ca", phone: "+1 (416) 555-0199", location: "Toronto, ON" },
  { name: "Pacific Dental Group", email: "hello@pacificdental.ca", phone: "+1 (604) 555-0234", location: "Vancouver, BC" },
  { name: "Ottawa Family Dental", email: "office@ottawafamily.ca", phone: "+1 (613) 555-0145", location: "Ottawa, ON" },
  { name: "Calgary Smile Centre", email: "info@calgarysmile.ca", phone: "+1 (403) 555-0178", location: "Calgary, AB" },
];

const columns = [
  { key: "name", label: "Office Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "location", label: "Location" },
];

export default function DirectoryDashboard() {
  return (
    <PortalLayout portalName="Directory Portal" portalPrefix="/directory" navItems={navItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Dashboard</h1>
      <p className="text-muted-foreground text-sm mb-6">Welcome back! Here's what's happening today.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatsCard label="Total Offices" value={248} icon={Building2} />
        <StatsCard label="Active Offices" value={156} icon={CheckCircle} />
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

export { navItems as directoryNavItems };
