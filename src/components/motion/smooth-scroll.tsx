"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Weighted wheel scrolling for mouse users. Touch, keyboard and reduced motion keep native scrolling. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const l = new Lenis({ lerp: 0.11, autoToggle: true, allowNestedScroll: true, stopInertiaOnNavigate: true, prevent: () => !!document.querySelector("dialog[open]") });
      const raf = (t: number) => l.raf(t * 1000);
      l.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      lenis.current = l;
      return () => { gsap.ticker.remove(raf); l.destroy(); lenis.current = null; };
    });
    return () => mm.revert();
  }, []);
  useEffect(() => { lenis.current?.resize(); }, [path]);
  return null;
}
