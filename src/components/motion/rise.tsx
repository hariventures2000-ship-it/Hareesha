"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Stands up out of the page as it is scrolled into view. */
export function Rise({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ref.current!.firstElementChild, { rotationX: 32, scale: 0.86, y: 70, transformPerspective: 1400, transformOrigin: "50% 0%", ease: "power1.out", scrollTrigger: { trigger: ref.current, start: "top 100%", end: "top 40%", scrub: 0.4 } });
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
