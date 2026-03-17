import { PortalLayout } from "@/components/layouts/PortalLayout";
import { StatsCard } from "@/components/ui/stats-card";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { LayoutDashboard, Calendar, Users, UserPlus, MessageSquare, Phone, FileText, MessagesSquare, Activity, Settings } from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/office-portal" },
  { label: "Appointments", icon: Calendar, path: "/office-portal/appointments" },
  { label: "Patients", icon: Users, path: "/office-portal/patients" },
  { label: "Leads", icon: UserPlus, path: "/office-portal/leads" },
  { label: "SMS Logs", icon: MessageSquare, path: "/office-portal/logs/sms" },
  { label: "Call Logs", icon: Phone, path: "/office-portal/logs/calls" },
  { label: "Webform Logs", icon: FileText, path: "/office-portal/logs/webforms" },
  { label: "Chat Widget", icon: MessagesSquare, path: "/office-portal/logs/chat" },
  { label: "Patient Tracking", icon: Activity, path: "/office-portal/tracking" },
  { label: "Office Settings", icon: Settings, path: "/office-portal/settings" },
];

const recentSMS = [
  { logId: "7DAYS-S-461", patient: "John Smith", date: "24-06-2024", phone: "+1 (555) 123-4567", message: "Appointment reminder for tomorrow a...", patientStatus: "New Contact", smsStatus: "Delivered" },
  { logId: "7DAYS-S-462", patient: "Sarah Lee", date: "24-06-2024", phone: "+1 (555) 234-5678", message: "Your cleaning appointment is schedu...", patientStatus: "Existing Patient", smsStatus: "Delivered" },
  { logId: "7DAYS-S-463", patient: "Mike Brown", date: "23-06-2024", phone: "+1 (555) 345-6789", message: "Follow-up appointment reminder...", patientStatus: "New Contact", smsStatus: "Delivered" },
  { logId: "7DAYS-S-464", patient: "Emily Chen", date: "23-06-2024", phone: "+1 (555) 456-7890", message: "Your dental records are ready for...", patientStatus: "Existing Patient", smsStatus: "Delivered" },
  { logId: "7DAYS-S-465", patient: "James Park", date: "22-06-2024", phone: "+1 (555) 567-8901", message: "Appointment confirmed for next Tue...", patientStatus: "New Contact", smsStatus: "Delivered" },
];

const columns = [
  { key: "logId", label: "Log ID" },
  { key: "patient", label: "Patient Name" },
  { key: "date", label: "Created At" },
  { key: "phone", label: "Phone Number" },
  { key: "message", label: "Message" },
  { key: "patientStatus", label: "Patient Status", render: (v: string) => <StatusBadge status={v} /> },
  { key: "smsStatus", label: "SMS Status", render: (v: string) => <StatusBadge status={v} /> },
];

export default function OfficeDashboard() {
  return (
    <PortalLayout portalName="Office Portal" portalPrefix="/office-portal" navItems={navItems}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-action/10 flex items-center justify-center">
          <span className="font-display font-bold text-action text-sm">SD</span>
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Smile Dental Care</h1>
          <p className="text-sm text-muted-foreground">Dashboard</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatsCard label="Total Patients" value={342} icon={Users} />
        <StatsCard label="Appointments Today" value={12} icon={Calendar} />
        <StatsCard label="New Leads" value={8} icon={UserPlus} />
        <StatsCard label="Pending SMS" value={23} icon={MessageSquare} />
      </div>

      <div className="bg-card border rounded-lg p-6">
        <h2 className="font-display font-semibold text-lg mb-1">Recent Logs</h2>
        <p className="text-sm text-muted-foreground mb-4">View all communication and activity logs</p>
        <DataTable columns={columns} data={recentSMS} searchPlaceholder="Search by name, email, phone..." />
      </div>
    </PortalLayout>
  );
}

export { navItems as officeNavItems };
