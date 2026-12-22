import { PhoneFrame } from "@/components/app-shell";
import { ReportForm } from "@/components/report-form";
import { categories } from "@/lib/categories";

export default async function NewReportPage({ searchParams }: { searchParams: Promise<{ kategori?: string | string[] }> }) {
  const { kategori } = await searchParams;
  const initialCategory = categories.find((item) => item.name === kategori)?.name;
  return <PhoneFrame><ReportForm initialCategory={initialCategory}/></PhoneFrame>;
}
