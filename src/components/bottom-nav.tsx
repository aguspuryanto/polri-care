"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Inbox, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const itemClass = "flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-xs font-semibold";

export function BottomNav() {
  const pathname = usePathname();
  const tab = (href: string) => ({
    href,
    "aria-current": pathname === href ? ("page" as const) : undefined,
    className: cn(itemClass, pathname === href ? "text-ink" : "text-ink-soft"),
  });
  return (
    <nav aria-label="Menu utama" className="sticky bottom-0 z-20 flex items-center gap-2 border-t border-line bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <Link {...tab("/")}><House size={22} strokeWidth={pathname === "/" ? 2.6 : 1.9}/>Beranda</Link>
      <Link href="/reports/new" className="flex min-h-13 items-center gap-2 rounded-full bg-ink px-6 font-display text-lg font-bold text-white transition active:scale-95">
        <Plus size={22} strokeWidth={2.6} className="text-tape"/>Lapor
      </Link>
      <Link {...tab("/officer")}><Inbox size={22} strokeWidth={pathname === "/officer" ? 2.6 : 1.9}/>Petugas</Link>
    </nav>
  );
}
