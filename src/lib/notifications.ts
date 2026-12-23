"use client";

import { useReadIds, useReports } from "@/lib/report-store";
import { statusLabels } from "@/lib/utils";

export type Notification = { id: string; kind: "report" | "info" | "schedule"; title: string; body: string; at: string; href: string; unread: boolean };

const announcements: Omit<Notification, "unread">[] = [
  { id: "info-penipuan", kind: "info", title: "Informasi Kamtibmas", body: "Waspada penipuan online melalui pesan WhatsApp!", at: "22 Des 2026, 18.20", href: "/informasi#penipuan" },
  { id: "info-jumat-curhat", kind: "schedule", title: "Jadwal Jumat Curhat", body: "Jumat, 25 Des 2026 pukul 09.00 di Polsek Wonokromo", at: "22 Des 2026, 10.15", href: "/informasi#jumat-curhat" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** Ubah "22 Des 2026, 21.15" menjadi kunci yang bisa diurutkan. */
function sortKey(at: string) {
  const [, day, month, year, time] = at.match(/^(\d+) (\S+) (\d+),? (.+)$/) ?? [];
  return `${year}${String(months.indexOf(month) + 1).padStart(2, "0")}${day?.padStart(2, "0")}${time}`;
}

/** null berarti data belum dimuat. */
export function useNotifications(): Notification[] | null {
  const reports = useReports();
  const readIds = useReadIds();
  if (!reports) return null;
  const updates = reports.flatMap((report) => {
    const latest = report.followUps.find((entry) => entry.actor !== "Kamu");
    if (!latest) return [];
    return { id: `${report.id}@${latest.at}`, kind: "report" as const, title: "Status Laporan Diperbarui", body: `Laporan #${report.ticketNumber} sekarang ${statusLabels[report.status]}`, at: latest.at, href: `/reports/${report.id}` };
  });
  return [...updates, ...announcements]
    .sort((a, b) => sortKey(b.at).localeCompare(sortKey(a.at)))
    .map((item) => ({ ...item, unread: !readIds.includes(item.id) }));
}

export function useUnreadCount() {
  return useNotifications()?.filter((item) => item.unread).length ?? 0;
}
