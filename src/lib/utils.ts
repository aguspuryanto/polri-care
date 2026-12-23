import type { ReportStatus } from "@/types/report";

export const ONBOARDED_COOKIE = "polri-care-mulai";

export const statusLabels: Record<ReportStatus, string> = {
  submitted: "Terkirim",
  received: "Diterima",
  verification: "Diverifikasi",
  assigned: "Dalam Penanganan",
  in_progress: "Tindak Lanjut",
  need_more_info: "Butuh info",
  resolved: "Selesai",
  closed: "Ditutup",
  rejected: "Ditolak",
  reopened: "Dibuka kembali",
};

/** Empat tahap yang dilihat pelapor. Status internal yang lebih rinci dipetakan ke sini. */
export const publicStages = ["Laporan Diterima", "Dalam Penanganan", "Tindak Lanjut", "Selesai"] as const;

const stageByStatus: Record<ReportStatus, number> = {
  submitted: 0,
  received: 0,
  verification: 1,
  need_more_info: 1,
  rejected: 1,
  assigned: 1,
  in_progress: 2,
  reopened: 2,
  resolved: 3,
  closed: 3,
};

export const publicStage = (status: ReportStatus) => stageByStatus[status];
export const isFinished = (status: ReportStatus) => status === "resolved" || status === "closed";
export const isActive = (status: ReportStatus) => !isFinished(status) && status !== "rejected";

export function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
}

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}
