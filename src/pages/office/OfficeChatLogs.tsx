import { PortalLayout } from "@/components/layouts/PortalLayout";
import { officeNavItems } from "./OfficeDashboard";
import { MessageSquare } from "lucide-react";

export default function OfficeChatLogs() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={officeNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Chat Widget</h1>
      <p className="text-sm text-muted-foreground mb-6">View chat conversations from the website widget</p>

      <div className="bg-card border rounded-lg p-12 text-center">
        <MessageSquare className="h-12 w-12 mx-auto mb-3 text-muted-foreground/30" />
        <p className="text-muted-foreground">Chat conversations will appear here</p>
        <p className="text-sm text-muted-foreground/60 mt-1">Messages from your website chat widget are logged here</p>
      </div>
    </PortalLayout>
  );
}
