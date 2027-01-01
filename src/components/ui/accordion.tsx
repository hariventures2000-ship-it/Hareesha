import { Plus } from "lucide-react";
export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-border">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-border">
          <summary className="flex list-none items-center justify-between gap-6 py-6 font-display text-xl tracking-tight [&::-webkit-details-marker]:hidden">
            {f.q}<Plus aria-hidden className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" size={22} />
          </summary>
          <p className="max-w-[62ch] pb-7 text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
