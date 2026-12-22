import type { ReportStatus } from "@/types/report";

export const statusLabels: Record<ReportStatus, string> = {
  submitted: "Terkirim",
  received: "Diterima",
  verification: "Verifikasi",
  assigned: "Ditugaskan",
  in_progress: "Dalam tindak lanjut",
  need_more_info: "Butuh informasi",
  resolved: "Ditindaklanjuti",
  closed: "Ditutup",
  rejected: "Ditolak",
  reopened: "Dibuka kembali",
};

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export const statusFlow = [
  "submitted",
  "received",
  "verification",
  "assigned",
  "in_progress",
  "resolved",
  "closed",
] as const satisfies readonly ReportStatus[];

/** Posisi laporan pada statusFlow. Status alternatif dipetakan ke tahap tempat status itu terjadi. */
export function statusStep(status: ReportStatus): number {
  if (status === "need_more_info" || status === "rejected") return statusFlow.indexOf("verification");
  if (status === "reopened") return statusFlow.indexOf("in_progress");
  return statusFlow.indexOf(status);
}

/** Kalimat status untuk pelapor. Label resmi untuk petugas tetap di statusLabels. */
export const statusHeadlines: Record<ReportStatus, string> = {
  submitted: "Laporanmu sudah terkirim",
  received: "Laporanmu sudah diterima",
  verification: "Lagi dicek petugas",
  assigned: "Sudah ada petugasnya",
  in_progress: "Lagi ditangani petugas",
  need_more_info: "Petugas butuh info tambahan",
  resolved: "Sudah ditindaklanjuti",
  closed: "Laporan selesai",
  rejected: "Laporan tidak dapat diproses",
  reopened: "Laporan dibuka kembali",
};
