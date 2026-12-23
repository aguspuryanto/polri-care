import Link from "next/link";
import { ChevronLeft, Phone } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";
import { OfflineBanner } from "@/components/offline-banner";
import { cn } from "@/lib/utils";

export const iconButtonClass = "flex size-11 shrink-0 items-center justify-center rounded-full";

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn("font-extrabold tracking-tight", className)}>POLRI <span className="italic">CARE</span></span>;
}

/** Jalur 110 wajib ada di setiap layar: laporan aplikasi bukan panggilan darurat. */
export function TopStrip() {
  return (
    <div className="on-dark flex min-h-12 items-center justify-between px-5 text-white">
      <Link href="/" className="flex min-h-11 items-center"><Wordmark/></Link>
      <a href="tel:110" aria-label="Darurat, telepon 110" className="flex min-h-11 items-center"><span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-red-700"><Phone size={14} className="fill-current"/>Darurat 110</span></a>
    </div>
  );
}

export function TopBar({ title, back, action, headingRef }: {
  title: string;
  /** Tautan tujuan, atau fungsi untuk mundur satu langkah. */
  back?: string | (() => void);
  action?: React.ReactNode;
  headingRef?: React.Ref<HTMLHeadingElement>;
}) {
  return (
    <header className="sticky top-0 z-20 bg-primary pt-[env(safe-area-inset-top)]">
      <TopStrip/>
      <div className="grid min-h-14 grid-cols-[2.75rem_1fr_2.75rem] items-center rounded-t-2xl bg-white px-2.5">
        {typeof back === "string" && <Link href={back} aria-label="Kembali" className={iconButtonClass}><ChevronLeft size={25}/></Link>}
        {typeof back === "function" && <button type="button" onClick={back} aria-label="Kembali" className={iconButtonClass}><ChevronLeft size={25}/></button>}
        <h1 ref={headingRef} tabIndex={-1} className="col-start-2 truncate text-center text-lg font-bold outline-none">{title}</h1>
        {action}
      </div>
      <OfflineBanner/>
    </header>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-canvas sm:shadow-xl sm:shadow-primary/15">{children}</div>;
}

export function Disclaimer() {
  return <footer className="px-5 pb-5 text-center text-xs leading-5 text-balance text-muted">Prototype independen dengan data contoh. Bukan aplikasi resmi Polri.</footer>;
}

export function AppShell({ children, title, back, action, nav = false }: { children: React.ReactNode; title: string; back?: string; action?: React.ReactNode; nav?: boolean }) {
  return (
    <PhoneFrame>
      <TopBar title={title} back={back} action={action}/>
      <main className="flex-1 px-5 pt-2 pb-6">{children}</main>
      <Disclaimer/>
      {nav && <BottomNav/>}
    </PhoneFrame>
  );
}
