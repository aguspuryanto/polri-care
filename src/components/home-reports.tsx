"use client";

import Link from "next/link";
import { EmptyReports, ReportCard, ReportSkeleton, cardClass } from "@/components/report-card";
import { useReports } from "@/lib/report-store";
import { isActive } from "@/lib/utils";

export function HomeReports() {
  const reports = useReports();
  const active = reports?.filter((report) => isActive(report.status));
  const updates = active?.filter((report) => !["Sistem", "Kamu"].includes(report.followUps[0].actor)).slice(0, 2) ?? [];
  return (
    <>
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-primary">Laporan aktif</h2>
          <Link href="/status" className="flex min-h-11 items-center text-sm font-bold text-secondary">Lihat semua</Link>
        </div>
        {!active ? <ReportSkeleton count={1}/> : active.length === 0
          ? <EmptyReports>Belum ada laporan. Kalau ada gangguan, lapor cepat ya. Kami bantu pantau.</EmptyReports>
          : <ReportCard report={active[0]} tracking/>}
      </section>
      {updates.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-extrabold text-primary">Tindak lanjut terbaru</h2>
          <ul className={`divide-y divide-line py-1! ${cardClass}`}>
            {updates.map((report) => (
              <li key={report.id}>
                <Link href={`/reports/${report.id}`} className="block py-3">
                  <span className="block text-sm font-bold">{report.followUps[0].actor}</span>
                  <span className="mt-0.5 block leading-6">“{report.followUps[0].note}”</span>
                  <span className="mt-1 block text-xs text-muted">{report.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
