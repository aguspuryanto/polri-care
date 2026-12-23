"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { iconButtonClass } from "@/components/app-shell";
import { UnreadBadge } from "@/components/bottom-nav";
import { useUnreadCount } from "@/lib/notifications";

export function HomeBell() {
  const unread = useUnreadCount();
  return <Link href="/notifikasi" className={iconButtonClass}><span className="sr-only">Notifikasi</span><span className="relative"><Bell size={25}/><UnreadBadge count={unread}/></span></Link>;
}
