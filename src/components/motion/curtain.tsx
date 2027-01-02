"use client";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Between pages, a lime sheet lifts away and the new page rises behind it. */
export function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const before = useRef(path);
  useGSAP(() => {
    if (before.current === path) return;
    before.current = path;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline()
      .set(ref.current, { autoAlpha: 1 })
      .fromTo("[data-sheet]", { clipPath: "ellipse(130% 130% at 50% 0%)" }, { clipPath: "ellipse(130% 0% at 50% 0%)", duration: 0.85, ease: "expo.inOut", stagger: { each: 0.09, from: "end" } })
      .set(ref.current, { autoAlpha: 0 });
  }, { dependencies: [path], scope: ref });
  return <div ref={ref} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[55]"><div data-sheet className="absolute inset-0 bg-brand" /><div data-sheet className="absolute inset-0 bg-accent" /></div>;
}
