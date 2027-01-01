"use client";
import { useRef, useState } from "react";
import { stages } from "@/content/process";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function ProcessTimeline() {
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const reduced = useReducedMotion();
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((el, i) => {
      ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setAt(i) });
    });
    gsap.fromTo("[data-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-stages]", start: "top 55%", end: "bottom 55%", scrub: true } });
  }, { scope: root });
  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-24">
      <nav aria-label="Process stages" className="hidden lg:block">
        <div className="sticky top-32">
          <div aria-hidden className="absolute top-3 bottom-3 left-[5px] w-0.5 bg-border"><div data-fill className="h-full w-full origin-top bg-brand" /></div>
          <ol>{stages.map((s, i) => <li key={s.id}><a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); history.replaceState(null, "", `#${s.id}`); document.getElementById(s.id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); }} aria-current={at === i ? "step" : undefined} className="flex items-center gap-5 py-2"><span aria-hidden className={cn("relative size-3 rounded-full ring-4 ring-background transition-colors", i <= at ? "bg-brand" : "bg-control")} /><span className={cn("font-display text-2xl tracking-tight transition-colors", at === i ? "text-foreground" : "text-soft")}>{s.title}</span></a></li>)}</ol>
        </div>
      </nav>
      <div data-stages>
        {stages.map((s, i) => (
          <section key={s.id} id={s.id} data-stage aria-labelledby={`${s.id}-t`} className="border-t border-border py-12 first:border-t-0 first:pt-0 lg:py-24 lg:first:pt-0">
            <p className="t-tech text-brand">Stage {i + 1} of 7</p>
            <h2 id={`${s.id}-t`} className="t-section mt-3">{s.title}</h2>
            <p className="mt-4 max-w-[26ch] font-display text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.15] tracking-[-0.025em] text-soft">{s.line}</p>
            <div className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
              <div><h3 className="text-lg">Purpose</h3><p className="mt-2">{s.purpose}</p></div>
              <div><h3 className="text-lg">Your involvement</h3><p className="mt-2">{s.you}</p></div>
              <div><h3 className="text-lg">What you receive</h3><ul className="mt-2">{s.deliverables.map((d) => <li key={d} className="border-b border-border py-2">{d}</li>)}</ul></div>
              <div className="self-start rounded-2xl bg-accent p-6 text-on-accent"><h3 className="text-base font-normal">Before moving on, we ask</h3><p className="mt-3 font-display text-2xl leading-tight tracking-tight">{s.question}</p></div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
