# POLRI CARE

Starter project untuk prototype layanan aspirasi dan pengaduan masyarakat. **Ini bukan aplikasi resmi Polri** dan belum terhubung ke sistem operasional kepolisian.

## Tampilan
<img src="screenshots/homepage.png" alt="Beranda POLRI CARE dengan menu layanan, berita, dan navigasi bawah" width="320">

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase (Auth, PostgreSQL, Storage) — integrasi disiapkan, belum diaktifkan
- Lucide React
- Leaflet + OpenStreetMap (peta lokasi)

## Menjalankan project
1. Install Node.js versi LTS yang kompatibel dengan Next.js.
2. Salin `.env.example` menjadi `.env.local`.
3. Install dependency: `npm install`
4. Jalankan: `npm run dev`
5. Buka `http://localhost:3000`

Aplikasi memakai data contoh. Laporan yang dibuat hanya tersimpan di localStorage perangkat dan tidak dikirim ke mana pun.

## Struktur
```text
src/
  app/
    mulai/page.tsx            # Layar pembuka (tampil sampai "Mulai Sekarang" ditekan)
    page.tsx                  # Beranda dan menu layanan
    notifikasi/page.tsx       # Notifikasi dan penanda belum dibaca
    informasi/page.tsx        # Berita dan informasi kamtibmas (contoh)
    kontak/page.tsx           # Kontak polisi dan 110
    status/page.tsx           # Daftar dan filter status laporan
    profil/page.tsx           # Profil, pengaturan, bantuan, tentang
    reports/new/page.tsx      # Kategori, detail, konfirmasi, dan layar sukses
    reports/[id]/page.tsx     # Tracking dan riwayat tindak lanjut
    officer/page.tsx          # Antrean petugas (demo)
  components/                 # Shell mobile, bottom nav, sheet, form, peta, media
  lib/
    report-store.ts           # Penyimpanan demo di localStorage
    media.ts                  # Kompres foto dan cek durasi video
    categories.ts
    mock-data.ts
    utils.ts
    supabase/
  types/
    report.ts
supabase/
  schema.sql
```

## Status laporan
`submitted` → `received` → `verification` → `assigned` → `in_progress` → `resolved` → `closed`

Status alternatif: `need_more_info`, `rejected`, `reopened`.

## Langkah sebelum pilot
- Konfirmasi pemilik proses, SOP, wilayah uji coba, dan persetujuan instansi.
- Integrasikan autentikasi dan verifikasi identitas sesuai kebijakan.
- Terapkan Row Level Security (RLS), audit log, retensi dan penghapusan data.
- Gunakan private storage + signed URL untuk bukti laporan.
- Batasi akses laporan berdasarkan wilayah dan penugasan.
- Uji keamanan, privasi, backup, pemulihan, dan UAT.
- Sediakan jalur darurat yang jelas ke layanan 110; jangan menganggap laporan web sebagai panggilan darurat.

## Catatan keamanan
Schema SQL adalah baseline pengembangan, bukan konfigurasi produksi yang telah diaudit. Jangan memasukkan data pribadi atau laporan nyata sebelum kontrol keamanan, SOP, dan otorisasi resmi siap.
