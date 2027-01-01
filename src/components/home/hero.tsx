"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { GlassButton, GlassButtonLink } from "@/components/glass";
import { FieldView } from "@/components/three/object-view";
import { ButtonLink } from "@/components/ui/button";
import { company } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { useInView, useMounted } from "@/lib/hooks";
import { FlowWindow } from "./flow-window";

const lines = ["From bold", "ideas to digital", "realities."];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const inView = useInView(root);
  const mounted = useMounted();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const d = wait();
      gsap.from("[data-word]", { yPercent: 50, opacity: 0, filter: "blur(20px)", duration: 1.3, ease: "expo.out", stagger: 0.08, delay: d, clearProps: "filter" });
      gsap.from("[data-after]", { y: 26, opacity: 0, filter: "blur(10px)", duration: 1.1, ease: "expo.out", delay: d + 0.45, stagger: 0.09, clearProps: "filter" });
      gsap.from("[data-field]", { opacity: 0, duration: 2, delay: d * 0.7 });
      // Leaving: the copy drops back out of focus while the window lifts past it
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 15%", scrub: true } })
        .to("[data-copyblock]", { yPercent: 16, opacity: 0, filter: "blur(10px)", ease: "power1.in" }, 0)
        .to("[data-window]", { yPercent: -16, scale: 1.05, ease: "none" }, 0);
    });
  }, { scope: root });

  return (
    <section ref={root} data-still className="on-dark relative overflow-hidden bg-background text-foreground">
      <div data-field className="absolute inset-0"><div className="absolute inset-0 bg-[radial-gradient(50rem_34rem_at_74%_46%,rgb(23_103_93/0.42),transparent_70%)]" /><FieldView paused={paused} className="absolute inset-0" /><div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" /></div>
      <div className="wrap relative grid min-h-svh content-center items-center gap-12 pt-28 pb-16 lg:grid-cols-[1fr_1.06fr] lg:gap-6 lg:pt-24">
        <div data-copyblock className="relative z-10">
          <h1 className="t-hero lg:-mr-24" aria-label={company.headline}>
            {lines.map((l) => <span key={l} aria-hidden className="block whitespace-nowrap">{l.split(" ").map((w, i) => <span key={w}>{i > 0 && " "}<span data-word className="inline-block">{w}</span></span>)}</span>)}
          </h1>
          <p data-after className="t-lead mt-7 max-w-[42ch]">{company.description}</p>
          <div data-after className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg" variant="accent">Start a Project <ArrowUpRight size={18} aria-hidden /></ButtonLink>
            <GlassButtonLink href="/work" size="lg">Explore Our Work</GlassButtonLink>
          </div>
        </div>
        <div data-window className="relative lg:-mr-[7%]">
          {/* Mounted late so the delay can account for the intro */}
          {mounted ? <FlowWindow playing={inView && !paused} delay={wait() + 0.1} /> : <div style={{ aspectRatio: "900 / 640" }} />}
          <GlassButton size="sm" aria-pressed={paused} onClick={() => setPaused((p) => !p)} className="absolute right-[7%] -bottom-14 h-11 motion-reduce:hidden">{paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}{paused ? "Play" : "Pause"}</GlassButton>
        </div>
      </div>
    </section>
  );
}

/** The hero starts as the intro ring leaves the centre. */
function wait() { return document.documentElement.dataset.intro === "play" ? 1.3 : 0.1; }
