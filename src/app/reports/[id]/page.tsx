import { AppShell } from "@/components/app-shell";
import { ReportDetail } from "@/components/report-detail";

export default async function ReportDetailPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ dari?: string | string[] }>;
}) {
  const [{ id }, { dari }] = await Promise.all([params, searchParams]);
  return <AppShell title="Status laporan" back={dari === "petugas" ? "/officer" : "/status"}><ReportDetail id={id}/></AppShell>;
}
