"use client";

import { useRef } from "react";
import { Camera, CircleAlert, LoaderCircle, Play, X } from "lucide-react";
import { MAX_FILES, MAX_VIDEO_SECONDS, prepareMedia } from "@/lib/media";

export type Media = { id: number; name: string; video: boolean; state: "preparing" | "ready" | "error"; url?: string; file?: File; error?: string };

let nextId = 0;

export function MediaPicker({ items, onChange, notice, onNotice }: {
  items: Media[];
  onChange: React.Dispatch<React.SetStateAction<Media[]>>;
  notice: string;
  onNotice: (notice: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);

  function add(files: File[]) {
    const accepted = files.slice(0, MAX_FILES - items.length);
    onNotice(files.length > accepted.length ? `Maksimal ${MAX_FILES} file. Sisanya tidak ditambahkan.` : "");
    const added = accepted.map((file) => ({ file, item: { id: nextId++, name: file.name, video: file.type.startsWith("video/"), state: "preparing" } satisfies Media }));
    onChange((current) => [...current, ...added.map(({ item }) => item)]);
    for (const { file, item } of added) {
      const settle = (patch: Partial<Media>) => onChange((current) => current.map((entry) => (entry.id === item.id ? { ...entry, ...patch } : entry)));
      prepareMedia(file).then(
        (ready) => settle({ state: "ready", file: ready, url: URL.createObjectURL(ready) }),
        (error: Error) => settle({ state: "error", error: error.message }),
      );
    }
  }

  function remove(item: Media) {
    if (item.url) URL.revokeObjectURL(item.url);
    onNotice("");
    onChange((current) => current.filter((entry) => entry.id !== item.id));
  }

  return (
    <fieldset>
      <legend className="font-bold">Lampiran (Opsional)</legend>
      <p className="mt-0.5 text-sm text-muted">Maks {MAX_FILES} file, video {MAX_VIDEO_SECONDS} detik</p>
      <ul className="mt-2 grid grid-cols-2 gap-2.5">
        {items.map((item) => (
          <li key={item.id} className="relative aspect-[4/3] overflow-hidden rounded-card bg-slate-200">
            {item.state === "preparing" && <span role="status" className="flex h-full flex-col items-center justify-center gap-1 text-xs font-semibold"><LoaderCircle size={22} className="animate-spin"/>Menyiapkan</span>}
            {item.state === "error" && <span role="alert" className="flex h-full flex-col justify-end gap-1 bg-red-100 p-2.5 text-xs leading-4 font-semibold text-red-800"><CircleAlert size={18}/>{item.error}</span>}
            {item.state === "ready" && (item.video
              ? <><video src={item.url} muted playsInline preload="metadata" aria-label={item.name} className="size-full object-cover"/><span aria-hidden className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full bg-ink/70 text-white"><Play size={18}/></span></>
              // eslint-disable-next-line @next/next/no-img-element -- pratinjau blob lokal
              : <img src={item.url} alt={item.name} className="size-full object-cover"/>)}
            <button type="button" aria-label={`Hapus ${item.name}`} onClick={() => remove(item)} className="absolute top-0 right-0 flex size-11 items-start justify-end p-1.5"><span className="flex size-7 items-center justify-center rounded-full bg-ink text-white"><X size={15}/></span></button>
          </li>
        ))}
        {items.length < MAX_FILES && (
          <li><button type="button" onClick={() => input.current?.click()} className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 rounded-card border-2 border-dashed border-blue-300 bg-tint text-sm leading-5 font-bold text-secondary"><Camera size={28} className="fill-current stroke-tint"/><span>Tambah<br/>Foto/Video</span></button></li>
        )}
      </ul>
      <input ref={input} type="file" accept="image/*,video/*" multiple hidden onChange={(event) => { add([...(event.target.files ?? [])]); event.target.value = ""; }}/>
      <p role="status" className="mt-2 text-sm font-semibold text-red-800 empty:hidden">{notice}</p>
    </fieldset>
  );
}
