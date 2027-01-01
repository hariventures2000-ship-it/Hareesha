import { PencilLine } from "lucide-react";
/** Marks information the company still has to supply. Never styled to look like real content. */
export function Placeholder({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-control px-2 py-0.5 text-[0.9375rem] text-soft">
      <PencilLine size={13} aria-hidden />{children}
    </span>
  );
}
