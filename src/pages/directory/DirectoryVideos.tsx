import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { directoryNavItems } from "./DirectoryDashboard";
import { Plus, Edit, Trash2 } from "lucide-react";

const videos = [
  { title: "Top Dentist in Toronto", location: "Toronto, ON", longitude: "-79.347015", latitude: "43.651070", radius: "10", status: "Active" },
  { title: "Top Dentist in Vancouver", location: "Vancouver, BC", longitude: "-123.116226", latitude: "49.246292", radius: "10", status: "In-Active" },
  { title: "Top Dentist in Winnipeg", location: "Winnipeg, MT", longitude: "-97.138374", latitude: "49.895136", radius: "10", status: "Active" },
  { title: "Top Dentist in Surrey", location: "Surrey, BC", longitude: "-122.849143", latitude: "49.190431", radius: "10", status: "Active" },
  { title: "Top Dentist in Ottawa", location: "Ottawa, ON", longitude: "-75.697189", latitude: "45.421530", radius: "10", status: "Active" },
];

const columns = [
  { key: "title", label: "Video Title" },
  { key: "location", label: "Location" },
  { key: "longitude", label: "Longitude" },
  { key: "latitude", label: "Latitude" },
  { key: "radius", label: "Radius (Miles)" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function DirectoryVideos() {
  return (
    <PortalLayout portalName="Directory Portal" portalPrefix="/directory" navItems={directoryNavItems}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Homepage Video Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage location-based homepage videos</p>
        </div>
        <Button className="bg-action text-action-foreground hover:bg-action/90">
          <Plus className="h-4 w-4 mr-2" /> Add New Video
        </Button>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <DataTable
          columns={columns}
          data={videos}
          searchPlaceholder="Search by name, location..."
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
