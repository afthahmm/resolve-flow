import { Badge } from "@/components/ui/badge";
import type { Database } from "@/integrations/supabase/types";

type Status = Database["public"]["Enums"]["complaint_status"];

const config: Record<Status, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-[hsl(var(--status-pending))] text-white hover:bg-[hsl(var(--status-pending))]" },
  in_progress: { label: "In Progress", className: "bg-[hsl(var(--status-in-progress))] text-white hover:bg-[hsl(var(--status-in-progress))]" },
  resolved: { label: "Resolved", className: "bg-[hsl(var(--status-resolved))] text-white hover:bg-[hsl(var(--status-resolved))]" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const { label, className } = config[status];
  return <Badge className={className}>{label}</Badge>;
}
