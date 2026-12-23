"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, FileText, House, UserRound } from "lucide-react";
import { useUnreadCount } from "@/lib/notifications";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Beranda", icon: House, detailed: true },
  { href: "/status", label: "Laporan", icon: FileText, detailed: true },
  { href: "/notifikasi", label: "Notifikasi", icon: Bell },
  { href: "/profil", label: "Profil", icon: UserRound },
];

export function UnreadBadge({ count }: { count: number }) {
  if (!count) return null;
  return <span className="absolute -top-1.5 -right-2 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-danger px-1 text-[0.6875rem] leading-none font-bold text-white"><span className="sr-only">, </span>{count}<span className="sr-only"> belum dibaca</span></span>;
}

export function BottomNav() {
  const pathname = usePathname();
  const unread = useUnreadCount();
  return (
    <nav aria-label="Menu utama" className="sticky bottom-0 z-20 flex border-t border-line bg-white px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      {tabs.map(({ href, label, icon: Icon, detailed }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("flex min-h-13 flex-1 flex-col items-center justify-center gap-1 text-xs", active ? "font-bold text-secondary" : "font-medium text-muted")}>
            <span className="relative"><Icon size={active && detailed ? 27 : 23} className={cn(active && "fill-current", active && detailed && "-m-0.5 stroke-white")}/>{href === "/notifikasi" && <UnreadBadge count={unread}/>}</span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
