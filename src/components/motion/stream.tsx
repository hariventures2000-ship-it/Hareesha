"use client";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * One line of light that runs the length of the page. It keeps to the margins
 * and only crosses where one section meets the next, so it never sits under text.
 */
export function Stream({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const el = root.current!;
      const svg = el.querySelector<SVGSVGElement>(":scope > svg")!;
      const [glow, line] = svg.querySelectorAll<SVGPathElement>("path");
      const grad = svg.querySelector("linearGradient")!;
      const head = el.querySelector<HTMLElement>(":scope > [data-head]")!;
      let samples: [number, number][] = [], length = 0, at = 0, drawn = -1, lastHeight = 0;

      const measure = () => {
        const box = el.getBoundingClientRect(), W = box.width, H = box.height;
        lastHeight = H;
        const edge = Math.max(12, Math.min(W * 0.016, 28)), R = 44;
        const sections = [...el.querySelectorAll<HTMLElement>(":scope > section")];
        const tops = sections.map((s) => s.getBoundingClientRect().top - box.top);
        let x = W - edge, d = `M${x} ${tops[1] - 130}`;
        for (let i = 1; i < sections.length; i++) {
          const y = tops[i], last = i === sections.length - 1;
          const to = last ? W / 2 : x > W / 2 ? edge : W - edge, s = Math.sign(to - x);
          d += ` V${y - R} Q${x} ${y} ${x + s * R} ${y}` + (last ? ` H${to}` : ` H${to - s * R} Q${to} ${y} ${to} ${y + R}`);
          x = to;
        }
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        [glow, line].forEach((p) => p.setAttribute("d", d));
        length = line.getTotalLength();
        // Lime over dark sections, deep green over light ones.
        const dark = document.documentElement.dataset.theme === "dark";
        grad.setAttribute("y2", String(H));
        grad.innerHTML = sections.map((s, i) => { const c = dark || s.classList.contains("on-dark") ? "#d8ed80" : "#17675d"; return `<stop offset="${tops[i] / H}" stop-color="${c}"/><stop offset="${(tops[i + 1] ?? H) / H}" stop-color="${c}"/>`; }).join("");
        const n = Math.ceil(length / 24);
        samples = Array.from({ length: n + 1 }, (_, i) => { const l = (length * i) / n; return [line.getPointAtLength(l).y, l]; });
        [glow, line].forEach((p) => { p.style.strokeDasharray = `${length} ${length}`; });
        drawn = -1;
      };
      const target = () => {
        const y = innerHeight * 0.62 - el.getBoundingClientRect().top;
        let lo = 0, hi = samples.length - 1;
        while (lo < hi) { const m = (lo + hi + 1) >> 1; if (samples[m][0] <= y) lo = m; else hi = m - 1; }
        return samples[lo]?.[1] ?? 0;
      };
      const tick = () => {
        if (!length) return;
        at += (target() - at) * 0.09;
        if (Math.abs(at - drawn) < 0.4) return;
        drawn = at;
        const p = line.getPointAtLength(at);
        [glow, line].forEach((q) => { q.style.strokeDashoffset = String(length - at); });
        head.style.transform = `translate(${p.x}px, ${p.y}px)`;
      };
      measure(); at = target();
      const ro = new ResizeObserver(() => { if (Math.abs(el.offsetHeight - lastHeight) > 2) { measure(); ScrollTrigger.refresh(); } });
      ro.observe(el);
      addEventListener("resize", measure);
      const mo = new MutationObserver(measure);
      mo.observe(document.documentElement, { attributeFilter: ["data-theme"] });
      gsap.ticker.add(tick);
      return () => { gsap.ticker.remove(tick); ro.disconnect(); mo.disconnect(); removeEventListener("resize", measure); };
    });
  }, { scope: root });
  return (
    <div ref={root} data-stream className="relative isolate">
      {children}
      <svg aria-hidden preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full md:block motion-reduce:!hidden" fill="none" strokeLinecap="round">
        <defs><linearGradient id="stream-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1" /></defs>
        <path stroke="url(#stream-g)" strokeWidth="9" opacity=".14" /><path stroke="url(#stream-g)" strokeWidth="1.75" />
      </svg>
      <div data-head aria-hidden className="pointer-events-none absolute top-0 left-0 z-[1] hidden md:block motion-reduce:!hidden"><span className="absolute -top-[5px] -left-[5px] size-2.5 rounded-full bg-accent shadow-[0_0_0_5px_rgb(216_237_128/0.25),0_0_26px_6px_rgb(216_237_128/0.5)]" /></div>
    </div>
  );
}
