import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ChevronRight, Megaphone, Phone, Search, ShieldCheck } from "lucide-react";
import { Disclaimer, PhoneFrame, TopStrip } from "@/components/app-shell";
import { BottomNav } from "@/components/bottom-nav";
import { HomeBell } from "@/components/home-bell";
import { OfflineBanner } from "@/components/offline-banner";
import { Skyline } from "@/components/skyline";
import { mockUser } from "@/lib/mock-data";
import { news } from "@/lib/news";
import { ONBOARDED_COOKIE } from "@/lib/utils";

const menu = [
  { href: "/reports/new", label: ["Lapor", "Kejadian"], icon: Megaphone, tone: "bg-red-100 text-red-600", iconClass: "fill-current" },
  { href: "/status", label: ["Cek Status", "Laporan"], icon: Search, tone: "bg-blue-100 text-secondary", iconClass: "stroke-3" },
  { href: "/informasi", label: ["Informasi", "Kamtibmas"], icon: ShieldCheck, tone: "bg-emerald-100 text-emerald-600", iconClass: "fill-current stroke-white" },
  { href: "/kontak", label: ["Kontak", "Polisi"], icon: Phone, tone: "bg-orange-100 text-orange-500", iconClass: "fill-current" },
];

export default async function HomePage() {
  if (!(await cookies()).has(ONBOARDED_COOKIE)) redirect("/mulai");
  const [headline] = news;
  return (
    <PhoneFrame>
      <header className="sticky top-0 z-20 bg-primary pt-[env(safe-area-inset-top)]"><TopStrip/><OfflineBanner/></header>
      <main className="flex-1 pb-6">
        <div className="on-dark bg-linear-to-b from-primary via-secondary via-55% to-white px-5 pt-3 text-white">
          <div className="flex items-start justify-between gap-3">
            <div><h1 className="text-2xl font-bold">Halo, {mockUser.firstName} <span aria-hidden>👋</span></h1><p className="mt-1">Mari jaga keamanan bersama.</p></div>
            <HomeBell/>
          </div>
          <section className="relative mt-5 min-h-32 overflow-hidden rounded-card bg-linear-to-br from-primary to-[#0a4fcf] p-4 shadow-lg shadow-primary/25">
            <Skyline className="absolute right-0 bottom-0 h-20 w-1/2 text-blue-300/25"/>
            <div className="relative flex items-start justify-between gap-3">
              <h2 className="text-xl leading-7 font-bold">Keamanan<br/>Lingkungan Kita</h2>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1 text-sm font-bold"><ShieldCheck size={15}/>Aman</span>
            </div>
            <p className="relative mt-2 text-sm">Situasi kondusif di wilayah Anda</p>
          </section>
          <ul className="grid grid-cols-2 gap-2.5 pt-4 text-ink">
            {menu.map(({ href, label, icon: Icon, tone, iconClass }) => (
              <li key={href}>
                <Link href={href} className="flex h-full flex-col items-center gap-2.5 rounded-card border border-line bg-white px-3 py-4 text-center leading-5 font-bold shadow-soft transition active:scale-[0.98]">
                  <span aria-hidden className={`flex size-13 items-center justify-center rounded-full ${tone}`}><Icon size={29} className={iconClass}/></span>
                  <span>{label[0]}<br/>{label[1]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <section className="px-5 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Berita & Informasi</h2>
            <Link href="/informasi" className="flex min-h-11 items-center gap-1 text-sm font-bold text-secondary">Lihat Semua <ChevronRight size={17}/></Link>
          </div>
          <Link href={`/informasi#${headline.id}`} className="mt-1 flex overflow-hidden rounded-card border border-line bg-white shadow-soft">
            <Image src={headline.image!} alt="" width={222} height={183} className="w-30 shrink-0 object-cover"/>
            <span className="p-3.5"><span className="line-clamp-2 leading-5 font-bold">{headline.title}</span><span className="mt-1.5 block text-sm text-muted">{headline.date}</span></span>
          </Link>
        </section>
      </main>
      <Disclaimer/>
      <BottomNav/>
    </PhoneFrame>
  );
}
