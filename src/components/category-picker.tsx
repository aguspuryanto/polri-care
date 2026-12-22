import { categories, mainCategories, otherCategories } from "@/lib/categories";
import type { ReportCategory } from "@/types/report";

export function CategoryPicker({ onPick }: { onPick: (category: ReportCategory) => void }) {
  return (
    <>
      <ul className="space-y-2.5">
        {mainCategories.map(({ name, example, icon: Icon, tone }) => (
          <li key={name}>
            <button type="button" onClick={() => onPick(name)} className="flex w-full items-center gap-4 rounded-card border border-line bg-white p-4 text-left transition active:scale-[0.98]">
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}><Icon size={24}/></span>
              <span><span className="block font-bold">{name}</span><span className="block text-sm text-muted">{example}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm font-semibold">Tidak ada yang cocok?</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {otherCategories.map(({ name, icon: Icon }) => (
          <li key={name}>
            <button type="button" onClick={() => onPick(name)} className="flex min-h-11 items-center gap-2 rounded-full bg-slate-100 px-4 text-sm font-semibold text-primary"><Icon size={17}/>{name}</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export function CategoryIcon({ category, size = 48 }: { category: ReportCategory; size?: number }) {
  const { icon: Icon, tone } = categories.find((item) => item.name === category)!;
  return <span style={{ width: size, height: size }} className={`flex shrink-0 items-center justify-center rounded-2xl ${tone}`}><Icon size={size / 2}/></span>;
}
