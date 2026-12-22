"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, CircleHelp, Phone, Settings } from "lucide-react";
import { EmptyReports, ReportCard, ReportSkeleton, cardClass } from "@/components/report-card";
import { Sheet } from "@/components/sheet";
import { mockUser } from "@/lib/mock-data";
import { clearCreated, setShowSamples, useReports, useShowSamples } from "@/lib/report-store";
import { isFinished } from "@/lib/utils";

const actionClass = "flex min-h-14 flex-1 items-center justify-center gap-2 rounded-card bg-white font-bold text-primary shadow-soft";

export function Profile() {
  const [sheet, setSheet] = useState<"settings" | "help" | null>(null);
  const reports = useReports();
  const showSamples = useShowSamples();
  const hasCreated = reports?.some((report) => report.id.startsWith("demo-"));
  return (
    <>
      <div className="flex items-center gap-4">
        <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-accent text-2xl font-extrabold text-primary">{mockUser.name[0]}</span>
        <div><p className="text-xl font-extrabold">{mockUser.name}</p><p className="text-sm text-muted">{mockUser.email}</p></div>
      </div>
      <p className="mt-5 flex gap-8 rounded-card bg-primary px-5 py-4 text-white">
        <span><span className="text-2xl font-extrabold">{reports?.length ?? "–"}</span> Laporan</span>
        <span><span className="text-2xl font-extrabold text-accent">{reports?.filter((report) => isFinished(report.status)).length ?? "–"}</span> Selesai</span>
      </p>
      <h2 className="mt-8 mb-3 text-lg font-extrabold text-primary">Riwayat laporan</h2>
      {!reports ? <ReportSkeleton/> : reports.length === 0
        ? <EmptyReports>Belum ada laporan.</EmptyReports>
        : <ul className="space-y-3">{reports.map((report) => <li key={report.id}><ReportCard report={report}/></li>)}</ul>}
      <div className="mt-6 flex gap-3">
        <button type="button" onClick={() => setSheet("settings")} className={actionClass}><Settings size={19}/>Pengaturan</button>
        <button type="button" onClick={() => setSheet("help")} className={actionClass}><CircleHelp size={19}/>Bantuan</button>
      </div>
      <Link href="/officer" className="mt-3 flex min-h-12 items-center justify-between px-1 text-sm font-semibold text-muted">Lihat halaman petugas (demo) <ChevronRight size={18}/></Link>

      <Sheet open={sheet === "settings"} onClose={() => setSheet(null)} title="Pengaturan">
        <label className="flex min-h-14 items-center justify-between gap-4 font-semibold">Tampilkan laporan contoh
          <input type="checkbox" checked={showSamples} onChange={(event) => setShowSamples(event.target.checked)} className="size-6 accent-secondary"/>
        </label>
        <button type="button" disabled={!hasCreated} onClick={() => { if (confirm("Hapus semua laporan yang kamu buat di perangkat ini?")) clearCreated(); }} className="mt-2 min-h-13 w-full rounded-full bg-red-100 font-bold text-red-800 disabled:bg-slate-100 disabled:text-muted">Hapus laporan buatanku</button>
      </Sheet>
      <Sheet open={sheet === "help"} onClose={() => setSheet(null)} title="Bantuan">
        <ol className={`list-decimal space-y-2 pl-9! leading-7 ${cardClass}`}>
          <li>Tap Lapor, lalu pilih jenis laporan.</li>
          <li>Ceritakan kejadiannya. Tambahkan foto dan lokasi kalau ada.</li>
          <li>Pantau perkembangannya di Status.</li>
        </ol>
        <p className="mt-5 leading-7">Aplikasi ini bukan panggilan darurat. Kalau bahaya sedang terjadi, langsung telepon 110.</p>
        <a href="tel:110" className="mt-3 flex min-h-14 items-center justify-center gap-2 rounded-full bg-red-700 font-bold text-white"><Phone size={18}/>Telepon 110</a>
      </Sheet>
    </>
  );
}
