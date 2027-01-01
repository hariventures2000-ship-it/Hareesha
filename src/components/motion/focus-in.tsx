"use client";
import { usePathname } from "next/navigation";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(SplitText);

/**
 * House arrival: things come in out of focus and settle.
 * Headings resolve word by word; blocks below them follow as one piece.
 * Anything already on screen, or opted out with data-still, is left alone.
 */
export function FocusIn() {
  const path = usePathname();
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const main = document.getElementById("main")!;
      const free = (e: Element) => !e.closest("[data-still]");
      const headings = [...main.querySelectorAll<HTMLElement>(".t-section, .t-page")].filter(free);
      const blocks = [...main.querySelectorAll<HTMLElement>("section .wrap > *, section .wrap > * > [data-settle]")]
        .filter((e) => free(e) && !e.matches(".sr-only") && !headings.some((h) => e === h || e.contains(h)));
      const splits: SplitText[] = [];

      const showHeading = (h: HTMLElement) => {
        const s = SplitText.create(h, { type: "words", aria: "none" });
        splits.push(s);
        gsap.set(h, { opacity: 1 });
        gsap.from(s.words, { opacity: 0, yPercent: 45, filter: "blur(14px)", duration: 1.05, ease: "expo.out", stagger: 0.055, onComplete: () => { s.revert(); gsap.set(h, { clearProps: "opacity" }); } });
      };
      const showBlock = (b: HTMLElement) =>
        gsap.to(b, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.15, ease: "expo.out", delay: 0.08, clearProps: "opacity,transform,filter,translate,rotate,scale" });

      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        // Skipped over (anchor link, End key, fast scroll): show it without a performance.
        if (e.boundingClientRect.bottom < 0) { gsap.set(el, { clearProps: "opacity,transform,filter,translate,rotate,scale" }); return; }
        if (headings.includes(el)) showHeading(el); else showBlock(el);
      }), { rootMargin: "1000000px 0px -11% 0px" });

      const below = (e: Element) => e.getBoundingClientRect().top > innerHeight * 0.9;
      headings.forEach((h) => { if (below(h)) { gsap.set(h, { opacity: 0 }); io.observe(h); } else if (h.tagName === "H1") showHeading(h); });
      blocks.filter(below).forEach((b) => { gsap.set(b, { opacity: 0, y: 54, scale: 0.975, filter: "blur(12px)" }); io.observe(b); });
      return () => { io.disconnect(); splits.forEach((s) => s.revert()); };
    });
  }, { dependencies: [path], revertOnUpdate: true });
  return null;
}
