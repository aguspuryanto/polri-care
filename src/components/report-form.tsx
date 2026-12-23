"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LocateFixed, MapPin, Phone, X } from "lucide-react";
import { TopBar, TopStrip } from "@/components/app-shell";
import { CategoryIcon, CategoryPicker } from "@/components/category-picker";
import { CopyButton } from "@/components/copy-button";
import { MediaPicker, type Media } from "@/components/media-picker";
import { MapPlaceholder, PinMap, type Point } from "@/components/pin-map";
import { cardClass } from "@/components/report-card";
import { Sheet } from "@/components/sheet";
import { Skyline } from "@/components/skyline";
import { Stepper } from "@/components/stepper";
import { createReport, useOnline } from "@/lib/report-store";
import { cn } from "@/lib/utils";
import type { Report, ReportCategory } from "@/types/report";

export const primaryClass = "flex min-h-14 w-full items-center justify-center gap-2.5 rounded-card bg-linear-to-r from-[#0a4fcf] to-secondary px-6 font-bold text-white transition-transform active:scale-[0.98] disabled:bg-none disabled:bg-slate-200 disabled:text-muted";
const fieldClass = "block w-full rounded-card border border-slate-300 bg-white px-4 py-3 text-base placeholder:text-muted focus:border-secondary focus:outline-2 focus:outline-secondary";
const locationButtonClass = "flex min-h-13 w-full items-center gap-3 rounded-card bg-tint px-4 font-bold text-secondary";
const errorClass = "mt-2 text-sm font-medium text-red-700";
const actionBarClass = "sticky bottom-0 z-10 bg-canvas px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]";
const MAX_DESCRIPTION = 500;
const SURABAYA: Point = { lat: -7.2575, lng: 112.7521 };

/** Judul diambil dari kalimat pertama supaya pelapor cukup mengisi satu kolom cerita. */
function titleFrom(description: string) {
  const sentence = description.trim().split(/(?<=[.!?])\s|\n/)[0].replace(/[.!?]+$/, "");
  if (sentence.length <= 60) return sentence || "Laporan";
  return `${sentence.slice(0, 60).replace(/\s+\S*$/, "")}…`;
}

function Required() {
  return <span className="text-danger" aria-hidden> *</span>;
}

const confetti = [
  "left-[18%] top-6 rotate-45 bg-blue-500", "left-[12%] top-20 -rotate-12 bg-lime-500", "left-[24%] top-32 rotate-12 bg-amber-500",
  "left-[34%] top-0 rotate-[60deg] bg-emerald-500", "right-[32%] top-1 -rotate-45 bg-orange-400", "right-[20%] top-6 rotate-12 bg-amber-400",
  "right-[13%] top-16 -rotate-[60deg] bg-blue-600", "right-[17%] top-28 rotate-45 bg-violet-500",
];

