"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ClipboardList, House, Plus, UserRound, type LucideIcon } from "lucide-react";
import { CategoryPicker } from "@/components/category-picker";
import { Sheet } from "@/components/sheet";
import { cn } from "@/lib/utils";

function Tab({ href, label, icon: Icon }: { href: string; label: string; icon: LucideIcon }) {
  const active = usePathname() === href;
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={cn("flex min-h-13 flex-1 flex-col items-center justify-center gap-1 text-xs font-semibold", active ? "text-secondary" : "text-muted")}>
      <Icon size={22} strokeWidth={active ? 2.5 : 2}/>{label}
    </Link>
  );
}

export function BottomNav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <nav aria-label="Menu utama" className="sticky bottom-0 z-20 grid grid-cols-[1fr_auto_1fr] items-center rounded-t-3xl bg-white px-2 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgb(11_42_91/0.08)]">
        <Tab href="/" label="Beranda" icon={House}/>
        <button type="button" onClick={() => setOpen(true)} className="-mt-9 flex flex-col items-center gap-1 px-3 text-xs font-bold text-primary">
          <span className="flex size-16 items-center justify-center rounded-full border-4 border-white bg-secondary text-accent shadow-lg shadow-secondary/30 transition active:scale-95"><Plus size={30} strokeWidth={3}/></span>
          Lapor
        </button>
        <div className="flex">
          <Tab href="/status" label="Status" icon={ClipboardList}/>
          <Tab href="/profil" label="Profil" icon={UserRound}/>
        </div>
      </nav>
      <Sheet open={open} onClose={() => setOpen(false)} title="Pilih jenis laporan">
        <CategoryPicker onPick={(category) => { setOpen(false); router.push(`/reports/new?kategori=${encodeURIComponent(category)}`); }}/>
      </Sheet>
    </>
  );
}
