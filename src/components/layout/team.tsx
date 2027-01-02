"use client";
import { useRef } from "react";
import { Flow } from "@/components/flow/flow";
import type { SceneId } from "@/components/flow/scenes";
import { Tilt } from "@/components/motion/tilt";
import { Placeholder } from "@/components/ui/placeholder";
import { team } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";

const backdrops: SceneId[] = ["orb", "ripple", "strands"];

/** Dealt like cards: a face-down stack that spreads across the row and turns over. */
export function Team() {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-person]", root.current);
      const middle = items[Math.floor(items.length / 2)];
      const across = () => getComputedStyle(root.current!).gridTemplateColumns.split(" ").length > 1;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", once: true } });
      items.forEach((el, i) => {
        const card = el.querySelector("[data-deal]")!, flip = el.querySelector("[data-flip]")!;
        gsap.set(flip, { rotationY: 180 });
        tl.fromTo(card, { x: () => (across() ? middle.offsetLeft - el.offsetLeft : 0), y: 70 - i * 8, rotation: (i - 1) * 5, opacity: 0 }, { opacity: 1, y: -i * 8, duration: 0.45, ease: "power2.out" }, i * 0.06)
          .to(card, { x: 0, y: 0, rotation: 0, duration: 0.8, ease: "expo.inOut" }, 0.55 + i * 0.05)
          .to(flip, { rotationY: 0, duration: 0.9, ease: "back.out(1.25)" }, 1.15 + i * 0.16)
          .from(el.querySelectorAll("[data-line]"), { opacity: 0, y: 22, duration: 0.55, ease: "expo.out", stagger: 0.06 }, 1.5 + i * 0.16);
      });
    });
  }, { scope: root });
  return (
    <ul ref={root} data-still className="grid gap-x-8 gap-y-12 sm:grid-cols-3">
      {team.map((p, i) => (
        <li key={i} data-person>
          <div data-deal aria-hidden className="[perspective:1200px]">
            <Tilt max={10}>
              <div data-flip className="relative aspect-[4/5] [transform-style:preserve-3d]">
                <div className="absolute inset-0 grid place-items-end justify-items-center overflow-hidden rounded-3xl border border-border bg-background [backface-visibility:hidden]">
                  <Flow scene={backdrops[i % backdrops.length]} detail={0.6} className="absolute inset-0" />
                  <svg viewBox="0 0 80 84" className="relative w-[72%] text-foreground" fill="currentColor"><circle cx="40" cy="26" r="17" /><path d="M4 84c0-24 14-36 36-36s36 12 36 36z" /></svg>
                </div>
                <div className="absolute inset-0 grid [transform:rotateY(180deg)] place-items-center rounded-3xl bg-accent text-on-accent [backface-visibility:hidden]"><svg viewBox="0 0 24 24" className="w-1/3" fill="currentColor"><path d="M2 2h5.500v20H2zM16.500 2H22v20h-5.500z" /><circle cx="12" cy="12" r="3.100" /></svg></div>
              </div>
            </Tilt>
          </div>
          <h3 data-line className="mt-5 text-2xl">{p.name}</h3><p data-line className="text-soft">{p.role}</p><p data-line className="mt-3 max-w-[36ch]">{p.bio}</p>
          {p.placeholder && <p data-line className="mt-4"><Placeholder>Team details to be added</Placeholder></p>}
        </li>
      ))}
    </ul>
  );
}