export function ReportForm() {
  const online = useOnline();
  const [category, setCategory] = useState<ReportCategory>();
  const [step, setStep] = useState<"category" | "detail" | "confirm">("category");
  const [sent, setSent] = useState<Report | null>(null);
  const [description, setDescription] = useState("");
  const [ongoing, setOngoing] = useState<boolean>();
  const [media, setMedia] = useState<Media[]>([]);
  const [mediaNotice, setMediaNotice] = useState("");
  const [address, setAddress] = useState("");
  const [point, setPoint] = useState<Point | null>(null);
  const [gps, setGps] = useState<"idle" | "locating" | "failed">("idle");
  const [locating, setLocating] = useState(false);
  const [tried, setTried] = useState(false);
  const [consent, setConsent] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const locationRef = useRef<HTMLButtonElement>(null);
  const screen = sent ? "sent" : step;
  const previousScreen = useRef<string>(screen);

  // Pindahkan fokus ke judul layar baru agar pembaca layar ikut berpindah.
  useEffect(() => {
    if (previousScreen.current === screen) return;
    previousScreen.current = screen;
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [screen]);

  const preparing = media.some((item) => item.state === "preparing");
  const ready = media.filter((item) => item.state === "ready");
  const coordinates = point && `${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`;
  const location = [address.trim(), coordinates && `Pin ${coordinates}`].filter(Boolean).join(" · ");
  const hasDescription = !!description.trim();
  const security = category === "Gangguan Keamanan";

  function locate() {
    if (!navigator.geolocation) return setGps("failed");
    setGps("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => { setPoint({ lat: coords.latitude, lng: coords.longitude }); setGps("idle"); setLocating(false); },
      () => setGps("failed"),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  function submitDetail(event: React.FormEvent) {
    event.preventDefault();
    setTried(true);
    if (!hasDescription) return descriptionRef.current?.focus();
    if (!location) return locationRef.current?.focus();
    setStep("confirm");
  }

  function send(event: React.FormEvent) {
    event.preventDefault();
    if (!category) return;
    setSent(createReport({ title: titleFrom(description), category, description: description.trim(), location, attachmentCount: ready.length, ongoing: security ? ongoing : undefined }));
  }

  if (sent) return (
    <>
      <header className="bg-primary pt-[env(safe-area-inset-top)]"><TopStrip/><div className="h-4 rounded-t-2xl bg-white"/></header>
      <main className="relative flex flex-1 flex-col overflow-hidden px-5 pt-8 pb-40 text-center">
        <div aria-hidden className="relative">
          {confetti.map((position) => <span key={position} className={cn("absolute h-1.5 w-4 rounded-full", position)}/>)}
          <span className="mx-auto mt-4 flex size-28 items-center justify-center rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 text-white"><Check size={60} strokeWidth={3.5}/></span>
        </div>
        <h1 ref={headingRef} tabIndex={-1} className="mt-7 text-2xl font-bold outline-none">Laporan Berhasil Dikirim!</h1>
        <p className="mx-auto mt-2 max-w-xs leading-7">Terima kasih telah berpartisipasi menjaga keamanan bersama Polri.</p>
        <div className="mt-5 grid grid-cols-[2.75rem_1fr_2.75rem] items-center rounded-card bg-linear-to-r from-tint to-blue-100 px-2 py-4">
          <p className="col-start-2"><span className="block">Nomor Laporan</span><span className="block text-xl font-bold">#{sent.ticketNumber}</span></p>
          <CopyButton text={sent.ticketNumber} label="Salin nomor laporan"/>
        </div>
        <p className="mt-4 rounded-card bg-amber-100 p-3.5 text-sm leading-6 text-amber-950">Ini simulasi. Laporan hanya tersimpan di perangkat ini dan tidak sampai ke petugas.</p>
        <Link href={`/reports/${sent.id}`} className={cn(primaryClass, "mt-5 rounded-full")}>Lihat Detail Laporan</Link>
        <Link href="/" className="mt-1 flex min-h-13 items-center justify-center font-bold text-secondary">Kembali ke Beranda</Link>
        <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full text-blue-300/70"/>
      </main>
    </>
  );

  if (step === "category" || !category) return (
    <>
      <TopBar title="Lapor Kejadian" back="/" headingRef={headingRef}/>
      <form className="flex flex-1 flex-col" onSubmit={(event) => { event.preventDefault(); if (category) setStep("detail"); }}>
        <main className="flex-1 px-5 pt-3 pb-4"><Stepper current={1}/><CategoryPicker value={category} onChange={setCategory}/></main>
        <div className={actionBarClass}><button type="submit" disabled={!category} className={primaryClass}>Lanjutkan <ArrowRight size={20}/></button></div>
      </form>
    </>
  );

  if (step === "detail") return (
    <>
      <TopBar title="Detail Laporan" back={() => setStep("category")} headingRef={headingRef}/>
      <form noValidate className="flex flex-1 flex-col" onSubmit={submitDetail}>
        <main className="flex-1 space-y-6 px-5 pt-3 pb-4">
          <Stepper current={hasDescription && location ? 3 : 2}/>

          {security && (
            <fieldset>
              <legend className="font-bold">Masih berlangsung?</legend>
              <div className="mt-2 flex gap-2">
                {[{ label: "Ya, sekarang", value: true }, { label: "Sudah berlalu", value: false }].map(({ label, value }) => (
                  <button key={label} type="button" aria-pressed={ongoing === value} onClick={() => setOngoing(value)} className={cn("min-h-12 flex-1 rounded-card border font-medium", ongoing === value ? "border-secondary bg-tint text-secondary" : "border-slate-300 bg-white")}>{label}</button>
                ))}
              </div>
              {ongoing && (
                <div role="alert" className="mt-3 rounded-card bg-red-100 p-4 text-red-900">
                  <p className="leading-6 font-medium">Jangan tunggu respons aplikasi. Telepon 110 sekarang.</p>
                  <a href="tel:110" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-card bg-red-700 font-bold text-white"><Phone size={18}/>Telepon 110</a>
                </div>
              )}
            </fieldset>
          )}

          <div>
            <label htmlFor="deskripsi" className="font-bold">Deskripsi Kejadian<Required/></label>
            <div className="relative mt-2">
              <textarea id="deskripsi" ref={descriptionRef} required rows={4} maxLength={MAX_DESCRIPTION} value={description} onChange={(event) => setDescription(event.target.value)} aria-invalid={tried && !hasDescription} aria-describedby="deskripsi-error" placeholder="Apa yang terjadi dan kapan?" className={cn(fieldClass, "pb-8")}/>
              <span className="pointer-events-none absolute right-px bottom-px left-px flex justify-end rounded-b-card bg-white px-3 pb-2 text-sm text-muted">{description.length}/{MAX_DESCRIPTION}</span>
            </div>
            <p id="deskripsi-error" role="alert" className={cn(errorClass, "empty:hidden")}>{tried && !hasDescription && "Ceritakan dulu kejadiannya."}</p>
          </div>

          <div>
            <h2 className="mb-2 font-bold">Lokasi Kejadian<Required/></h2>
            {point ? <PinMap point={point} onMove={setPoint}/> : <MapPlaceholder/>}
            <button ref={locationRef} type="button" onClick={() => setLocating(true)} aria-describedby="lokasi-error" className="mt-1.5 flex min-h-12 w-full items-center justify-center gap-2 rounded-card border border-line font-bold text-secondary"><MapPin size={19}/>{location ? "Ubah Lokasi" : "Pilih Lokasi"}</button>
            {location && <p className="mt-2 text-sm leading-6 break-words text-muted">{location}{point && ". Tap peta atau geser pin untuk menyesuaikan."}</p>}
            <p id="lokasi-error" role="alert" className={cn(errorClass, "empty:hidden")}>{tried && !location && "Pilih atau tulis lokasi kejadian."}</p>
          </div>

          <MediaPicker items={media} onChange={setMedia} notice={mediaNotice} onNotice={setMediaNotice}/>
        </main>
        <div className={actionBarClass}><button type="submit" disabled={preparing} className={primaryClass}>{preparing ? "Menyiapkan file..." : <>Lanjutkan <ArrowRight size={20}/></>}</button></div>
      </form>

      <Sheet open={locating} onClose={() => setLocating(false)} title="Lokasi Kejadian">
        <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); setLocating(false); }}>
          <button type="button" onClick={locate} disabled={gps === "locating"} className={locationButtonClass}><LocateFixed size={20}/>{gps === "locating" ? "Mencari lokasi..." : "Gunakan lokasi saat ini"}</button>
          {point
            ? <button type="button" onClick={() => setPoint(null)} className={locationButtonClass}><X size={20}/>Hapus pin peta</button>
            : <button type="button" onClick={() => { setPoint(SURABAYA); setGps("idle"); setLocating(false); }} className={locationButtonClass}><MapPin size={20}/>Tandai di peta</button>}
          <p role="status" className={cn(errorClass, "empty:hidden")}>{gps === "failed" && "Lokasi tidak bisa dibaca. Cek izin lokasi, tandai di peta, atau tulis alamat."}</p>
          <label className="block font-bold">Alamat atau patokan
            <input maxLength={200} value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Contoh: depan minimarket Jl. Wonokromo" className={cn(fieldClass, "mt-2 font-normal")}/>
          </label>
          <button type="submit" className={primaryClass}>Simpan Lokasi</button>
        </form>
      </Sheet>
    </>
  );

  return (
    <>
      <TopBar title="Konfirmasi Laporan" back={() => setStep("detail")} headingRef={headingRef}/>
      <form className="flex flex-1 flex-col" onSubmit={send}>
        <main className="flex-1 px-5 pt-3 pb-4">
          <Stepper current={4}/>
          <div className={cardClass}>
            <div className="flex items-center gap-3"><CategoryIcon category={category} size={40}/><h2 className="font-bold">{category}</h2></div>
            <p className="mt-3 leading-7 break-words whitespace-pre-line">{description}</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
              {security && ongoing !== undefined && <><dt className="text-muted">Kejadian</dt><dd className="font-medium">{ongoing ? "Masih berlangsung" : "Sudah berlalu"}</dd></>}
              <dt className="text-muted">Lokasi</dt><dd className="min-w-0 font-medium break-words">{location}</dd>
              <dt className="text-muted">Lampiran</dt><dd className="font-medium">{ready.length ? `${ready.length} file` : "Tidak ada"}</dd>
            </dl>
          </div>
          {media.some((item) => item.state === "error") && <p className={errorClass}>File yang gagal dibaca tidak ikut dikirim.</p>}
          <label className="mt-4 flex items-start gap-3 rounded-card bg-tint p-4 text-sm leading-6">
            <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 size-5 shrink-0 accent-secondary"/>
            Informasi ini benar, dan saya setuju data dipakai untuk tindak lanjut laporan.
          </label>
        </main>
        <div className={actionBarClass}><button type="submit" disabled={!online} className={primaryClass}>{online ? <>Kirim Laporan (demo) <ArrowRight size={20}/></> : "Menunggu koneksi"}</button></div>
      </form>
    </>
  );
}
