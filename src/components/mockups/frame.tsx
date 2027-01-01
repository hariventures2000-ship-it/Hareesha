import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A fixed-size design that scales with its container. `w`/`h` are design pixels. */
export function Mock({ w, h, label, className, children }: { w: number; h: number; label: string; className?: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className={cn("mock w-full", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <div aria-hidden className="mock-in" style={{ "--mock-w": w } as CSSProperties}>{children}</div>
    </div>
  );
}
export function Browser({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-[#26332f] shadow-[0_40px_80px_-36px_rgb(13_23_21/0.55)] ring-1 ring-black/10 sm:rounded-2xl", className)}>
      <div aria-hidden className="flex h-5 items-center gap-1.5 px-3 sm:h-7">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-white/25 sm:size-2" />)}</div>
      {children}
    </div>
  );
}
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[13%/6.4%] bg-[#0f1a17] p-[2.6%] shadow-[0_40px_70px_-28px_rgb(13_23_21/0.6)] ring-1 ring-white/10", className)}>
      <div className="overflow-hidden rounded-[11.5%/5.5%]">{children}</div>
    </div>
  );
}
