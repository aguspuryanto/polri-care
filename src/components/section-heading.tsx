export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      {description && <p className="mt-1 text-sm leading-6 text-ink-soft">{description}</p>}
    </div>
  );
}
