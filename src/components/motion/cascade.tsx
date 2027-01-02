"use client";
import { Children, useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Cards that pile up as you scroll: each one lands on the last, which sinks back. */
export function Cascade({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      items.forEach((el, i) => {
        const card = el.firstElementChild as HTMLElement;
        gsap.from(card, { rotationX: -16, yPercent: 12, transformPerspective: 1300, transformOrigin: "50% 100%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.5 } });
        if (items[i + 1]) gsap.to(el, { scale: 0.93 - (items.length - i) * 0.006, ease: "none", scrollTrigger: { trigger: items[i + 1], start: "top 85%", end: "top 20%", scrub: true } });
      });
    });
  }, { scope: root });
  return (
    <ul ref={root} data-still className={cn("space-y-5", className)}>
      {Children.toArray(children).map((c, i) => <li key={i} data-card className="sticky origin-top motion-reduce:static" style={{ top: `calc(6.5rem + ${i * 0.9}rem)` }}>{c}</li>)}
    </ul>
  );
}
const tones = ["bg-surface border border-border text-foreground", "bg-brand text-on-brand", "bg-accent text-on-accent", "bg-foreground text-background"];
export function CascadeCard({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return <div className={cn("grid min-h-[min(25rem,58svh)] content-between gap-8 rounded-[1.75rem] p-6 shadow-[0_-18px_50px_-30px_rgb(13_23_21/0.55)] sm:p-10 lg:p-14", tones[i % tones.length], className)}>{children}</div>;
}
