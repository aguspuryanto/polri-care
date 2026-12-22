"use client";

import { useState } from "react";
import { EmptyReports, ReportCard, ReportSkeleton } from "@/components/report-card";
import { useReports } from "@/lib/report-store";
import { cn, isActive, isFinished } from "@/lib/utils";
import type { Report } from "@/types/report";

const filters: { label: string; match: (report: Report) => boolean }[] = [
  { label: "Semua", match: () => true },
  { label: "Aktif", match: (report) => isActive(report.status) },
  { label: "Butuh info", match: (report) => report.status === "need_more_info" },
  { label: "Selesai", match: (report) => isFinished(report.status) },
];

export function StatusList() {
  const [selected, setSelected] = useState(0);
  const reports = useReports();
  const shown = reports?.filter(filters[selected].match);
  return (
    <>
      <div role="group" aria-label="Saring laporan" className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none]">
        {filters.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)} className={cn("min-h-11 shrink-0 rounded-full px-4 text-sm font-bold", index === selected ? "bg-primary text-white" : "bg-white text-primary shadow-soft")}>{label}</button>
        ))}
      </div>
      {!shown ? <ReportSkeleton/> : shown.length === 0
        ? <EmptyReports>{selected === 0 ? "Belum ada laporan. Kalau ada gangguan, lapor cepat ya. Kami bantu pantau." : "Tidak ada laporan dengan status ini."}</EmptyReports>
        : <ul className="space-y-3">{shown.map((report) => <li key={report.id}><ReportCard report={report} tracking/></li>)}</ul>}
    </>
  );
}
