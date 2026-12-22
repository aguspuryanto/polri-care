"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Camera, ChevronRight, X } from "lucide-react";
import { TopBar, backButtonClass } from "@/components/app-shell";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";
import type { ReportCategory } from "@/types/report";

const headings = ["Ada kejadian apa?", "Ceritakan kejadiannya", "Di mana kejadiannya?", "Cek dulu, ya", "Simulasi selesai"];
const REVIEW = 3;
const DONE = 4;

const fieldClass = "mt-2 block w-full rounded-2xl border-2 border-line bg-white px-4 py-3.5 text-base font-medium placeholder:text-ink-soft focus:border-ink focus:outline-none";
const primaryClass = "flex min-h-14 w-full items-center justify-center rounded-full bg-ink px-6 font-display text-lg font-bold text-white transition active:scale-[0.98]";

export function ReportForm({ initialCategory }: { initialCategory?: ReportCategory }) {
  const [step, setStep] = useState(initialCategory ? 1 : 0);
  const [category, setCategory] = useState<ReportCategory | undefined>(initialCategory);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);

  // Pindahkan fokus ke judul langkah baru agar pembaca layar ikut berpindah.
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [step]);

  const review = [
    { label: "Kategori", value: category, step: 0 },
    { label: "Judul", value: title, step: 1 },
    { label: "Cerita", value: description, step: 1 },
    { label: "Lokasi", value: location || "Belum diisi", step: 2 },
  ];

  return (
    <>
      <TopBar>
        {step === 0 || step === DONE
          ? <Link href="/" aria-label="Tutup" className={backButtonClass}><X size={24}/></Link>
          : <button type="button" aria-label="Langkah sebelumnya" onClick={() => setStep(step - 1)} className={backButtonClass}><ArrowLeft size={24}/></button>}
      </TopBar>

      <form onSubmit={(event) => { event.preventDefault(); setStep(step + 1); }} className="flex flex-1 flex-col">
        <main className="flex-1 px-5 pt-3 pb-8">
          {step < DONE && (
            <div role="img" aria-label={`Langkah ${step + 1} dari ${DONE}`} className="mb-6 flex gap-1">
              {headings.slice(0, DONE).map((heading, index) => (
                <span key={heading} className={cn("h-2.5 rounded-full", index === step ? "tape flex-[3]" : "flex-1", index < step && "bg-ink", index > step && "bg-line")}/>
              ))}
            </div>
          )}
          <h1 ref={headingRef} tabIndex={-1} className="font-display text-4xl leading-none font-extrabold tracking-tight outline-none">{headings[step]}</h1>

          {step === 0 && (
            <>
              <p className="mt-3 leading-7 text-ink-soft">Kalau bahayanya sedang terjadi, langsung telepon 110. Form ini bukan panggilan darurat.</p>
              <ul className="mt-4 divide-y divide-line">
                {categories.map(({ name, example, icon: Icon }) => (
                  <li key={name}>
                    <button type="button" aria-pressed={category === name} onClick={() => { setCategory(name); setStep(1); }} className="flex w-full items-center gap-4 py-3.5 text-left">
                      <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", category === name ? "bg-tape" : "bg-sky")}><Icon size={22}/></span>
                      <span className="flex-1"><span className="block font-semibold">{name}</span><span className="block text-sm text-ink-soft">{example}</span></span>
                      <ChevronRight size={20} className="text-ink-soft"/>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {step === 1 && (
            <div className="mt-6 space-y-5">
              <label className="block font-semibold">Judul singkat
                <input required maxLength={120} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Contoh: Dompet hilang di halte" className={fieldClass}/>
              </label>
              <label className="block font-semibold">Apa yang terjadi?
                <textarea required rows={6} maxLength={3000} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Kapan, siapa yang terlibat, dan ciri-ciri yang kamu ingat" className={fieldClass}/>
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 space-y-5">
              <label className="block font-semibold">Alamat atau patokan
                <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Contoh: Depan minimarket Jl. Darmo" className={fieldClass}/>
              </label>
              <div className="flex items-center gap-4 rounded-2xl bg-desk p-4">
                <Camera size={24} className="shrink-0"/>
                <p className="text-sm leading-6"><span className="block font-semibold">Foto dan video</span>Belum bisa diunggah di versi demo ini.</p>
              </div>
            </div>
          )}

          {step === REVIEW && (
            <>
              <dl className="mt-4 divide-y divide-line">
                {review.map((item) => (
                  <div key={item.label} className="flex items-start justify-between gap-3 py-4">
                    <div className="min-w-0"><dt className="text-sm text-ink-soft">{item.label}</dt><dd className="mt-0.5 font-semibold break-words whitespace-pre-line">{item.value}</dd></div>
                    <dd><button type="button" aria-label={`Ubah ${item.label.toLowerCase()}`} onClick={() => setStep(item.step)} className="-my-1 min-h-11 px-2 text-sm font-bold underline underline-offset-4">Ubah</button></dd>
                  </div>
                ))}
              </dl>
              <label className="mt-3 flex items-start gap-3 rounded-2xl bg-sky p-4 text-sm leading-6">
                <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-ink"/>
                Informasi ini benar, dan saya paham data akan diproses sesuai kebijakan privasi dan ketentuan yang berlaku.
              </label>
            </>
          )}

          {step === DONE && (
            <p className="mt-4 leading-7 text-ink-soft">Ini versi demo, jadi laporanmu belum dikirim atau disimpan. Di versi aktif, kamu akan mendapat nomor tiket untuk memantau perkembangannya.</p>
          )}
        </main>

        {step > 0 && (
          <div className="sticky bottom-0 bg-white px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            {step === DONE
              ? <Link href="/reports/rpt-001" className={primaryClass}>Lihat contoh laporan</Link>
              : <button type="submit" className={primaryClass}>{step === REVIEW ? "Kirim laporan (demo)" : "Lanjut"}</button>}
          </div>
        )}
      </form>
    </>
  );
}
