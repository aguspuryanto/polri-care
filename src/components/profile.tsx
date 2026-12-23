"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BadgeCheck, ChevronRight, CircleHelp, FileText, Info, LogOut, Phone, Settings, UsersRound, type LucideIcon } from "lucide-react";
import { leave } from "@/app/actions";
import { TopBar, iconButtonClass } from "@/components/app-shell";
import { Sheet } from "@/components/sheet";
import { mockUser } from "@/lib/mock-data";
import { clearCreated, setShowSamples, useReports, useShowSamples } from "@/lib/report-store";

const rowClass = "flex min-h-14 w-full items-center gap-4 px-2 text-left";

function RowContent({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return <><Icon size={22} className="shrink-0 text-primary"/><span className="flex-1">{label}</span><ChevronRight size={20} className="text-primary"/></>;
}

export function Profile() {
  const [sheet, setSheet] = useState<"settings" | "help" | "about" | null>(null);
  const showSamples = useShowSamples();
  const hasCreated = useReports()?.some((report) => report.id.startsWith("demo-"));
  return (
    <>
      <TopBar title="Profil Saya" back="/" action={<button type="button" aria-label="Pengaturan" onClick={() => setSheet("settings")} className={iconButtonClass}><Settings size={23}/></button>}/>
      <main className="flex-1 px-5 pt-2 pb-6">
        <div className="flex flex-col items-center">
          <Image src="/images/avatar.webp" alt="" width={246} height={246} loading="eager" className="size-28 rounded-full"/>
          <p className="mt-3 text-xl font-bold">{mockUser.name}</p>
          <p className="text-muted">{mockUser.email}</p>
          <p className="mt-2 flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800"><BadgeCheck size={16}/>Terverifikasi</p>
        </div>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          <li><Link href="/status" className={rowClass}><RowContent icon={FileText} label="Riwayat Laporan"/></Link></li>
          <li><button type="button" onClick={() => setSheet("settings")} className={rowClass}><RowContent icon={Settings} label="Pengaturan Akun"/></button></li>
          <li><button type="button" onClick={() => setSheet("help")} className={rowClass}><RowContent icon={CircleHelp} label="Bantuan & Panduan"/></button></li>
          <li><button type="button" onClick={() => setSheet("about")} className={rowClass}><RowContent icon={Info} label="Tentang Aplikasi"/></button></li>
          <li><Link href="/officer" className={rowClass}><RowContent icon={UsersRound} label="Halaman Petugas (demo)"/></Link></li>
        </ul>
        <form action={leave}><button type="submit" className="mt-5 flex min-h-13 w-full items-center justify-center gap-2.5 rounded-card border border-secondary font-medium"><LogOut size={20} className="text-danger"/>Keluar</button></form>
      </main>

      <Sheet open={sheet === "settings"} onClose={() => setSheet(null)} title="Pengaturan Akun">
        <label className="flex min-h-14 items-center justify-between gap-4 font-medium">Tampilkan laporan contoh
          <input type="checkbox" checked={showSamples} onChange={(event) => setShowSamples(event.target.checked)} className="size-6 accent-secondary"/>
        </label>
        <button type="button" disabled={!hasCreated} onClick={() => { if (confirm("Hapus semua laporan yang kamu buat di perangkat ini?")) clearCreated(); }} className="mt-2 min-h-13 w-full rounded-card bg-red-100 font-bold text-red-800 disabled:bg-slate-100 disabled:text-muted">Hapus laporan buatanku</button>
      </Sheet>
      <Sheet open={sheet === "help"} onClose={() => setSheet(null)} title="Bantuan & Panduan">
        <ol className="list-decimal space-y-2 pl-5 leading-7">
          <li>Tap Lapor Kejadian di Beranda, lalu pilih kategori.</li>
          <li>Ceritakan kejadiannya dan isi lokasi. Tambahkan foto kalau ada.</li>
          <li>Cek ulang, kirim, lalu pantau perkembangannya di Laporan.</li>
        </ol>
        <p className="mt-5 leading-7">Aplikasi ini bukan panggilan darurat. Kalau bahaya sedang terjadi, langsung telepon 110.</p>
        <a href="tel:110" className="mt-3 flex min-h-14 items-center justify-center gap-2 rounded-full bg-red-700 font-bold text-white"><Phone size={18}/>Telepon 110</a>
      </Sheet>
      <Sheet open={sheet === "about"} onClose={() => setSheet(null)} title="Tentang Aplikasi">
        <Image src="/images/logo.webp" alt="" width={447} height={482} className="mx-auto w-20"/>
        <p className="mt-4 leading-7">POLRI CARE adalah prototype layanan aspirasi dan pengaduan masyarakat. Aplikasi ini bukan aplikasi resmi Polri. Laporan hanya tersimpan di perangkatmu dan tidak sampai ke petugas.</p>
      </Sheet>
    </>
  );
}
