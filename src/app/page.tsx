import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionHeading } from "@/components/section-heading";
import { StatusTrack } from "@/components/status-track";
import { categories } from "@/lib/categories";
import { mockReports } from "@/lib/mock-data";
import { statusHeadlines } from "@/lib/utils";

export default function HomePage() {
  const [latest, ...others] = mockReports;
  return (
    <AppShell>
      <h1 className="font-display text-[2.75rem] leading-none font-extrabold tracking-tight">Ada kejadian apa?</h1>
      <p className="mt-3 leading-7 text-ink-soft">Pilih yang paling cocok, ceritakan, lalu pantau sampai selesai.</p>

      <ul className="mt-6 grid grid-cols-2 gap-2.5">
        {categories.map(({ name, icon: Icon }) => (
          <li key={name}>
            <Link href={`/reports/new?kategori=${encodeURIComponent(name)}`} className="flex h-full min-h-28 flex-col justify-between gap-3 rounded-3xl bg-sky p-4 transition hover:bg-sky-deep active:scale-[0.97]">
              <Icon size={26} strokeWidth={2}/>
              <span className="font-display text-lg leading-tight font-bold">{name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-10">
        <SectionHeading title="Laporanmu"/>
        {latest && (
          <Link href={`/reports/${latest.id}`} className="block rounded-3xl bg-ink p-5 text-white transition active:scale-[0.98]">
            <p className="font-display text-2xl leading-tight font-bold">{statusHeadlines[latest.status]}</p>
            <p className="mt-1 text-sm leading-6 text-white/80">{latest.title}</p>
            <div className="mt-6"><StatusTrack status={latest.status} onDark/></div>
            <p className="mt-4 flex items-center justify-between text-sm font-semibold">Lihat perkembangan <ChevronRight size={20}/></p>
          </Link>
        )}
        <ul className="mt-2 divide-y divide-line">
          {others.map((report) => (
            <li key={report.id}>
              <Link href={`/reports/${report.id}`} className="block py-5">
                <span className="flex items-center justify-between gap-3">
                  <span>
                    <span className="block font-semibold">{report.title}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">{statusHeadlines[report.status]}</span>
                  </span>
                  <ChevronRight size={20} className="shrink-0 text-ink-soft"/>
                </span>
                <span className="mt-3 block"><StatusTrack status={report.status}/></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
