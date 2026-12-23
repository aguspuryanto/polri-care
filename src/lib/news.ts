export type News = { id: string; title: string; date: string; body: string; image?: string };

/** Konten contoh, bukan berita resmi. */
export const news: News[] = [
  { id: "patroli", title: "Polri Gelar Patroli untuk Tingkatkan Keamanan Lingkungan", date: "22 Des 2026", image: "/images/berita-patroli.webp", body: "Patroli malam digelar di sejumlah titik permukiman. Warga diajak ikut menjaga lingkungan dan melapor kalau melihat hal mencurigakan." },
  { id: "penipuan", title: "Waspada Penipuan Online melalui Pesan WhatsApp", date: "22 Des 2026", body: "Jangan buka tautan atau file dari nomor tak dikenal, dan jangan bagikan kode OTP kepada siapa pun, termasuk yang mengaku petugas." },
  { id: "jumat-curhat", title: "Jadwal Jumat Curhat di Polsek Wonokromo", date: "22 Des 2026", body: "Sampaikan keluhan dan masukan langsung kepada petugas. Jumat, 25 Des 2026 pukul 09.00 di Polsek Wonokromo." },
];
