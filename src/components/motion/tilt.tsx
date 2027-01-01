"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Leans toward the pointer and carries a soft light with it. Mouse only. */
export function Tilt({ children, className, max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP((_, safe) => {
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const el = ref.current!, card = el.firstElementChild as HTMLElement;
      gsap.set(card, { transformPerspective: 1100 });
      const o = { duration: 0.7, ease: "power3.out" };
      const rx = gsap.quickTo(card, "rotationX", o), ry = gsap.quickTo(card, "rotationY", o);
      const move = safe!((e: PointerEvent) => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        rx((0.5 - y) * max); ry((x - 0.5) * max * 1.4);
        el.style.setProperty("--lx", `${x * 100}%`); el.style.setProperty("--ly", `${y * 100}%`);
      }) as (e: PointerEvent) => void;
      const leave = () => { rx(0); ry(0); };
      el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });
  }, { scope: ref });
  return (
    <div ref={ref} className={cn("group/tilt", className)}>
      <div className="relative">{children}<span aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(26rem_circle_at_var(--lx,50%)_var(--ly,50%),rgb(255_255_255/0.28),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100" /></div>
    </div>
  );
}
