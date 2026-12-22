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
      const icon = L.divIcon({ className: "", iconSize: [28, 28], iconAnchor: [14, 14], html: '<span style="display:block;width:28px;height:28px;border-radius:50%;background:#2563eb;border:5px solid #fff;box-shadow:0 2px 8px rgb(0 0 0/.4)"></span>' });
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

  return <div ref={container} className="isolate h-48 w-full overflow-hidden rounded-2xl bg-slate-200"/>;
}
