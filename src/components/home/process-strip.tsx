"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { stages } from "@/content/process";
import { gsap, useGSAP } from "@/lib/gsap";
import { useInView, useMedia, useReducedMotion } from "@/lib/hooks";
import { usePaused } from "@/lib/pause";
import { cn } from "@/lib/utils";
import { StageArt } from "./stage-art";

/** Seven panels. They open the moment you point at them, and step through by themselves until you do. */
export function ProcessStrip() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const [mine, setMine] = useState(false); // the visitor has taken over
  const seen = useInView(row, "-25% 0px");
  const wide = useMedia("(min-width: 1024px)");
  const still = useReducedMotion();
  const paused = usePaused();
  const auto = seen && wide && !mine && !still && !paused;

  useEffect(() => { if (!auto) return; const t = setInterval(() => setAt((a) => (a + 1) % stages.length), 2600); return () => clearInterval(t); }, [auto]);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-door]", { y: (i) => 90 + i * 34, rotationX: -38, opacity: 0, transformPerspective: 1200, duration: 0.9, ease: "expo.out", stagger: 0.05, clearProps: "transform,opacity", scrollTrigger: { trigger: row.current, start: "top 82%", once: true } });
    });
  }, { scope: root });
  const open = (i: number) => { setMine(true); setAt(i); };

  return (
    <section ref={root} aria-labelledby="proc" data-nav="/process" className="section border-t border-border">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6"><h2 id="proc" className="t-section max-w-[14ch]">Seven stages. No black box.</h2><Link href="/process" className="link inline-flex items-center gap-2 pb-2 text-lg">See the full process <ArrowRight size={18} aria-hidden /></Link></div>
        <ol ref={row} data-still className="mt-10 flex flex-col gap-2 lg:mt-14 lg:h-[34rem] lg:flex-row lg:gap-2.5">
          {stages.map((s, i) => { const on = i === at; return (
            <li key={s.id} data-door onPointerEnter={(e) => e.pointerType === "mouse" && open(i)} className={cn("relative min-w-0 overflow-hidden rounded-3xl transition-[flex-grow,background-color,color] duration-300 ease-out-expo max-lg:shrink-0 lg:basis-0", on ? "bg-brand text-on-brand lg:grow-[7]" : i < at ? "bg-accent text-on-accent lg:grow" : "border border-border bg-surface lg:grow")}>
              <button type="button" aria-expanded={on} aria-controls={`door-${s.id}`} onClick={() => open(i)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) open(i); }} className={cn("flex w-full items-center gap-5 px-5 py-4 text-left lg:absolute lg:inset-0 lg:items-start lg:px-5 lg:py-6", on && "lg:bottom-auto lg:pl-8")}>
                <span className="t-tech">{i + 1}</span>
                <span className={cn("font-display tracking-tight", on ? "text-3xl lg:text-5xl" : "text-xl lg:absolute lg:bottom-7 lg:left-1/2 lg:origin-left lg:-rotate-90 lg:text-[1.7rem] lg:leading-none lg:whitespace-nowrap")}>{s.title}</span>
              </button>
              <div id={`door-${s.id}`} hidden={!on} className="px-5 pb-6 lg:absolute lg:bottom-8 lg:left-8 lg:w-[min(38vw,41rem)] lg:p-0">
                {on && <StageArt id={s.id} className="mb-5 size-28 lg:mb-7 lg:size-40" />}
                <p className="max-w-[22ch] animate-[rise_0.4s_both_cubic-bezier(0.16,1,0.3,1)] font-display text-[clamp(1.6rem,2.5vw,2.5rem)] leading-[1.04] tracking-[-0.035em]">{s.line}</p>
                <div className="mt-5 grid animate-[rise_0.4s_0.05s_both_cubic-bezier(0.16,1,0.3,1)] gap-x-8 gap-y-4 lg:grid-cols-2"><p>{s.purpose}</p><p><b className="font-medium">Your part.</b> {s.you}</p></div>
              </div>
              {on && auto && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left animate-[fill_2.6s_linear_both] bg-accent" />}
            </li>); })}
        </ol>
      </div>
    </section>
  );
}
