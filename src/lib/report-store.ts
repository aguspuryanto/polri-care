"use client";

import { useSyncExternalStore } from "react";
import { mockReports } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import type { FollowUp, Report } from "@/types/report";

/**
 * Penyimpanan demo di localStorage perangkat. Ganti dengan Supabase saat backend aktif.
 * Lampiran tidak ikut disimpan, hanya jumlahnya.
 */
type State = { created: Report[]; extraInfo: Record<string, FollowUp[]>; showSamples: boolean };

const KEY = "polri-care-demo";
const initial: State = { created: [], extraInfo: {}, showSamples: true };
const listeners = new Set<() => void>();
let state: State | undefined;
let reports: Report[] = [];

function derive(next: State) {
  state = next;
  reports = [...next.created, ...(next.showSamples ? mockReports : [])].map((report) => ({
    ...report,
    followUps: [...(next.extraInfo[report.id] ?? []), ...report.followUps],
  }));
}

function load(): State {
  if (!state) {
    let saved: Partial<State> = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    } catch {}
    derive({ ...initial, ...saved });
  }
  return state!;
}

function update(next: State) {
  derive(next);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Penyimpanan penuh atau diblokir: data tetap ada sampai halaman dimuat ulang.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** null berarti data belum dimuat; tampilkan skeleton. */
export function useReports(): Report[] | null {
  return useSyncExternalStore(subscribe, () => (load(), reports), () => null);
}

export function useShowSamples() {
  return useSyncExternalStore(subscribe, () => load().showSamples, () => true);
}

export function setShowSamples(showSamples: boolean) {
  update({ ...load(), showSamples });
}

export function clearCreated() {
  update({ ...load(), created: [], extraInfo: {} });
}

export function createReport(input: Pick<Report, "title" | "category" | "location" | "description" | "attachmentCount" | "ongoing">): Report {
  const current = load();
  const now = new Date();
  const at = formatDateTime(now);
  const report: Report = {
    ...input,
    id: `demo-${now.getTime()}`,
    ticketNumber: `PC-${now.getFullYear()}-${String(mockReports.length + current.created.length + 1).padStart(4, "0")}`,
    status: "received",
    createdAt: at,
    stageTimes: [at],
    followUps: [{ at, actor: "Sistem", note: "Laporan diterima." }],
  };
  update({ ...current, created: [report, ...current.created] });
  return report;
}

export function addInfo(id: string, note: string) {
  const current = load();
  const entry = { at: formatDateTime(new Date()), actor: "Kamu", note };
  update({ ...current, extraInfo: { ...current.extraInfo, [id]: [entry, ...(current.extraInfo[id] ?? [])] } });
}

function subscribeOnline(listener: () => void) {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
}

export function useOnline() {
  return useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
}
