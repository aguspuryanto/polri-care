# POLRI CARE

Starter project untuk prototype layanan aspirasi dan pengaduan masyarakat. **Ini bukan aplikasi resmi Polri** dan belum terhubung ke sistem operasional kepolisian.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase (Auth, PostgreSQL, Storage) — integrasi disiapkan, belum diaktifkan
- Lucide React

## Menjalankan project
1. Install Node.js versi LTS yang kompatibel dengan Next.js.
2. Salin `.env.example` menjadi `.env.local`.
3. Install dependency: `npm install`
4. Jalankan: `npm run dev`
5. Buka `http://localhost:3000`

Tanpa kredensial Supabase, halaman dashboard memakai data contoh lokal.

## Struktur
```text
src/
  app/
    page.tsx                  # Dashboard warga
    reports/new/page.tsx      # Form buat laporan
    reports/[id]/page.tsx     # Detail dan tracking
    officer/page.tsx          # Antrean petugas
    globals.css
    layout.tsx
  components/
    app-shell.tsx             # Bingkai mobile, header, tombol 110
    bottom-nav.tsx
    report-form.tsx           # Form laporan bertahap
    section-heading.tsx
    status-badge.tsx
    status-track.tsx          # Progres bermotif garis polisi
  lib/
    categories.ts
    mock-data.ts
    utils.ts
    supabase/
      client.ts
      server.ts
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
