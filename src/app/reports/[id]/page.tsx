import { Check } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusTrack } from "@/components/status-track";
import { mockReports } from "@/lib/mock-data";
import { cn, statusFlow, statusHeadlines, statusStep } from "@/lib/utils";

const steps: Record<(typeof statusFlow)[number], [title: string, detail: string]> = {
  submitted: ["Terkirim", "Laporan tercatat di sistem."],
  received: ["Diterima", "Nomor tiket dibuat."],
  verification: ["Dicek petugas", "Kelengkapan dan kebenaran info diperiksa."],
  assigned: ["Petugas ditunjuk", "Laporan diteruskan ke unit terkait."],
  in_progress: ["Ditangani", "Petugas melakukan tindak lanjut."],
  resolved: ["Ditindaklanjuti", "Hasil penanganan dicatat."],
  closed: ["Selesai", "Laporan ditutup."],
};

export default async function ReportDetailPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ dari?: string | string[] }>;
}) {
  const [{ id }, { dari }] = await Promise.all([params, searchParams]);
  const report = mockReports.find((item) => item.id === id) ?? mockReports[0];
  const current = statusStep(report.status);

  return (
    <AppShell back={dari === "petugas" ? "/officer" : "/"}>
      <p className="text-sm font-semibold text-ink-soft">{report.ticketNumber}</p>
      <h1 className="mt-1 font-display text-4xl leading-none font-extrabold tracking-tight">{statusHeadlines[report.status]}</h1>
      <div className="mt-6"><StatusTrack status={report.status}/></div>

      <ol className="mt-8">
        {statusFlow.map((key, index) => {
          const [title, detail] = steps[key];
          const done = index < current || report.status === "closed";
          const active = index === current && !done;
          return (
            <li key={key} aria-current={active ? "step" : undefined} className="relative flex gap-4 pb-5 last:pb-0">
              {index < statusFlow.length - 1 && <span aria-hidden className={cn("absolute top-7 bottom-0 left-[13px] w-0.5", done ? "bg-ink" : "bg-line")}/>}
              <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full", done && "bg-ink text-white", active && "border-[7px] border-ink bg-tape", !done && !active && "border-2 border-line bg-white")}>
                {done && <Check size={16} strokeWidth={3}/>}
              </span>
              <div className={cn("pt-0.5", !done && !active && "text-ink-soft")}>
                <p className={active ? "font-bold" : "font-semibold"}>{title}<span className="sr-only">{done ? " (sudah)" : active ? " (sekarang)" : " (belum)"}</span></p>
                {active && <p className="mt-0.5 text-sm leading-6 text-ink-soft">{detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <section className="mt-8 rounded-3xl bg-sky p-5">
        <h2 className="font-display text-xl leading-tight font-bold">{report.title}</h2>
        <p className="mt-2 leading-7">{report.description}</p>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-sky-deep pt-4 text-sm">
          <dt>Kategori</dt><dd className="font-semibold">{report.category}</dd>
          <dt>Lokasi</dt><dd className="font-semibold">{report.location}</dd>
          <dt>Dibuat</dt><dd className="font-semibold">{report.createdAt}</dd>
        </dl>
      </section>
    </AppShell>
  );
}
