import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";

export const backButtonClass = "-ml-2 flex size-11 items-center justify-center rounded-full active:bg-desk";

/** Tombol 110 selalu ada di setiap layar, termasuk di tengah pengisian form. */
export function TopBar({ children }: { children: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 bg-white px-5 pt-[env(safe-area-inset-top)]">
      {children}
      <a href="tel:110" className="flex min-h-11 items-center gap-2 rounded-full bg-alarm-soft px-4 text-sm font-bold text-alarm active:scale-95">
        <Phone size={16} strokeWidth={2.6}/>Darurat 110
      </a>
    </header>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-white sm:shadow-xl sm:shadow-ink/10">{children}</div>;
}

export function AppShell({ children, back }: { children: React.ReactNode; back?: string }) {
  return (
    <PhoneFrame>
      <TopBar>
        {back
          ? <Link href={back} aria-label="Kembali" className={backButtonClass}><ArrowLeft size={24}/></Link>
          : <Link href="/" className="font-display text-xl font-extrabold">POLRI CARE</Link>}
      </TopBar>
      <main className="flex-1 px-5 pt-3 pb-8">{children}</main>
      <footer className="px-5 pb-6 text-xs leading-5 text-ink-soft">Prototype independen dengan data contoh. Bukan aplikasi resmi Polri.</footer>
      {!back && <BottomNav/>}
    </PhoneFrame>
  );
}
