"use client";

import { WifiOff } from "lucide-react";
import { useOnline } from "@/lib/report-store";

export function OfflineBanner() {
  const online = useOnline();
  return (
    <div role="status">
      {!online && <p className="flex items-center gap-2 bg-warning px-5 py-2.5 text-sm font-semibold"><WifiOff size={17} className="shrink-0"/>Kamu sedang offline. Laporan bisa dikirim setelah tersambung.</p>}
    </div>
  );
}
