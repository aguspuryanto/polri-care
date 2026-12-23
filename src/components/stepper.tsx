import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Jenis", "Detail", "Lampiran", "Konfirmasi"];

/** `current` dihitung dari 1. */
export function Stepper({ current }: { current: number }) {
  return (
    <ol aria-label="Langkah pelaporan" className="mb-6 flex">
      {steps.map((name, index) => {
        const done = index + 1 < current;
        const active = index + 1 === current;
        return (
          <li key={name} aria-current={active ? "step" : undefined} className="relative flex flex-1 flex-col items-center gap-1.5">
            {index > 0 && <span aria-hidden className={cn("absolute top-[17px] right-[calc(50%+22px)] left-[calc(-50%+22px)] h-0.5 rounded-full", index < current ? "bg-secondary" : "bg-line")}/>}
            <span className={cn("flex size-9 items-center justify-center rounded-full font-bold", done || active ? "bg-secondary text-white" : "bg-[#d5def0] text-muted")}>{done ? <Check size={18} strokeWidth={3} aria-label="Selesai"/> : index + 1}</span>
            <span className={cn("text-xs", active ? "font-bold text-secondary" : "text-muted")}>{name}</span>
          </li>
        );
      })}
    </ol>
  );
}
