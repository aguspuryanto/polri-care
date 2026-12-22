"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="sheet mx-auto mt-auto mb-0 max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-white text-ink"
    >
      {open && (
        <div className="px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id={titleId} className="text-xl font-extrabold text-primary">{title}</h2>
            <button type="button" aria-label="Tutup" onClick={onClose} className="-mr-2 flex size-11 items-center justify-center rounded-full"><X size={22}/></button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
