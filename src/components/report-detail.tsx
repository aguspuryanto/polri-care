"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, CheckCheck, ClipboardCheck, EllipsisVertical, Hourglass, MessageCircleQuestion, MessageSquarePlus, Phone, Route, X } from "lucide-react";
import { TopBar, iconButtonClass } from "@/components/app-shell";
import { CopyButton } from "@/components/copy-button";
import { EmptyReports, ReportSkeleton, cardClass } from "@/components/report-card";
import { primaryClass } from "@/components/report-form";
import { Sheet } from "@/components/sheet";
import { addInfo, useOnline, useReports } from "@/lib/report-store";
import { cn, isFinished, publicStage, publicStages } from "@/lib/utils";
import type { Report } from "@/types/report";

const stageSummary = [
  { icon: ClipboardCheck, text: "Laporan Anda sudah tercatat dan menunggu petugas." },
  { icon: Hourglass, text: "Laporan Anda sedang diproses oleh petugas." },
  { icon: Route, text: "Petugas sedang menindaklanjuti laporan Anda." },
  { icon: CheckCheck, text: "Penanganan laporan Anda sudah selesai." },
];

function summarize(report: Report) {
  const stage = publicStage(report.status);
  if (report.status === "rejected") return { icon: X, title: "Laporan Ditolak", text: report.followUps[0].note, tone: "bg-red-700" };
  if (report.status === "need_more_info" && report.followUps[0].actor !== "Kamu") return { icon: MessageCircleQuestion, title: "Petugas Butuh Info", text: report.followUps[0].note, tone: "bg-orange-700" };
  return { ...stageSummary[stage], title: publicStages[stage], tone: isFinished(report.status) ? "bg-emerald-700" : "bg-secondary" };
}

