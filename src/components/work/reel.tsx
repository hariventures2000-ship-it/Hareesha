"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Flow } from "@/components/flow/flow";
import { projectScene } from "@/components/flow/scenes";
import type { Project } from "@/content/projects";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Projects on the inside of a turning drum. Scrolling brings each one round to face you. */
export function WorkReel({ items }: { items: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [at, setAt] = useState(0);
  const n = items.length;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-reel]", root.current);
      const pos = { v: -0.9 };
      const place = () => {
        const w = cards[0].offsetWidth, step = innerWidth < 768 ? 34 : 40, R = (w * 1.06) / (2 * Math.tan((step * Math.PI) / 360));
        cards.forEach((c, i) => {
          const o = i - pos.v, a = Math.max(-100, Math.min(100, o * step)), t = (a * Math.PI) / 180;
          c.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(t) * R}px,${Math.abs(o) * 10}px,${(1 - Math.cos(t)) * R * 0.55}px) rotateY(${-a}deg)`;
          c.style.opacity = String(Math.max(0, Math.min(1, 2.5 - Math.abs(o))));
          c.style.visibility = Math.abs(a) > 88 ? "hidden" : "visible";
          c.style.setProperty("--dim", String(Math.min(0.62, Math.abs(o) * 0.5)));
        });
        setAt(Math.max(0, Math.min(n - 1, Math.round(pos.v))));
      };
      const tl = gsap.timeline({ defaults: { ease: "none" }, onUpdate: place, scrollTrigger: { trigger: "[data-pin]", start: "top bottom", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true, onRefresh: place } });
      // Each card eases in, then rests while it is read
      tl.to(pos, { v: 0, duration: 1, ease: "power2.out" });
      for (let i = 1; i < n; i++) tl.to(pos, { v: i, duration: 0.75, ease: "power2.inOut" }, "+=0.25");
      tl.to({}, { duration: 0.2 });
      st.current = tl.scrollTrigger!;
      place();
      return () => { st.current = null; cards.forEach((c) => c.removeAttribute("style")); };
    });
  }, { scope: root });

  const go = (i: number) => { const s = st.current; if (!s) return; const d = s.animation!.duration(); scrollTo({ top: s.start + ((s.end - s.start) * (1.1 + i)) / d, behavior: "smooth" }); };

  return (
    <section ref={root} aria-labelledby="work" data-nav="/work" className="border-t border-border pt-[clamp(5rem,9vw,9rem)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div><h2 id="work" className="t-section max-w-[14ch]">Ideas we have built out.</h2><p className="t-lead mt-6 max-w-[52ch]">These are our own concept projects, designed around imaginary businesses to show how we think.</p></div>
        <Link href="/work" className="link inline-flex items-center gap-2 pb-2 text-lg">All work <ArrowRight size={18} aria-hidden /></Link>
      </div>
      <div data-pin data-still className="relative motion-reduce:!h-auto" style={{ height: `${n * 95 + 60}svh` }}>
        <div className="sticky top-0 h-svh overflow-hidden [perspective:1500px] motion-reduce:static motion-reduce:h-auto motion-reduce:py-16">
          <ul className="absolute inset-0 [transform-style:preserve-3d] motion-reduce:static motion-reduce:grid motion-reduce:justify-items-center motion-reduce:gap-10">
            {items.map((p, i) => (
              <li key={p.slug} data-reel className="absolute top-[52%] left-1/2 w-[min(80vw,68rem)] will-change-transform motion-reduce:static md:w-[min(64vw,68rem)]">
                <Link href={`/work/${p.slug}`} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) go(i); }} className="group relative block aspect-[3/4] overflow-hidden rounded-[2rem] bg-[#182b28] text-white shadow-[0_50px_100px_-40px_rgb(13_23_21/0.8)] sm:aspect-[4/3] md:aspect-[16/10] md:max-h-[72svh] md:w-full">
                  <Flow scene={projectScene[p.slug]} cloth="madras" active={Math.abs(at - i) < 2} className="absolute inset-0 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.84),rgb(0_0_0/0.52)_32%,transparent_66%)]" />
                  <span className="absolute top-6 left-6 rounded-full bg-black/60 px-4 py-2 text-[0.9375rem] backdrop-blur-md sm:top-8 sm:left-8">Concept project<span className="max-sm:hidden">, {p.category}</span></span>
                  <span aria-hidden className="absolute top-5 right-5 grid size-14 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:rotate-45 sm:top-7 sm:right-7"><ArrowUpRight size={24} /></span>
                  <span className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-9"><span className="block font-display text-[clamp(2.7rem,8vw,8rem)] leading-[0.86] font-medium tracking-[-0.055em]">{p.title}</span><span className="mt-4 block max-w-[38ch] text-[clamp(1rem,1.4vw,1.35rem)] leading-snug text-white/90">{p.summary}</span></span>
                  <span aria-hidden className="absolute inset-0 bg-background motion-reduce:hidden" style={{ opacity: "var(--dim, 0)" }} />
                </Link>
              </li>
            ))}
          </ul>
          <div role="group" aria-label="Projects" className="absolute inset-x-0 bottom-5 flex justify-center gap-1 motion-reduce:hidden">
            {items.map((p, i) => <button key={p.slug} type="button" aria-label={`Show ${p.title}`} aria-current={at === i ? "true" : undefined} onClick={() => go(i)} className="group/b grid h-8 place-items-center px-1.5"><span className={cn("block h-1.5 rounded-full transition-all duration-500 ease-out-expo", at === i ? "w-10 bg-brand" : "w-4 bg-control")} /></button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
