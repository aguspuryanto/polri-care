"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, MessageSquarePlus, X } from "lucide-react";
import { EmptyReports, ReportSkeleton, cardClass } from "@/components/report-card";
import { Sheet } from "@/components/sheet";
import { StatusBadge } from "@/components/status-badge";
import { addInfo, useOnline, useReports } from "@/lib/report-store";
import { cn, isFinished, publicStage, publicStages } from "@/lib/utils";

export function ReportDetail({ id }: { id: string }) {
  const reports = useReports();
  const online = useOnline();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  if (!reports) return <ReportSkeleton/>;
  const report = reports.find((item) => item.id === id);
  if (!report) return <EmptyReports>Laporan ini tidak ada di perangkatmu. <Link href="/status" className="font-bold text-secondary underline">Lihat semua laporan</Link></EmptyReports>;

  const current = publicStage(report.status);
  const rejected = report.status === "rejected";
  const canAdd = !isFinished(report.status) && !rejected;
  const waitingForInfo = report.status === "need_more_info" && report.followUps[0].actor !== "Kamu";

  return (
    <>
      <div className="flex items-center justify-between gap-3"><p className="text-sm text-muted">#{report.ticketNumber}</p><StatusBadge status={report.status}/></div>
      <h2 className="mt-2 text-2xl leading-tight font-extrabold text-primary">{report.title}</h2>

      {waitingForInfo && (
        <div className="mt-4 rounded-card bg-orange-100 p-4 text-orange-950">
          <p className="font-extrabold">Petugas butuh info darimu</p>
          <p className="mt-1 leading-6">{report.followUps[0].note}</p>
        </div>
      )}

      <ol className={`mt-5 ${cardClass}`}>
        {publicStages.map((name, index) => {
          const reached = index <= current;
          const failed = rejected && index === current;
          return (
            <li key={name} aria-current={index === current ? "step" : undefined} className="relative flex gap-4 pb-6 last:pb-0">
              {index < publicStages.length - 1 && <span aria-hidden className={cn("absolute top-7 bottom-0 left-[13px] w-0.5", index < current ? "bg-secondary" : "bg-line")}/>}
              <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full", failed ? "bg-red-700 text-white" : reached ? "bg-secondary text-white" : "border-2 border-slate-300", index === current && !failed && "ring-4 ring-blue-100")}>
                {failed ? <X size={16} strokeWidth={3}/> : reached && <Check size={16} strokeWidth={3}/>}
              </span>
              <div className="pt-0.5">
                <p className={cn(reached ? "font-bold" : "text-muted")}>{failed ? "Ditolak" : name}<span className="sr-only">{reached ? "" : " (belum)"}</span></p>
                {reached && report.stageTimes[index] && <p className="mt-0.5 text-sm text-muted">{report.stageTimes[index]}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <h3 className="mt-8 mb-3 text-lg font-extrabold text-primary">Riwayat tindak lanjut</h3>
      <ul className="space-y-2.5">
        {report.followUps.map((entry, index) => (
          <li key={index} className={cardClass}>
            <p className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="font-bold">{entry.actor}</span><span className="text-xs text-muted">{entry.at}</span></p>
            <p className="mt-1 leading-6 break-words whitespace-pre-line">{entry.note}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-8 mb-3 text-lg font-extrabold text-primary">Isi laporan</h3>
      <div className={cardClass}>
        <p className="leading-7 break-words whitespace-pre-line">{report.description}</p>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
          <dt className="text-muted">Jenis</dt><dd className="font-semibold">{report.category}</dd>
          <dt className="text-muted">Lokasi</dt><dd className="font-semibold break-words">{report.location}</dd>
          {report.ongoing !== undefined && <><dt className="text-muted">Kejadian</dt><dd className="font-semibold">{report.ongoing ? "Masih berlangsung" : "Sudah berlalu"}</dd></>}
          {!!report.attachmentCount && <><dt className="text-muted">Lampiran</dt><dd className="font-semibold">{report.attachmentCount} file</dd></>}
        </dl>
      </div>

      {canAdd && (
        <div className="sticky bottom-0 -mx-5 mt-4 bg-canvas px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => setOpen(true)} className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-secondary font-bold text-white"><MessageSquarePlus size={20}/>Tambah info</button>
        </div>
      )}
      <Sheet open={open} onClose={() => setOpen(false)} title="Tambah info">
        <form onSubmit={(event) => { event.preventDefault(); if (!note.trim()) return; addInfo(report.id, note.trim()); setNote(""); setOpen(false); setToast(true); }}>
          <label className="block font-semibold">Info tambahan untuk petugas
            <textarea required rows={4} maxLength={1000} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Contoh: Dekat gang 3, sebelah warung" className="mt-2 block w-full rounded-2xl border-2 border-line px-4 py-3 text-base font-medium focus:border-secondary focus:outline-none"/>
          </label>
          <button type="submit" disabled={!online} className="mt-4 min-h-14 w-full rounded-full bg-secondary font-bold text-white disabled:bg-slate-200 disabled:text-muted">Simpan info (demo)</button>
        </form>
      </Sheet>
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-30 flex justify-center px-5">
        {toast && <p className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Info ditambahkan ke laporan</p>}
      </div>
    </>
  );
}
