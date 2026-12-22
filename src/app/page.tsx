import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CategoryIcon } from "@/components/category-picker";
import { HomeReports } from "@/components/home-reports";
import { mainCategories } from "@/lib/categories";
import { mockUser } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <AppShell>
      <p className="font-semibold text-muted">Hai, {mockUser.firstName} 👋</p>
      <h1 className="mt-1 text-[2rem] leading-tight font-extrabold tracking-tight text-primary">Mau lapor apa hari ini?</h1>
      <ul className="mt-5 space-y-2.5">
        {mainCategories.map(({ name, example }) => (
          <li key={name}>
            <Link href={`/reports/new?kategori=${encodeURIComponent(name)}`} className="flex items-center gap-4 rounded-card bg-white p-3.5 shadow-soft transition active:scale-[0.98]">
              <CategoryIcon category={name}/>
              <span className="flex-1"><span className="block font-bold">{name}</span><span className="block text-sm text-muted">{example}</span></span>
              <ChevronRight size={20} className="text-muted"/>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex gap-3 rounded-card bg-primary p-4 text-sm leading-6 text-white"><ShieldCheck size={22} className="mt-0.5 shrink-0 text-accent"/>Laporanmu tercatat dan dipantau petugas. Kami kabari tiap ada update.</p>
      <HomeReports/>
    </AppShell>
  );
}
