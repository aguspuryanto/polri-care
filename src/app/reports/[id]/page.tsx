import { Disclaimer, PhoneFrame } from "@/components/app-shell";
import { ReportDetail } from "@/components/report-detail";

export default async function ReportDetailPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ dari?: string | string[] }>;
}) {
  const [{ id }, { dari }] = await Promise.all([params, searchParams]);
  return <PhoneFrame><ReportDetail id={id} back={dari === "petugas" ? "/officer" : "/status"}/><Disclaimer/></PhoneFrame>;
}
