import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  active: "bg-success/10 text-success",
  approved: "bg-success/10 text-success",
  confirmed: "bg-success/10 text-success",
  completed: "bg-success/10 text-success",
  paid: "bg-success/10 text-success",
  delivered: "bg-success/10 text-success",
  accepted: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  waiting: "bg-warning/10 text-warning",
  "in-active": "bg-muted text-muted-foreground",
  inactive: "bg-muted text-muted-foreground",
  rejected: "bg-destructive/10 text-destructive",
  cancelled: "bg-destructive/10 text-destructive",
  overdue: "bg-destructive/10 text-destructive",
  hold: "bg-muted text-muted-foreground",
  "new contact": "bg-action/10 text-action",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const key = status.toLowerCase();
  const style = statusStyles[key] || "bg-muted text-muted-foreground";
  
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", style, className)}>
      {status}
    </span>
  );
}
