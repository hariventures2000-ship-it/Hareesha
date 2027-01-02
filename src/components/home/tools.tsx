"use client";
import { useRef, useState } from "react";
import { AppWindow, Bot, ChartNoAxesCombined, Cloud, CreditCard, Cpu, Database, MapPin, MessagesSquare, Plug, Smartphone, Workflow } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/* Kinds of work, not product names: the right tool is chosen per project. */
const nodes = [
  ["Websites", AppWindow], ["Mobile apps", Smartphone], ["Databases", Database], ["Payments", CreditCard], ["AI", Bot], ["Cloud", Cloud],
  ["Automation", Workflow], ["Devices", Cpu], ["Maps", MapPin], ["Messaging", MessagesSquare], ["Analytics", ChartNoAxesCombined], ["Your systems", Plug],
] as const;
const builds: Record<string, number[]> = { "A website": [0, 2, 5, 10], "A mobile app": [1, 2, 3, 5, 9], "An online store": [0, 2, 3, 5, 9, 10], "Internal software": [0, 2, 4, 5, 6, 10, 11], "Something new": nodes.map((_, i) => i) };

/** Everything a product might need, in orbit around it. Scrolling turns it; choosing a build draws the connections. */
export function Tools() {
  const root = useRef<HTMLElement>(null);
  const [build, setBuild] = useState("An online store");
  const lit = builds[build];

  useGSAP(() => {
    const field = root.current!.querySelector<HTMLElement>("[data-orbit]")!;
    const items = gsap.utils.toArray<HTMLElement>("[data-node]", field), lines = gsap.utils.toArray<SVGLineElement>("[data-beam]", field);
    const spin = { a: 0.35, open: 1 };
    const place = () => {
      const W = field.clientWidth, H = field.clientHeight, small = W < 640;
      items.forEach((el, i) => {
        const outer = i % 2, k = Math.floor(i / 2), a = (k / 6) * Math.PI * 2 + (outer ? 0.52 : 0) + spin.a * (outer ? 1 : -1.25);
        const rx = W * (outer ? 0.41 : 0.25) * spin.open, ry = H * (outer ? 0.44 : 0.25) * spin.open, tilt = outer ? -0.1 : 0.16;
        // Phones: two bowed columns that drift, so labels never meet
        if (small) {
          const side = outer ? 1 : -1, row = k - 2.5, sx = side * W * (0.33 - Math.abs(row) * 0.03) * spin.open, sy = (row * H * 0.165 + Math.sin(spin.a * 2.4 + k) * 9 * side) * spin.open;
          el.style.transform = `translate(-50%,-50%) translate(${sx}px,${sy}px)`; el.style.zIndex = "12";
          lines[i].setAttribute("x2", String(50 + (sx / W) * 100)); lines[i].setAttribute("y2", String(50 + (sy / H) * 100));
          return;
        }
        const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry, x = ex * Math.cos(tilt) - ey * Math.sin(tilt), y = ex * Math.sin(tilt) * (H / W) + ey * Math.cos(tilt), depth = (Math.sin(a) + 1) / 2;
        el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${0.84 + depth * 0.24})`; el.style.zIndex = String(Math.round(depth * 10) + (depth > 0.5 ? 12 : 0));
        lines[i].setAttribute("x2", String(50 + (x / W) * 100)); lines[i].setAttribute("y2", String(50 + (y / H) * 100));
      });
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(field);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(spin, { a: 2.1, ease: "none", onUpdate: place, scrollTrigger: { trigger: field, start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.from(spin, { open: 0.05, ease: "power2.out", onUpdate: place, scrollTrigger: { trigger: field, start: "top 95%", end: "top 25%", scrub: 0.6 } });
    });
    return () => ro.disconnect();
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="tools" className="section overflow-hidden border-t border-border">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="tools" className="t-section max-w-[12ch]">Any tool the job needs.</h2>
          <p className="t-lead max-w-[46ch] lg:justify-self-end">We are not tied to one toolkit. We work across languages, frameworks, clouds and services, and choose what suits your product, your team and your budget.</p>
        </div>
        <div role="group" aria-label="What you want to build" className="mt-10 flex flex-wrap gap-2">
          {Object.keys(builds).map((b) => <button key={b} type="button" aria-pressed={build === b} onClick={() => setBuild(b)} className={cn("h-11 rounded-full border px-4.5 text-[0.9688rem] transition-colors", build === b ? "border-brand bg-brand text-on-brand" : "border-control hover:border-foreground")}>{b}</button>)}
        </div>
        <div data-still data-orbit className="relative mt-8 h-[34rem] sm:h-[38rem] lg:h-[44rem]">
          <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible max-sm:[&_g]:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            <g className="stroke-border" strokeWidth="1"><ellipse cx="50" cy="50" rx="25" ry="25" transform="rotate(7 50 50)" vectorEffect="non-scaling-stroke" /><ellipse cx="50" cy="50" rx="41" ry="44" transform="rotate(-5 50 50)" vectorEffect="non-scaling-stroke" /></g>
            {nodes.map(([n], i) => <line key={n} data-beam x1="50" y1="50" x2="50" y2="50" vectorEffect="non-scaling-stroke" strokeWidth="2" className={cn("stroke-brand transition-opacity duration-700", lit.includes(i) ? "opacity-70" : "opacity-0")} />)}
          </svg>
          <div className="absolute top-1/2 left-1/2 z-[11] grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-center font-display text-lg leading-tight font-medium tracking-tight text-on-accent shadow-[0_0_0_14px_rgb(216_237_128/0.2),0_0_90px_10px_rgb(216_237_128/0.28)] sm:size-44 sm:text-2xl">Your<br />product</div>
          <ul>{nodes.map(([n, Icon], i) => { const on = lit.includes(i); return (
            <li key={n} data-node className="absolute top-1/2 left-1/2">
              <span className={cn("flex items-center gap-2.5 rounded-full border px-2.5 py-1.5 text-[0.8125rem] whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-500 sm:px-5 sm:py-3 sm:text-lg", on ? "border-brand bg-brand text-on-brand shadow-[0_18px_40px_-16px_rgb(23_103_93/0.8)]" : "border-border bg-surface text-soft")}><Icon size={18} aria-hidden />{n}{on && <span className="sr-only"> (used for {build.toLowerCase()})</span>}</span>
            </li>); })}</ul>
        </div>
      </div>
    </section>
  );
}
