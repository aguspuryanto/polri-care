import { ExternalLink, MapPin, Phone } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { cardClass } from "@/components/report-card";

export default function ContactPage() {
  return (
    <AppShell title="Kontak Polisi" back="/">
      <section className="rounded-card bg-red-50 p-5 text-center">
        <span aria-hidden className="mx-auto flex size-14 items-center justify-center rounded-full bg-red-700 text-white"><Phone size={27} className="fill-current"/></span>
        <h2 className="mt-3 text-xl font-bold">Call Center Polri 110</h2>
        <p className="mt-1 leading-6">Kalau bahaya sedang terjadi, langsung telepon. Jangan tunggu respons aplikasi.</p>
        <a href="tel:110" className="mt-4 flex min-h-14 items-center justify-center gap-2 rounded-full bg-red-700 font-bold text-white"><Phone size={18}/>Telepon 110</a>
      </section>
      <a href="https://www.google.com/maps/search/kantor+polisi+terdekat" target="_blank" rel="noreferrer" className={`mt-4 flex items-center gap-4 ${cardClass}`}>
        <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-secondary"><MapPin size={23}/></span>
        <span className="flex-1"><span className="block font-bold">Cari kantor polisi terdekat</span><span className="block text-sm text-muted">Dibuka di Google Maps</span></span>
        <ExternalLink size={18} className="text-muted"/>
      </a>
    </AppShell>
  );
}
