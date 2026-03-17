import { PortalLayout } from "@/components/layouts/PortalLayout";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { dfNavItems } from "./DFDashboard";
import { Eye, Edit } from "lucide-react";
import { useState } from "react";

const orders = Array.from({ length: 10 }, (_, i) => ({
  orderId: "ORD-2024-001",
  office: "Sunrise Medical Center",
  status: ["Active", "Cancelled", "Completed", "Waiting"][i % 4],
  date: "24-05-2025",
  items: "3 items",
  amount: "$2,384",
}));

const invoices = Array.from({ length: 10 }, (_, i) => ({
  invoiceId: "INV-2024-001",
  orderId: "ORD-2024-001",
  office: "Sunrise Medical Center",
  status: ["Pending", "Paid", "Overdue"][i % 3],
  date: "24-05-2025",
  amount: "$2,384",
}));

const proposals = [
  { proposalId: "PROP-2024-001", orderId: "ORD-2024-001", office: "Sunrise Medical Center", status: "Accepted", date: "24-05-2025", amount: "$2,384" },
  { proposalId: "PROP-2024-002", orderId: "ORD-2024-002", office: "Sunrise Medical Center", status: "Accepted", date: "24-05-2025", amount: "$2,384" },
  { proposalId: "PROP-2024-003", orderId: "ORD-2024-003", office: "Sunrise Medical Center", status: "Rejected", date: "24-05-2025", amount: "$2,384" },
  { proposalId: "PROP-2024-004", orderId: "ORD-2024-004", office: "Sunrise Medical Center", status: "Accepted", date: "24-05-2025", amount: "$2,384" },
  { proposalId: "PROP-2024-005", orderId: "ORD-2024-005", office: "Sunrise Medical Center", status: "Accepted", date: "24-05-2025", amount: "$2,384" },
];

const items = [
  { name: "EHR Basic License Software", price: "$299/month", desc: "Basic EHR system access" },
  { name: "Patient Portal Add-on", price: "$150/month", desc: "Patient portal integration" },
  { name: "Telehealth Module Add-on", price: "$200/month", desc: "Video consultation feature" },
  { name: "Analytics Dashboard Premium", price: "$100/month", desc: "Advanced reporting tools" },
  { name: "Mobile App Access Add-on", price: "$75/month", desc: "Mobile application access" },
];

const packages = [
  { name: "Professional Package", price: "$599", includes: ["EHR Basic License", "Patient Portal", "Telehealth Module"] },
  { name: "Enterprise Package", price: "$799", includes: ["EHR Basic License", "Patient Portal", "Telehealth Module", "Analytics Dashboard", "Mobile App Access"] },
];

const orderColumns = [
  { key: "orderId", label: "Order ID" },
  { key: "office", label: "Office" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
  { key: "date", label: "Date" },
  { key: "items", label: "Items" },
  { key: "amount", label: "Amount" },
];

const invoiceColumns = [
  { key: "invoiceId", label: "Invoice ID" },
  { key: "orderId", label: "Order ID" },
  { key: "office", label: "Office" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
  { key: "date", label: "Date" },
  { key: "amount", label: "Amount" },
];

const proposalColumns = [
  { key: "proposalId", label: "Proposal ID" },
  { key: "orderId", label: "Order ID" },
  { key: "office", label: "Office" },
  { key: "status", label: "Status", render: (v: string) => <StatusBadge status={v} /> },
  { key: "date", label: "Date" },
  { key: "amount", label: "Amount" },
];

type Tab = "orders" | "invoices" | "proposals" | "items";

export default function DFBillings() {
  const [tab, setTab] = useState<Tab>("orders");

  return (
    <PortalLayout portalName="DF Portal" portalPrefix="/df-portal" navItems={dfNavItems}>
      <h1 className="font-display text-2xl font-bold mb-1">Billings Management</h1>
      <p className="text-sm text-muted-foreground mb-6">Manage orders, invoices, proposals, and billing items</p>

      <div className="flex gap-2 mb-6">
        {(["orders", "invoices", "proposals", "items"] as Tab[]).map((t) => (
          <Button key={t} variant={tab === t ? "default" : "outline"} size="sm" onClick={() => setTab(t)}
            className={tab === t ? "bg-action text-action-foreground" : ""}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </Button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="bg-card border rounded-lg p-6">
          <div className="flex gap-2 mb-4">
            {["All", "Active", "Waiting", "Completed", "Cancelled"].map((f, i) => (
              <Button key={f} variant={i === 0 ? "default" : "outline"} size="sm" className={i === 0 ? "bg-action text-action-foreground" : ""}>{f}</Button>
            ))}
          </div>
          <DataTable columns={orderColumns} data={orders} searchPlaceholder="Search by order id..."
            actions={() => (
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
              </div>
            )} />
        </div>
      )}

      {tab === "invoices" && (
        <div className="bg-card border rounded-lg p-6">
          <div className="flex gap-2 mb-4">
            {["All", "Pending", "Paid", "Overdue"].map((f, i) => (
              <Button key={f} variant={i === 0 ? "default" : "outline"} size="sm" className={i === 0 ? "bg-action text-action-foreground" : ""}>{f}</Button>
            ))}
          </div>
          <DataTable columns={invoiceColumns} data={invoices} searchPlaceholder="Search by invoice id..."
            actions={() => <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>} />
        </div>
      )}

      {tab === "proposals" && (
        <div className="bg-card border rounded-lg p-6">
          <DataTable columns={proposalColumns} data={proposals} searchPlaceholder="Search by proposal id..."
            actions={() => <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>} />
        </div>
      )}

      {tab === "items" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-lg p-6">
            <h3 className="font-display font-semibold text-lg mb-4">Available Items</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <span className="font-display font-semibold text-sm text-action">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card border rounded-lg p-6">
            <h3 className="font-display font-semibold text-lg mb-4">Package Details</h3>
            <div className="space-y-4">
              {packages.map((pkg) => (
                <div key={pkg.name} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display font-semibold">{pkg.name}</h4>
                    <span className="text-lg font-display font-bold text-action">{pkg.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Includes:</p>
                  <ul className="space-y-1">
                    {pkg.includes.map(item => (
                      <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-action" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
