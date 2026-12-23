"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { Map, Marker } from "leaflet";

export type Point = { lat: number; lng: number };

/** Peta dimuat hanya setelah pengguna memilih lokasi, karena ubin peta diambil dari server OpenStreetMap. */
export function PinMap({ point, onMove }: { point: Point; onMove: (point: Point) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const instance = useRef<{ map: Map; marker: Marker } | null>(null);
  const latest = useRef({ point, onMove });

  useEffect(() => {
    latest.current = { point, onMove };
    instance.current?.marker.setLatLng(point);
    instance.current?.map.panTo(point);
  }, [point, onMove]);

  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then(({ default: L }) => {
      if (cancelled || !container.current) return;
      const start = latest.current.point;
      const map = L.map(container.current).setView(start, 16);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" }).addTo(map);
      const icon = L.divIcon({ className: "", iconSize: [36, 44], iconAnchor: [18, 43], html: '<svg width="36" height="44" viewBox="0 0 36 44"><path d="M18 43C9 31 3 25 3 17a15 15 0 0 1 30 0c0 8-6 14-15 26z" fill="#dc2626" stroke="#fff" stroke-width="2"/><circle cx="18" cy="17" r="6" fill="#fff"/></svg>' });
      const marker = L.marker(start, { icon, draggable: true, title: "Lokasi kejadian" }).addTo(map);
      marker.on("dragend", () => { const { lat, lng } = marker.getLatLng(); latest.current.onMove({ lat, lng }); });
      map.on("click", ({ latlng }) => latest.current.onMove({ lat: latlng.lat, lng: latlng.lng }));
      instance.current = { map, marker };
    });
    return () => {
      cancelled = true;
      instance.current?.map.remove();
      instance.current = null;
    };
  }, []);

  return <div ref={container} className="isolate h-44 w-full overflow-hidden rounded-card bg-slate-200"/>;
}

/** Ilustrasi sebelum lokasi dipilih. Tidak memuat ubin peta. */
export function MapPlaceholder() {
  return (
    <svg aria-hidden viewBox="0 0 400 176" preserveAspectRatio="xMidYMid slice" className="h-44 w-full rounded-card bg-[#eceff3]">
      <path d="M0 0h70l24 60-94 34zM300 96l100-30v110H272zM120 130l60-18 16 64h-70z" fill="#cfe8cd"/>
      <path d="M-10 104 410-10M-10 170 410 56M90-10l70 200M220-10l64 200M330-10l50 200M150 190 40 60" stroke="#fff" strokeWidth="9" fill="none"/>
    </svg>
  );
}
