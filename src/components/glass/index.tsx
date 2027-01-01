"use client";
/** Glass is reserved for things that float above content: navigation, hero controls, overlays and dialogs. */
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GlassButton(props: Omit<ComponentProps<typeof Button>, "variant">) {
  return <Button variant="glass" {...props} />;
}
export function GlassButtonLink(props: Omit<ComponentProps<typeof ButtonLink>, "variant">) {
  return <ButtonLink variant="glass" {...props} />;
}

export function GlassPanel({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("glass rounded-3xl", className)} {...p} />;
}

export function GlassFloatingCard({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("glass rounded-2xl px-4 py-3", className)} {...p} />;
}

/** The frosted bar behind the navigation. Transparent until `solid`. */
export function GlassNavbar({ solid, className, children }: { solid: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative rounded-full", className)}>
      <div aria-hidden className={cn("glass absolute inset-0 rounded-full transition-opacity duration-500", solid ? "opacity-100" : "opacity-0")} />
      <div className="relative">{children}</div>
    </div>
  );
}

export function GlassPopover({ label, trigger, children, className }: {
  label: string; trigger: ReactNode; className?: string; children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const wrap = root.current, button = btn.current;
    document.addEventListener("pointerdown", down); document.addEventListener("keydown", key);
    return () => {
      if (wrap?.contains(document.activeElement)) button?.focus();
      document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open]);
  return (
    <div ref={root} className="relative" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button ref={btn} type="button" aria-label={label} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}
        className="grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/8">
        {trigger}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id={id} initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18 }} className={cn("absolute top-full right-0 z-50 mt-3 origin-top-right", className)}>
            <div className="glass rounded-2xl !bg-surface/90 p-1.5">{children(() => setOpen(false))}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Native <dialog>: focus trapping, Escape and inert background come from the browser. */
export function GlassModal({ open, onClose, title, children, className }: {
  open: boolean; onClose: () => void; title: string; children: ReactNode; className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}
      className={cn("glass m-auto max-h-[88svh] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-3xl !bg-surface/85 p-0 text-foreground backdrop:bg-black/50 backdrop:backdrop-blur-[3px]", className)}>
      <div className="p-5 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id={id} className="t-title">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mt-1.5 -mr-1.5 grid size-11 shrink-0 place-items-center rounded-full hover:bg-foreground/8"><X size={20} /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
