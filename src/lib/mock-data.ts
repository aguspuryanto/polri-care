import type { Report } from "@/types/report";

export const mockReports: Report[] = [
  {
    id: "rpt-001",
    ticketNumber: "PC-2026-0001",
    title: "Lampu penerangan jalan tidak berfungsi",
    category: "Fasilitas Umum",
    status: "in_progress",
    location: "Surabaya, Jawa Timur",
    createdAt: "22 Des 2026, 08.30",
    description: "Lampu penerangan di ruas jalan lingkungan dilaporkan tidak menyala.",
  },
  {
    id: "rpt-002",
    ticketNumber: "PC-2026-0002",
    title: "Laporan kehilangan dompet",
    category: "Kehilangan Barang",
    status: "verification",
    location: "Surabaya, Jawa Timur",
    createdAt: "21 Des 2026, 16.10",
    description: "Dompet dilaporkan hilang. Pelapor diminta melengkapi informasi pendukung.",
  },
  {
    id: "rpt-003",
    ticketNumber: "PC-2026-0003",
    title: "Gangguan ketertiban lingkungan",
    category: "Ketertiban Masyarakat",
    status: "received",
    location: "Surabaya, Jawa Timur",
    createdAt: "21 Des 2026, 13.45",
    description: "Laporan diterima dan menunggu pemeriksaan petugas.",
  },
];
