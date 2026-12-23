import type { Report } from "@/types/report";

export const mockUser = { name: "Andi Pratama", firstName: "Andi", email: "andi@email.com" };

export const mockReports: Report[] = [
  {
    id: "rpt-001",
    ticketNumber: "LC20261222001",
    title: "Keributan di depan minimarket",
    category: "Gangguan Keamanan",
    status: "assigned",
    location: "Wonokromo, Surabaya",
    createdAt: "22 Des 2026, 21.15",
    description: "Terjadi keributan di depan minimarket sekitar pukul 21.00.",
    stageTimes: ["22 Des 2026, 21.15", "22 Des 2026, 21.30"],
    officer: { name: "Bripka Budi Santoso", unit: "Polsek Wonokromo" },
    followUps: [
      { at: "22 Des 2026, 21.30", actor: "Bripka Budi Santoso", note: "Laporan sedang kami tangani. Petugas menuju lokasi." },
      { at: "22 Des 2026, 21.15", actor: "Sistem", note: "Laporan diterima." },
    ],
  },
  {
    id: "rpt-002",
    ticketNumber: "LC20261221001",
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
    ticketNumber: "LC20261218001",
    title: "Kehilangan HP di parkiran",
    category: "Kehilangan Barang",
    status: "resolved",
    location: "Surabaya, Jawa Timur",
    createdAt: "18 Des 2026, 08.30",
    description: "HP hilang di area parkir sekitar jam 8 pagi. Casing hitam.",
    stageTimes: ["18 Des 2026, 08.30", "18 Des 2026, 09.15", "18 Des 2026, 10.05", "19 Des 2026, 09.00"],
    followUps: [
      { at: "19 Des 2026, 09.00", actor: "Petugas Dimas", note: "HP sudah ditemukan dan bisa diambil. Penanganan selesai." },
      { at: "18 Des 2026, 10.05", actor: "Petugas Dimas", note: "Sedang cek CCTV area parkir." },
      { at: "18 Des 2026, 08.30", actor: "Sistem", note: "Laporan diterima." },
    ],
  },
];
