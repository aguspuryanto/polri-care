import type { ReportStatus } from "@/types/report";
import { statusLabels } from "@/lib/utils";

const styles: Record<ReportStatus, string> = {
  submitted: "bg-desk text-ink",
  received: "bg-sky text-ink",
  verification: "bg-tape text-ink",
  assigned: "bg-sky text-ink",
  in_progress: "bg-ink text-white",
  need_more_info: "bg-tape text-ink",
  resolved: "bg-emerald-100 text-emerald-900",
  closed: "bg-desk text-ink-soft",
  rejected: "bg-alarm-soft text-alarm",
  reopened: "bg-tape text-ink",
};

export function StatusBadge({ status }: { status: ReportStatus }) {
  return <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>{statusLabels[status]}</span>;
}
