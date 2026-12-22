import type { ReportStatus } from "@/types/report";
import { cn, statusFlow, statusStep } from "@/lib/utils";

export function StatusTrack({ status, onDark = false }: { status: ReportStatus; onDark?: boolean }) {
  const current = statusStep(status);
  const stopped = status === "closed" || status === "rejected";
  return (
    <div role="img" aria-label={`Tahap ${current + 1} dari ${statusFlow.length}`} className="flex gap-1">
      {statusFlow.map((step, index) => (
        <span
          key={step}
          className={cn(
            "h-2.5 rounded-full",
            index === current ? "flex-[3]" : "flex-1",
            index === current && !stopped && "tape",
            onDark && "[--tape-gap:#4a5670]",
            index === current && status === "closed" && (onDark ? "bg-tape" : "bg-ink"),
            index === current && status === "rejected" && "bg-alarm",
            index < current && (onDark ? "bg-tape" : "bg-ink"),
            index > current && (onDark ? "bg-white/20" : "bg-line"),
          )}
        />
      ))}
    </div>
  );
}
