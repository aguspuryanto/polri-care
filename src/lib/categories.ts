import { Ellipsis, Landmark, Package, ShieldCheck, Users, VenetianMask, type LucideIcon } from "lucide-react";
import type { ReportCategory } from "@/types/report";

export type Category = { name: ReportCategory; icon: LucideIcon; tone: string; solid?: boolean };

export const categories: Category[] = [
  { name: "Gangguan Keamanan", icon: ShieldCheck, tone: "bg-blue-100 text-secondary", solid: true },
  { name: "Kriminalitas", icon: VenetianMask, tone: "bg-slate-200 text-primary" },
  { name: "Kehilangan Barang", icon: Package, tone: "bg-orange-100 text-orange-500", solid: true },
  { name: "Fasilitas Umum", icon: Landmark, tone: "bg-sky-100 text-sky-600" },
  { name: "Ketertiban Masyarakat", icon: Users, tone: "bg-blue-100 text-secondary" },
  { name: "Lainnya", icon: Ellipsis, tone: "bg-tint text-secondary" },
];
