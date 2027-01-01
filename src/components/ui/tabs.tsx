"use client";
import { motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Accessible tabs with arrow-key movement and a sliding indicator. */
export function Tabs({ label, items, className, panelClassName, initial = 0, glass }: {
  label: string; items: { label: string; content: ReactNode }[]; className?: string; panelClassName?: string; initial?: number; glass?: boolean;
}) {
  const [at, setAt] = useState(initial);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const key = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1, Home: -at, End: items.length - 1 - at }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    const n = (at + d + items.length) % items.length;
    setAt(n); (list.current?.children[n] as HTMLElement)?.focus();
  };
  return (
    <div>
      <div ref={list} role="tablist" aria-label={label} onKeyDown={key} className={cn("inline-flex max-w-full overflow-x-auto rounded-full p-1", glass ? "glass" : "border border-border bg-surface", className)}>
        {items.map((t, i) => (
          <button key={t.label} role="tab" type="button" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={at === i} tabIndex={at === i ? 0 : -1} onClick={() => setAt(i)}
            className={cn("relative h-11 shrink-0 rounded-full px-4 text-[0.9688rem] whitespace-nowrap transition-colors sm:px-5", at === i ? "text-on-brand" : "text-soft hover:text-foreground")}>
            {at === i && <motion.span layoutId={`${id}pill`} aria-hidden className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}p${at}`} aria-labelledby={`${id}t${at}`} className={panelClassName}>{items[at].content}</div>
    </div>
  );
}
