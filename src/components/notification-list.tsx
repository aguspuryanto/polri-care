"use client";

import Link from "next/link";
import { CalendarDays, Info, Megaphone } from "lucide-react";
import { ReportSkeleton } from "@/components/report-card";
import { useNotifications, type Notification } from "@/lib/notifications";
import { markRead } from "@/lib/report-store";
import { cn } from "@/lib/utils";

const looks: Record<Notification["kind"], { icon: typeof Info; tone: string; iconClass: string }> = {
  report: { icon: Megaphone, tone: "bg-blue-100 text-secondary", iconClass: "fill-current" },
  info: { icon: Info, tone: "bg-blue-100 text-secondary", iconClass: "fill-current stroke-white" },
  schedule: { icon: CalendarDays, tone: "bg-orange-100 text-orange-600", iconClass: "" },
};

export function NotificationList() {
  const items = useNotifications();
  if (!items) return <ReportSkeleton/>;
  return (
    <>
      <ul className="-mx-2">
        {items.map(({ id, kind, title, body, at, href, unread }) => {
          const { icon: Icon, tone, iconClass } = looks[kind];
          return (
            <li key={id}>
              <Link href={href} onClick={() => markRead([id])} className={cn("mb-2 flex gap-3.5 border px-3 py-4", unread ? "rounded-card border-line shadow-soft" : "border-transparent border-b-line")}>
                <span aria-hidden className={cn("flex size-11 shrink-0 items-center justify-center rounded-full", tone)}><Icon size={24} className={iconClass}/></span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3"><span className="font-bold">{title}</span>{unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-danger"><span className="sr-only">Belum dibaca</span></span>}</span>
                  <span className="mt-1 block leading-6 break-words text-muted">{body}</span>
                  <span className="mt-1 block text-xs text-muted">{at}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {items.some((item) => item.unread) && <button type="button" onClick={() => markRead(items.map((item) => item.id))} className="mt-3 min-h-12 w-full font-bold text-secondary">Tandai semua dibaca</button>}
    </>
  );
}
