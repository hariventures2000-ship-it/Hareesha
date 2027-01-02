"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { company } from "@/content/site";

/** The logo opens: its point becomes a plate that carries the tagline, then folds back into the mark. */
export function Philosophy() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const plate = q("[data-plate]")[0], stage = q("[data-stage]")[0];
      const u = () => Math.min(innerHeight * 0.0125, innerWidth * 0.019); // one unit of the 24-unit logo grid
      const bar = (side: number) => side * 7.25 * u();
      const open = (side: number) => side * (plate.offsetWidth / 2 + 5.5 * u() * 0.15 + 14);
      const point = () => { const r = 3.1 * u(), x = plate.offsetWidth / 2 - r, y = plate.offsetHeight / 2 - r; return `inset(${y}px ${x}px ${y}px ${x}px round ${r}px)`; };
      const full = "inset(0px 0px 0px 0px round 28px)";
      gsap.set(q("[data-bar]"), { xPercent: -50, yPercent: -50 });
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut", duration: 1 }, scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true } });
      tl.fromTo(stage, { scale: 0.45, opacity: 0, filter: "blur(18px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power2.out" }, 0);
      [-1, 1].forEach((s, i) => tl.fromTo(q("[data-bar]")[i], { x: () => bar(s), width: () => 5.5 * u(), height: () => 20 * u(), scaleX: 1 }, { x: () => open(s), scaleX: 0.3, height: () => plate.offsetHeight }, 0.9));
      tl.fromTo(plate, { clipPath: point }, { clipPath: full }, 0.9)
        .fromTo(q("[data-t]"), { opacity: 0, filter: "blur(16px)", yPercent: 30 }, { opacity: 1, filter: "blur(0px)", yPercent: 0, duration: 0.5, stagger: 0.09, ease: "power2.out" }, 1.65)
        .to(q("[data-t]"), { opacity: 0, filter: "blur(12px)", duration: 0.35, stagger: 0.03, ease: "power2.in" }, 3.1);
      [-1, 1].forEach((s, i) => tl.to(q("[data-bar]")[i], { x: () => bar(s), scaleX: 1, height: () => 20 * u() }, 3.35));
      tl.to(plate, { clipPath: point }, 3.35).to(stage, { scale: 0.62, duration: 0.7, ease: "power2.inOut" }, 3.9);
    });
  }, { scope: root });
  return (
    <section ref={root} data-still data-nav="/about" data-land="0.95" aria-labelledby="phil" className="relative h-[290svh] motion-reduce:h-auto">
      <div className="sticky top-0 z-[2] grid h-svh place-items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-28">
        <div data-stage className="relative grid place-items-center">
          {[0, 1].map((i) => <span key={i} data-bar aria-hidden className="absolute top-1/2 left-1/2 bg-foreground motion-reduce:hidden" />)}
          <div data-plate className="flex h-[66svh] min-h-[27rem] w-[min(74rem,calc(100vw-5rem))] flex-col justify-between rounded-[28px] bg-accent p-[clamp(1.5rem,4vw,4rem)] text-on-accent">
            <h2 id="phil" className="text-[clamp(2.1rem,6.3vw,6.4rem)] leading-[0.96] tracking-[-0.045em]"><span data-t className="block">Ideas into Experiences.</span><span data-t className="block">Technology into Impact.</span></h2>
            <div data-t className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5"><p className="max-w-[56ch] text-[clamp(1rem,1.35vw,1.3rem)] leading-[1.45]">{company.name} is a product engineering and creative technology studio. We work with startups, growing companies and established organisations, in India and internationally, to design software and then build it properly.</p><Link href="/about" className="link inline-flex items-center gap-2 text-lg font-medium">About the studio <ArrowRight size={18} aria-hidden /></Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}
