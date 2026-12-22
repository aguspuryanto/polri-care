import type { Report } from "@/types/report";

export const mockUser = { name: "Raka Pratama", firstName: "Raka", email: "raka@email.com" };

export const mockReports: Report[] = [
  {
    id: "rpt-001",
    ticketNumber: "PC-2026-0001",
    title: "Kehilangan HP di parkir",
    category: "Kehilangan Barang",
    status: "in_progress",
    location: "Surabaya, Jawa Timur",
    createdAt: "22 Des 2026, 08.30",
    description: "HP hilang di area parkir sekitar jam 8 pagi. Casing hitam.",
    stageTimes: ["22 Des 2026, 08.30", "22 Des 2026, 09.15", "22 Des 2026, 10.05"],
    followUps: [
      { at: "22 Des 2026, 10.05", actor: "Petugas Budi", note: "Sedang cek CCTV area parkir." },
      { at: "22 Des 2026, 09.15", actor: "Petugas Budi", note: "Laporan valid, lanjut cek CCTV." },
      { at: "22 Des 2026, 08.30", actor: "Sistem", note: "Laporan diterima." },
    ],
  },
  {
    id: "rpt-002",
    ticketNumber: "PC-2026-0002",
    title: "Lampu jalan mati",
    category: "Fasilitas Umum",
    status: "need_more_info",
    location: "Surabaya, Jawa Timur",
    createdAt: "21 Des 2026, 16.10",
    description: "Lampu penerangan di ruas jalan lingkungan tidak menyala.",
    stageTimes: ["21 Des 2026, 16.10", "21 Des 2026, 17.00"],
    followUps: [
      { at: "21 Des 2026, 17.00", actor: "Petugas Sari", note: "Boleh tambahkan patokan lokasinya? Misalnya nama gang atau nomor tiang." },
      { at: "21 Des 2026, 16.10", actor: "Sistem", note: "Laporan diterima." },
    ],
  },
  {
    id: "rpt-003",
    ticketNumber: "PC-2026-0003",
    title: "Keributan di lingkungan",
    category: "Gangguan Keamanan",
    status: "resolved",
    location: "Surabaya, Jawa Timur",
    createdAt: "18 Des 2026, 21.45",
    description: "Terjadi keributan di dekat pos ronda pada malam hari.",
    stageTimes: ["18 Des 2026, 21.45", "18 Des 2026, 21.55", "18 Des 2026, 22.10", "19 Des 2026, 09.00"],
    followUps: [
      { at: "19 Des 2026, 09.00", actor: "Petugas Dimas", note: "Situasi sudah kondusif. Penanganan selesai." },
      { at: "18 Des 2026, 22.10", actor: "Petugas Dimas", note: "Petugas menuju lokasi." },
      { at: "18 Des 2026, 21.45", actor: "Sistem", note: "Laporan diterima." },
    ],
  },
];
