import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { cardClass } from "@/components/report-card";
import { StatusBadge } from "@/components/status-badge";
import { mockReports } from "@/lib/mock-data";
import { isActive } from "@/lib/utils";

export default function OfficerPage() {
  const summary = [
    { label: "Aktif", count: mockReports.filter((report) => isActive(report.status)).length },
    { label: "Butuh info", count: mockReports.filter((report) => report.status === "need_more_info").length },
    { label: "Total", count: mockReports.length },
  ];
  return (
    <AppShell title="Antrean Petugas" back="/profil">
      <p className="mb-4 rounded-card bg-amber-100 p-4 text-sm leading-6 text-amber-950">Demo dengan laporan contoh. Halaman ini belum dilindungi login dan RBAC, jadi jangan dipakai untuk data operasional.</p>
      <dl className="flex rounded-card bg-primary py-4 text-white">
        {summary.map(({ label, count }) => (
          <div key={label} className="flex flex-1 flex-col-reverse px-4"><dt className="text-sm">{label}</dt><dd className="text-2xl font-extrabold">{count}</dd></div>
        ))}
      </dl>
      <ul className="mt-4 space-y-3">
        {mockReports.map((report) => (
          <li key={report.id}>
            <Link href={`/reports/${report.id}?dari=petugas`} className={`block ${cardClass}`}>
              <span className="flex items-center justify-between gap-3"><span className="text-sm text-muted">#{report.ticketNumber}</span><StatusBadge status={report.status}/></span>
              <span className="mt-2 block font-bold">{report.title}</span>
              <span className="mt-1 block text-sm leading-6 text-muted">{report.category}, {report.location}<br/>{report.createdAt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
