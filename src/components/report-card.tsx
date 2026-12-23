import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { cn, isActive, publicStage, publicStages } from "@/lib/utils";
import type { Report } from "@/types/report";

export const cardClass = "rounded-card border border-line bg-white p-4 shadow-soft";

export function ReportCard({ report, tracking = false }: { report: Report; tracking?: boolean }) {
  const stage = publicStage(report.status);
  return (
    <Link href={`/reports/${report.id}`} className={`block transition active:scale-[0.98] ${cardClass}`}>
      <span className="flex items-center justify-between gap-3"><span className="text-sm text-muted">#{report.ticketNumber}</span><StatusBadge status={report.status}/></span>
      <span className="mt-2 block text-lg leading-snug font-bold">{report.title}</span>
      {tracking && isActive(report.status) && (
        <>
          <span role="img" aria-label={`Tahap ${stage + 1} dari ${publicStages.length}`} className="mt-4 flex gap-1.5">
            {publicStages.map((name, index) => <span key={name} className={cn("h-2 flex-1 rounded-full", index <= stage ? "bg-secondary" : "bg-line")}/>)}
          </span>
          <span className="mt-3 flex items-center justify-between gap-3 text-sm">
            <span className="text-muted">Berikutnya: {publicStages[stage + 1]}</span>
            <span className="flex shrink-0 items-center gap-1 font-bold text-secondary">Lihat tracking <ArrowRight size={16}/></span>
          </span>
        </>
      )}
    </Link>
  );
}

export function ReportSkeleton({ count = 2 }: { count?: number }) {
  return (
    <div role="status" aria-label="Memuat laporan" className="space-y-3">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={`motion-safe:animate-pulse ${cardClass}`}><div className="h-4 w-2/5 rounded-full bg-line"/><div className="mt-4 h-5 w-4/5 rounded-full bg-line"/><div className="mt-4 h-2 rounded-full bg-line"/></div>
      ))}
    </div>
  );
}

export function EmptyReports({ children }: { children: React.ReactNode }) {
  return <p className="rounded-card border-2 border-dashed border-slate-300 px-5 py-8 text-center leading-7 text-muted">{children}</p>;
}