export function ReportDetail({ id, back }: { id: string; back: string }) {
  const reports = useReports();
  const online = useOnline();
  const [sheet, setSheet] = useState<"menu" | "info" | null>(null);
  const [note, setNote] = useState("");
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const report = reports?.find((item) => item.id === id);
  if (!report) return (
    <>
      <TopBar title="Detail Laporan" back={back}/>
      <main className="flex-1 px-5 pt-2 pb-6">
        {reports ? <EmptyReports>Laporan ini tidak ada di perangkatmu. <Link href="/status" className="font-bold text-secondary underline">Lihat semua laporan</Link></EmptyReports> : <ReportSkeleton/>}
      </main>
    </>
  );

  const current = publicStage(report.status);
  const rejected = report.status === "rejected";
  const canAdd = !isFinished(report.status) && !rejected;
  const { icon: SummaryIcon, title, text, tone } = summarize(report);

  return (
    <>
      <TopBar title="Detail Laporan" back={back} action={<button type="button" aria-label="Menu laporan" onClick={() => setSheet("menu")} className={iconButtonClass}><EllipsisVertical size={23}/></button>}/>
      <main className="flex-1 px-5 pt-1 pb-6">
        <p className="mx-auto w-fit rounded-full bg-emerald-100 px-5 py-1.5 font-medium text-emerald-800">#{report.ticketNumber}</p>
        <section className="mt-10 rounded-2xl bg-tint px-6 pb-5 text-center">
          <span aria-hidden className={cn("mx-auto flex size-16 -translate-y-1/3 items-center justify-center rounded-full border-4 border-white text-white", tone)}><SummaryIcon size={30}/></span>
          <h2 className="-mt-2 text-xl font-bold">{title}</h2>
          <p className="mx-auto mt-1.5 max-w-xs leading-6 break-words">{text}</p>
        </section>

        <ol className="mt-6 px-3">
          {publicStages.map((name, index) => {
            const reached = index <= current;
            const active = index === current;
            const failed = rejected && active;
            return (
              <li key={name} aria-current={active ? "step" : undefined} className="relative flex gap-5 pb-5 last:pb-0">
                {index < publicStages.length - 1 && <span aria-hidden className={cn("absolute top-7 bottom-0 left-[13px] w-0.5", index < current ? "bg-emerald-600" : "bg-line")}/>}
                <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full text-white", failed ? "bg-red-700" : !reached ? "bg-[#c3cee4]" : active && !isFinished(report.status) ? "bg-secondary" : "bg-emerald-600")}>
                  {failed ? <X size={16} strokeWidth={3}/> : reached ? <Check size={16} strokeWidth={3}/> : <span className="size-2 rounded-full bg-white"/>}
                </span>
                <div className="pt-0.5">
                  <p className={cn(!reached ? "text-muted" : "font-bold", active && !failed && !isFinished(report.status) && "text-secondary")}>{failed ? "Ditolak" : name}{!reached && <span className="sr-only"> (belum)</span>}</p>
                  {reached && report.stageTimes[index] && <p className="mt-0.5 text-sm text-muted">{report.stageTimes[index]}</p>}
                </div>
              </li>
            );
          })}
        </ol>

        {report.officer && (
          <section className="mt-6 flex items-center gap-4 rounded-card border border-line bg-tint p-4">
            <Image src="/images/petugas.webp" alt="" width={144} height={144} className="size-16 rounded-full"/>
            <div><h3 className="text-sm font-medium">Petugas Penanggung Jawab</h3><p className="font-bold">{report.officer.name}</p><p className="text-sm text-muted">{report.officer.unit}</p></div>
          </section>
        )}

        <h3 className="mt-8 mb-3 text-lg font-bold">Isi Laporan</h3>
        <div className={cardClass}>
          <p className="leading-7 break-words whitespace-pre-line">{report.description}</p>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
            <dt className="text-muted">Kategori</dt><dd className="font-medium">{report.category}</dd>
            <dt className="text-muted">Lokasi</dt><dd className="min-w-0 font-medium break-words">{report.location}</dd>
            {report.ongoing !== undefined && <><dt className="text-muted">Kejadian</dt><dd className="font-medium">{report.ongoing ? "Masih berlangsung" : "Sudah berlalu"}</dd></>}
            {!!report.attachmentCount && <><dt className="text-muted">Lampiran</dt><dd className="font-medium">{report.attachmentCount} file</dd></>}
          </dl>
        </div>

        <h3 className="mt-8 mb-3 text-lg font-bold">Riwayat Tindak Lanjut</h3>
        <ul className={`divide-y divide-line py-1! ${cardClass}`}>
          {report.followUps.map((entry, index) => (
            <li key={index} className="py-3">
              <p className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="font-bold">{entry.actor}</span><span className="text-xs text-muted">{entry.at}</span></p>
              <p className="mt-1 leading-6 break-words whitespace-pre-line">{entry.note}</p>
            </li>
          ))}
        </ul>
        {canAdd && <button type="button" onClick={() => setSheet("info")} className={cn(primaryClass, "mt-6")}><MessageSquarePlus size={20}/>Tambah Info</button>}
      </main>

      <Sheet open={sheet === "menu"} onClose={() => setSheet(null)} title="Menu Laporan">
        <div className="divide-y divide-line">
          <div className="flex min-h-14 items-center justify-between"><span>Salin nomor #{report.ticketNumber}</span><CopyButton text={report.ticketNumber} label="Salin nomor laporan"/></div>
          {canAdd && <button type="button" onClick={() => setSheet("info")} className="flex min-h-14 w-full items-center justify-between pr-3 text-left">Tambah info untuk petugas<MessageSquarePlus size={20} className="text-secondary"/></button>}
          <a href="tel:110" className="flex min-h-14 items-center justify-between pr-3 font-medium text-red-700">Darurat, telepon 110<Phone size={20}/></a>
        </div>
      </Sheet>
      <Sheet open={sheet === "info"} onClose={() => setSheet(null)} title="Tambah Info">
        <form onSubmit={(event) => { event.preventDefault(); if (!note.trim()) return; addInfo(report.id, note.trim()); setNote(""); setSheet(null); setToast(true); }}>
          <label className="block font-bold">Info tambahan untuk petugas
            <textarea required rows={4} maxLength={1000} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Contoh: Dekat gang 3, sebelah warung" className="mt-2 block w-full rounded-card border border-slate-300 px-4 py-3 text-base font-normal placeholder:text-muted focus:border-secondary focus:outline-2 focus:outline-secondary"/>
          </label>
          <button type="submit" disabled={!online} className={cn(primaryClass, "mt-4")}>Simpan Info (demo)</button>
        </form>
      </Sheet>
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-8 z-30 flex justify-center px-5">
        {toast && <p className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-white">Info ditambahkan ke laporan</p>}
      </div>
    </>
  );
}
