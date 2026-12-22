import type { ReportStatus } from "@/types/report";
import { statusLabels } from "@/lib/utils";

const styles: Record<ReportStatus, string> = {
  submitted: "bg-blue-100 text-blue-800",
  received: "bg-blue-100 text-blue-800",
  verification: "bg-yellow-200 text-yellow-950",
  assigned: "bg-purple-100 text-purple-800",
  in_progress: "bg-purple-100 text-purple-800",
  need_more_info: "bg-orange-200 text-orange-950",
  resolved: "bg-green-100 text-green-900",
  closed: "bg-green-100 text-green-900",
  rejected: "bg-red-100 text-red-800",
  reopened: "bg-purple-100 text-purple-800",
};

export function StatusBadge({ status }: { status: ReportStatus }) {
  return <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${styles[status]}`}><span aria-hidden className="size-1.5 rounded-full bg-current"/>{statusLabels[status]}</span>;
}
