"use client";
import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(SplitText);
/** A paragraph that lights up word by word as it is read down the page. */
export function TextFill({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const s = SplitText.create(ref.current, { type: "words", aria: "none", tag: "span" });
      gsap.fromTo(s.words, { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 84%", end: "bottom 52%", scrub: 0.4 } });
      return () => s.revert();
    });
  }, { scope: ref });
  return <p ref={ref} data-still className={className}>{children}</p>;
}
