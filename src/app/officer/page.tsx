import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import { mockReports } from "@/lib/mock-data";
import type { ReportStatus } from "@/types/report";

const summary: { label: string; status: ReportStatus }[] = [
  { label: "Diterima", status: "received" },
  { label: "Verifikasi", status: "verification" },
  { label: "Diproses", status: "in_progress" },
];

export default function OfficerPage() {
  return (
    <AppShell>
      <SectionHeading title="Antrean petugas" description="Contoh laporan sesuai wilayah dan penugasan."/>
      <dl className="flex divide-x divide-sky-deep rounded-3xl bg-sky py-4">
        {summary.map(({ label, status }) => (
          <div key={status} className="flex flex-1 flex-col-reverse px-4">
            <dt className="text-sm">{label}</dt>
            <dd className="font-display text-3xl font-extrabold">{mockReports.filter((report) => report.status === status).length}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-3 divide-y divide-line">
        {mockReports.map((report) => (
          <li key={report.id}>
            <Link href={`/reports/${report.id}?dari=petugas`} className="block py-5">
              <span className="flex items-center justify-between gap-3">
                <span className="text-sm text-ink-soft">{report.ticketNumber}</span>
                <StatusBadge status={report.status}/>
              </span>
              <span className="mt-2 block font-semibold">{report.title}</span>
              <span className="mt-1 block text-sm leading-6 text-ink-soft">{report.category}, {report.location}<br/>{report.createdAt}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-2xl bg-desk p-4 text-sm leading-6">Halaman ini belum dilindungi login dan RBAC. Jangan dipakai untuk data operasional.</p>
    </AppShell>
  );
}
