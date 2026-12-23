import { Check } from "lucide-react";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";
import type { ReportCategory } from "@/types/report";

export function CategoryPicker({ value, onChange }: { value?: ReportCategory; onChange: (category: ReportCategory) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 text-lg font-bold">Pilih Kategori Laporan</legend>
      <div className="space-y-2">
        {categories.map(({ name }) => (
          <label key={name} className={cn("relative flex min-h-15 cursor-pointer items-center gap-4 rounded-card border px-4 py-2 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary", value === name ? "border-blue-300 bg-tint font-medium" : "border-line bg-white")}>
            <CategoryIcon category={name} size={40}/>
            <span className="flex-1">{name}</span>
            <input type="radio" name="kategori" value={name} checked={value === name} onChange={() => onChange(name)} className="sr-only"/>
            <span aria-hidden className={cn("flex size-6 items-center justify-center rounded-full", value === name ? "bg-secondary text-white" : "border-2 border-slate-400")}>{value === name && <Check size={15} strokeWidth={3.5}/>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CategoryIcon({ category, size = 48 }: { category: ReportCategory; size?: number }) {
  const { icon: Icon, tone, solid } = categories.find((item) => item.name === category)!;
  return <span aria-hidden style={{ width: size, height: size }} className={cn("flex shrink-0 items-center justify-center rounded-full", tone)}><Icon size={size * 0.6} className={cn(solid && "fill-current stroke-white")}/></span>;
}
