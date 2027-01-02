"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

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
      lenis.current = l; setLenis(l);
      return () => { gsap.ticker.remove(raf); l.destroy(); lenis.current = null; setLenis(null); };
    });
    return () => mm.revert();
  }, []);
  // Anything that changes the page's height (a demo, a filter, a late font) moves every scroll position below it.
  useEffect(() => {
    lenis.current?.resize();
    const page = document.getElementById("page")!;
    let h = page.offsetHeight, t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => { if (Math.abs(page.offsetHeight - h) < 2) return; h = page.offsetHeight; clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200); });
    ro.observe(page);
    return () => { clearTimeout(t); ro.disconnect(); };
  }, [path]);
  return null;
}
