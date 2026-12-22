import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";
import { NotificationBell } from "@/components/notification-bell";
import { OfflineBanner } from "@/components/offline-banner";

export const backButtonClass = "-ml-2 flex size-11 shrink-0 items-center justify-center rounded-full";

/** Jalur 110 wajib ada di setiap layar: laporan aplikasi bukan panggilan darurat. */
export function TopBar({ children, bell = false }: { children: React.ReactNode; bell?: boolean }) {
  return (
    <header className="sticky top-0 z-20 bg-canvas pt-[env(safe-area-inset-top)]">
      <div className="flex min-h-16 items-center gap-2 px-5">
        <div className="flex min-w-0 flex-1 items-center gap-1">{children}</div>
        <a href="tel:110" aria-label="Darurat, telepon 110" className="flex min-h-11 items-center gap-1.5 rounded-full bg-red-100 px-3.5 text-sm font-extrabold text-red-800"><Phone size={15} strokeWidth={2.6}/>110</a>
        {bell && <NotificationBell/>}
      </div>
      <OfflineBanner/>
    </header>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-canvas sm:shadow-xl sm:shadow-primary/10">{children}</div>;
}

export function AppShell({ children, title, back }: { children: React.ReactNode; title?: string; back?: string }) {
  return (
    <PhoneFrame>
      <TopBar bell>
        {back && <Link href={back} aria-label="Kembali" className={backButtonClass}><ArrowLeft size={23}/></Link>}
        {title
          ? <h1 className="truncate text-xl font-extrabold text-primary">{title}</h1>
          : <Link href="/" className="text-lg font-extrabold text-primary">POLRI CARE</Link>}
      </TopBar>
      <main className="flex-1 px-5 pt-2 pb-6">{children}</main>
      <footer className="px-5 pb-12 text-xs leading-5 text-muted">Prototype independen dengan data contoh. Bukan aplikasi resmi Polri.</footer>
      {!back && <BottomNav/>}
    </PhoneFrame>
  );
}
