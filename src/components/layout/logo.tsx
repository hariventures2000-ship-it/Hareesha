import { cn } from "@/lib/utils";
/** An H held together by a single point: the idea that links concept and product. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M2 2h5.500v20H2zM16.500 2H22v20h-5.500z" fill="currentColor" />
      <circle data-logo-dot cx="12" cy="12" r="3.100" fill="var(--seed)" />
    </svg>
  );
}
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display text-[1.1875rem] font-semibold tracking-[0.02em]", className)}>
      <Mark className="size-5.5" />HAREESHA
    </span>
  );
}
