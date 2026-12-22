export type ReportStatus =
  | "submitted"
  | "received"
  | "verification"
  | "assigned"
  | "in_progress"
  | "need_more_info"
  | "resolved"
  | "closed"
  | "rejected"
  | "reopened";

export type ReportCategory =
  | "Gangguan Keamanan"
  | "Kriminalitas"
  | "Kehilangan Barang"
  | "Fasilitas Umum"
  | "Ketertiban Masyarakat"
  | "Lainnya";

export type Report = {
  id: string;
  ticketNumber: string;
  title: string;
  category: ReportCategory;
  status: ReportStatus;
  location: string;
  createdAt: string;
  description: string;
};
