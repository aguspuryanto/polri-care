"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell } from "lucide-react";
import { Sheet } from "@/components/sheet";
import { useReports } from "@/lib/report-store";

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const updates = (useReports() ?? []).filter((report) => report.followUps[0].actor !== "Kamu");
  return (
    <>
      <button type="button" aria-label="Notifikasi" onClick={() => setOpen(true)} className="flex size-11 items-center justify-center rounded-full bg-white text-primary shadow-soft"><Bell size={20}/></button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Notifikasi">
        {updates.length === 0 && <p className="pb-4 text-muted">Belum ada kabar baru.</p>}
        <ul className="divide-y divide-line">
          {updates.map((report) => (
            <li key={report.id}>
              <Link href={`/reports/${report.id}`} onClick={() => setOpen(false)} className="block py-3.5">
                <span className="block font-bold">{report.title}</span>
                <span className="mt-0.5 block text-sm leading-6">{report.followUps[0].note}</span>
                <span className="mt-0.5 block text-xs text-muted">{report.followUps[0].actor}, {report.followUps[0].at}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Sheet>
    </>
  );
}
