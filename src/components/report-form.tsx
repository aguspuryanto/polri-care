"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, LocateFixed, MapPin, Phone, X } from "lucide-react";
import { TopBar, backButtonClass } from "@/components/app-shell";
import { CategoryIcon, CategoryPicker } from "@/components/category-picker";
import { MediaPicker, type Media } from "@/components/media-picker";
import { PinMap, type Point } from "@/components/pin-map";
import { cardClass } from "@/components/report-card";
import { Sheet } from "@/components/sheet";
import { createReport, useOnline } from "@/lib/report-store";
import { cn } from "@/lib/utils";
import type { Report, ReportCategory } from "@/types/report";

const fieldClass = "mt-2 block w-full rounded-2xl border-2 border-line bg-white px-4 py-3.5 text-base font-medium placeholder:text-muted focus:border-secondary focus:outline-none";
const primaryClass = "flex min-h-14 w-full items-center justify-center rounded-full bg-secondary px-6 font-bold text-white transition active:scale-[0.98] disabled:bg-slate-200 disabled:text-muted";
const smallButtonClass = "flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-blue-100 px-3 text-sm font-bold text-blue-800";
const SURABAYA: Point = { lat: -7.2575, lng: 112.7521 };

export function ReportForm({ initialCategory }: { initialCategory?: ReportCategory }) {
  const online = useOnline();
  const [category, setCategory] = useState(initialCategory);
  const [step, setStep] = useState<"form" | "review">("form");
  const [sent, setSent] = useState<Report | null>(null);
  const [picking, setPicking] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ongoing, setOngoing] = useState<boolean>();
  const [media, setMedia] = useState<Media[]>([]);
  const [mediaNotice, setMediaNotice] = useState("");
  const [address, setAddress] = useState("");
  const [point, setPoint] = useState<Point | null>(null);
  const [gps, setGps] = useState<"idle" | "locating" | "failed">("idle");
  const [consent, setConsent] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const screen = sent ? "sent" : step;
  const previousScreen = useRef(screen);

  // Pindahkan fokus ke judul layar baru agar pembaca layar ikut berpindah.
  useEffect(() => {
    if (previousScreen.current === screen) return;
    previousScreen.current = screen;
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [screen]);

  const preparing = media.some((item) => item.state === "preparing");
  const ready = media.filter((item) => item.state === "ready");
  const coordinates = point && `${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`;
  const location = [address.trim(), coordinates && `Pin ${coordinates}`].filter(Boolean).join(" · ") || "Belum diisi";
  const security = category === "Gangguan Keamanan";

  function locate() {
    if (!navigator.geolocation) return setGps("failed");
    setGps("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => { setPoint({ lat: coords.latitude, lng: coords.longitude }); setGps("idle"); },
      () => setGps("failed"),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  function send() {
    if (!category) return;
    setSent(createReport({ title: title.trim(), category, description: description.trim(), location, attachmentCount: ready.length, ongoing: security ? ongoing : undefined }));
  }

  if (sent) return (
    <>
      <TopBar><Link href="/" aria-label="Tutup" className={backButtonClass}><X size={23}/></Link></TopBar>
      <main className="flex flex-1 flex-col px-5 pt-8 pb-6 text-center">
        <span aria-hidden className="mx-auto flex size-20 items-center justify-center rounded-full bg-accent text-primary"><Check size={42} strokeWidth={3}/></span>
        <h1 ref={headingRef} tabIndex={-1} className="mt-5 text-3xl font-extrabold text-primary outline-none">Laporan terkirim!</h1>
        <div className={`mt-6 ${cardClass}`}><p className="text-sm text-muted">Nomor laporan</p><p className="mt-1 text-2xl font-extrabold">#{sent.ticketNumber}</p></div>
        <p className="mt-5 leading-7">Kami kabari tiap ada perkembangan.</p>
        <p className="mt-4 rounded-card bg-amber-100 p-4 text-sm leading-6 text-amber-950">Ini simulasi. Laporan hanya tersimpan di perangkat ini dan tidak sampai ke petugas.</p>
        <div className="mt-auto space-y-2 pt-8">
          <Link href={`/reports/${sent.id}`} className={primaryClass}>Pantau status</Link>
          <Link href="/" className="flex min-h-13 items-center justify-center font-bold text-secondary">Kembali ke beranda</Link>
        </div>
      </main>
    </>
  );

  if (!category) return (
    <>
      <TopBar><Link href="/" aria-label="Tutup" className={backButtonClass}><X size={23}/></Link><h1 className="text-xl font-extrabold text-primary">Pilih jenis laporan</h1></TopBar>
      <main className="px-5 pt-2 pb-8"><CategoryPicker onPick={setCategory}/></main>
    </>
  );

  return (
    <>
      <TopBar>
        {step === "form"
          ? <Link href="/" aria-label="Kembali ke beranda" className={backButtonClass}><ArrowLeft size={23}/></Link>
          : <button type="button" aria-label="Kembali ke formulir" onClick={() => setStep("form")} className={backButtonClass}><ArrowLeft size={23}/></button>}
        <h1 ref={headingRef} tabIndex={-1} className="truncate text-xl font-extrabold text-primary outline-none">{step === "form" ? "Buat laporan" : "Cek laporanmu"}</h1>
        <span className="ml-auto shrink-0 text-sm font-bold text-muted"><span className="sr-only">Langkah </span>{step === "form" ? 1 : 2}/2</span>
      </TopBar>

      {step === "form" ? (
        <form className="flex flex-1 flex-col" onSubmit={(event) => { event.preventDefault(); setStep("review"); }}>
          <main className="flex-1 space-y-6 px-5 pt-2 pb-6">
            <div className={`flex items-center gap-3 ${cardClass}`}>
              <CategoryIcon category={category} size={44}/>
              <p className="flex-1"><span className="block text-sm text-muted">Jenis</span><span className="font-bold">{category}</span></p>
              <button type="button" onClick={() => setPicking(true)} className="min-h-11 px-2 text-sm font-bold text-secondary">Ganti</button>
            </div>

            {security && (
              <fieldset>
                <legend className="font-semibold">Masih berlangsung?</legend>
                <div className="mt-2 flex gap-2">
                  {[{ label: "Ya, sekarang", value: true }, { label: "Sudah berlalu", value: false }].map(({ label, value }) => (
                    <button key={label} type="button" aria-pressed={ongoing === value} onClick={() => setOngoing(value)} className={cn("min-h-12 flex-1 rounded-full border-2 text-sm font-bold", ongoing === value ? "border-primary bg-primary text-white" : "border-line bg-white")}>{label}</button>
                  ))}
                </div>
                {ongoing && (
                  <div role="alert" className="mt-3 rounded-card bg-red-100 p-4 text-red-900">
                    <p className="leading-6 font-semibold">Jangan tunggu respons aplikasi. Telepon 110 sekarang.</p>
                    <a href="tel:110" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-700 font-bold text-white"><Phone size={18}/>Telepon 110</a>
                  </div>
                )}
              </fieldset>
            )}

            <label className="block font-semibold">Judul
              <input required pattern=".*\S.*" maxLength={120} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Contoh: HP hilang di parkir" className={fieldClass}/>
            </label>
            <label className="block font-semibold">Ceritakan
              <textarea required rows={5} maxLength={3000} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Kapan kejadiannya dan apa yang kamu ingat?" className={fieldClass}/>
            </label>

            <MediaPicker items={media} onChange={setMedia} notice={mediaNotice} onNotice={setMediaNotice}/>

            <div>
              <label className="block font-semibold">Lokasi
                <input maxLength={200} value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Alamat atau patokan" className={fieldClass}/>
              </label>
              <div className="mt-2.5 flex gap-2">
                <button type="button" onClick={locate} disabled={gps === "locating"} className={smallButtonClass}><LocateFixed size={17}/>{gps === "locating" ? "Mencari..." : "Lokasi saat ini"}</button>
                {!point && <button type="button" onClick={() => { setPoint(SURABAYA); setGps("idle"); }} className={smallButtonClass}><MapPin size={17}/>Pilih di peta</button>}
                {point && <button type="button" onClick={() => setPoint(null)} className={smallButtonClass}><X size={17}/>Hapus pin</button>}
              </div>
              <p role="status" className="mt-2 text-sm leading-6 font-semibold text-red-800 empty:hidden">{gps === "failed" && "Lokasi tidak bisa dibaca. Cek izin lokasi, atau isi alamat dan pilih di peta."}</p>
              {point && <div className="mt-3"><PinMap point={point} onMove={setPoint}/><p className="mt-2 text-sm text-muted">Tap peta atau geser pin ke lokasi kejadian.</p></div>}
            </div>

            <label className="flex items-start gap-3 rounded-card bg-blue-50 p-4 text-sm leading-6">
              <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 size-5 shrink-0 accent-secondary"/>
              Informasi ini benar, dan saya setuju data dipakai untuk tindak lanjut laporan.
            </label>
          </main>
          <div className="sticky bottom-0 z-10 bg-canvas px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button type="submit" disabled={preparing} className={primaryClass}>{preparing ? "Menyiapkan file..." : "Lanjut review"}</button>
          </div>
        </form>
      ) : (
        <>
          <main className="flex-1 px-5 pt-2 pb-6">
            <div className={cardClass}>
              <p className="text-sm text-muted">{category}</p>
              <h2 className="mt-1 text-xl font-extrabold break-words">{title}</h2>
              <p className="mt-2 leading-7 break-words whitespace-pre-line">{description}</p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
                {security && ongoing !== undefined && <><dt className="text-muted">Kejadian</dt><dd className="font-semibold">{ongoing ? "Masih berlangsung" : "Sudah berlalu"}</dd></>}
                <dt className="text-muted">Lokasi</dt><dd className="font-semibold break-words">{location}</dd>
                <dt className="text-muted">Lampiran</dt><dd className="font-semibold">{ready.length ? `${ready.length} file` : "Tidak ada"}</dd>
              </dl>
            </div>
            {media.some((item) => item.state === "error") && <p className="mt-3 text-sm leading-6 font-semibold text-red-800">File yang gagal dibaca tidak ikut dikirim.</p>}
            <button type="button" onClick={() => setStep("form")} className="mt-2 min-h-12 w-full font-bold text-secondary">Ubah laporan</button>
          </main>
          <div className="sticky bottom-0 bg-canvas px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button type="button" disabled={!online} onClick={send} className={primaryClass}>{online ? "Kirim laporan (demo)" : "Menunggu koneksi"}</button>
          </div>
        </>
      )}

      <Sheet open={picking} onClose={() => setPicking(false)} title="Pilih jenis laporan">
        <CategoryPicker onPick={(next) => { setCategory(next); setPicking(false); }}/>
      </Sheet>
    </>
  );
}
