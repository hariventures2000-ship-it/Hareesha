"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A ring counts the page in, then folds down into the point inside the logo.
 * The head script sets data-intro once per session, so repeat visits skip it.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;
    const done = () => { html.dataset.intro = "done"; };
    const ring = root.current!.querySelector<HTMLElement>("[data-ring]")!;
    const num = root.current!.querySelector<HTMLElement>("[data-num]")!;
    const dot = document.querySelector("[data-logo-dot]")?.getBoundingClientRect();
    const r = ring.getBoundingClientRect();
    const n = { v: 0 };
    const tl = gsap.timeline({ onComplete: done });
    tl.fromTo("[data-arc]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.15, ease: "power2.inOut" }, 0)
      .to(n, { v: 100, duration: 1.15, ease: "power2.inOut", onUpdate: () => { num.textContent = String(Math.round(n.v)); } }, 0)
      .to(num, { opacity: 0, filter: "blur(8px)", duration: 0.2 }, 1.1)
      .to("[data-shade]", { opacity: 0, duration: 0.7, ease: "power2.inOut" }, 1.25);
    if (dot) tl.to(ring, { x: dot.left + dot.width / 2 - (r.left + r.width / 2), y: dot.top + dot.height / 2 - (r.top + r.height / 2), scale: dot.width / r.width, duration: 0.75, ease: "expo.inOut" }, 1.15)
      .to("[data-arc]", { strokeWidth: 50, attr: { r: 25 }, duration: 0.3 }, 1.55)
      .to(ring, { opacity: 0, duration: 0.15 }, 1.9);
    return done;
  }, { scope: root });
  return (
    <div ref={root} aria-hidden className="intro pointer-events-none fixed inset-0 z-[70]">
      <div data-shade className="absolute inset-0 bg-[#0d1715]" />
      <div data-ring className="absolute top-1/2 left-1/2 -mt-16 -ml-16 grid size-32 place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90 overflow-visible" fill="none"><circle cx="50" cy="50" r="48" stroke="#2a3b34" strokeWidth="1" opacity=".6" /><circle data-arc cx="50" cy="50" r="48" pathLength="1" strokeDasharray="1" strokeDashoffset="1" stroke="#d8ed80" strokeWidth="2.5" /></svg>
        <span data-num className="font-mono text-xl text-[#eff5f0] tabular-nums">0</span>
      </div>
    </div>
  );
}
