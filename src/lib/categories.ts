import { Construction, Fingerprint, Megaphone, MessageCircle, ShieldAlert, Wallet, type LucideIcon } from "lucide-react";
import type { ReportCategory } from "@/types/report";

export const categories: { name: ReportCategory; example: string; icon: LucideIcon }[] = [
  { name: "Gangguan Keamanan", example: "Keributan, ancaman", icon: ShieldAlert },
  { name: "Kriminalitas", example: "Pencurian, penipuan", icon: Fingerprint },
  { name: "Kehilangan Barang", example: "HP, dompet, dokumen", icon: Wallet },
  { name: "Fasilitas Umum", example: "Vandalisme, kerusakan", icon: Construction },
  { name: "Ketertiban Masyarakat", example: "Gangguan di lingkungan", icon: Megaphone },
  { name: "Lainnya", example: "Aspirasi dan pengaduan", icon: MessageCircle },
];
