import { Backpack, Construction, Fingerprint, Megaphone, MessageCircle, ShieldAlert, type LucideIcon } from "lucide-react";
import type { ReportCategory } from "@/types/report";

export type Category = { name: ReportCategory; example: string; icon: LucideIcon; tone: string };

export const mainCategories: Category[] = [
  { name: "Gangguan Keamanan", example: "Lapor keributan, bahaya", icon: ShieldAlert, tone: "bg-blue-100 text-blue-800" },
  { name: "Fasilitas Umum", example: "Jalan rusak, lampu mati", icon: Construction, tone: "bg-amber-100 text-amber-900" },
  { name: "Kehilangan Barang", example: "HP, dompet, dokumen", icon: Backpack, tone: "bg-accent text-primary" },
];

export const otherCategories: Category[] = [
  { name: "Kriminalitas", example: "Pencurian, penipuan", icon: Fingerprint, tone: "bg-slate-100 text-primary" },
  { name: "Ketertiban Masyarakat", example: "Gangguan di lingkungan", icon: Megaphone, tone: "bg-slate-100 text-primary" },
  { name: "Lainnya", example: "Aspirasi dan pengaduan", icon: MessageCircle, tone: "bg-slate-100 text-primary" },
];

export const categories = [...mainCategories, ...otherCategories];
