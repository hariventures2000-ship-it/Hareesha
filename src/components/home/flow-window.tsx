"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Design space for the window; everything inside scales from it. */
const W = 900, H = 640;
const wires = [
  "M228 268C276 268 262 168 310 168", "M228 268C276 268 262 392 310 392",
  "M548 168C600 168 588 276 640 276", "M548 392C600 392 588 276 640 276",
];
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` });
const log = [["00:00", "Idea received", "Let customers book online"], ["week 2", "Design approved", "Three screens, tested with five people"], ["week 6", "Build complete", "Calendar, payments, reminders"], ["week 8", "Live", "First booking taken"]];

/** An idea travelling to launch, on a loop, inside a pane of glass that leans toward the pointer. */
export function FlowWindow({ playing, delay }: { playing: boolean; delay: number }) {
  const root = useRef<HTMLDivElement>(null);
  const loop = useRef<gsap.core.Timeline | null>(null);

  useGSAP((_, safe) => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const node = (n: string) => `[data-node="${n}"]`;
      // Arrival: out of focus, edge-on, then settles at its resting angle
      gsap.from(q("[data-pane]"), { opacity: 0, rotationY: -46, rotationX: 16, z: -420, filter: "blur(22px)", duration: 1.7, ease: "expo.out", delay, clearProps: "filter" });
      gsap.from(q("[data-node]"), { opacity: 0, z: 260, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: delay + 0.35 });

      const on = () => ({ "--on": 1, duration: 0.45, ease: "power2.out", immediateRender: false });
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
      gsap.set(q("[data-node]"), { "--on": 0 });
      gsap.set(q("[data-log], [data-block], [data-product]"), { opacity: 0 });
      gsap.set(q("[data-sketch], [data-lit]"), { strokeDashoffset: 1 });
      gsap.set(q("[data-code]"), { scaleX: 0 });
      const say = (i: number, t: number) => tl.fromTo(q(`[data-log="${i}"]`), { opacity: 0, y: 10, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out" }, t);
      const run = (ids: number[], t: number) => ids.forEach((i) => tl.fromTo(q(`[data-pulse="${i}"]`), { strokeDashoffset: 0.24, opacity: 1 }, { strokeDashoffset: -1, duration: 0.95, ease: "power1.inOut", immediateRender: false }, t).to(q(`[data-lit="${i}"]`), { strokeDashoffset: 0, duration: 0.95, ease: "power1.inOut" }, t));
      tl.set(q("[data-node]"), { "--on": 0 }, 0).set(q("[data-lit]"), { strokeDashoffset: 1 }, 0).set(q("[data-pulse]"), { opacity: 0 }, 0)
        .to(q(node("idea")), on(), 0.1)
        .fromTo(q("[data-sketch]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.18 }, 0.15);
      say(0, 0.4); run([0, 1], 1.5);
      tl.to([q(node("design")), q(node("build"))], on(), 2.3)
        .fromTo(q("[data-block]"), { opacity: 0, scale: 0.7, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.09 }, 2.4)
        .fromTo(q("[data-code]"), { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", stagger: 0.13 }, 2.45);
      say(1, 2.7); say(2, 3.7); run([2, 3], 4.1);
      tl.to(q(node("live")), on(), 4.9)
        .fromTo(q("[data-product]"), { yPercent: 34, opacity: 0, filter: "blur(10px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "expo.out" }, 4.95)
        .fromTo(q("[data-ring-out]"), { scale: 0.6, opacity: 0.9 }, { scale: 2.1, opacity: 0, duration: 1.3, ease: "power2.out" }, 5.6);
      say(3, 5.3);
      tl.to(q("[data-log], [data-sketch], [data-block], [data-product]"), { opacity: 0, duration: 0.5 }, 8.6)
        .to(q("[data-code]"), { scaleX: 0, duration: 0.4 }, 8.6).to(q("[data-node]"), { "--on": 0, duration: 0.5 }, 8.6).to(q("[data-lit]"), { strokeDashoffset: -1, duration: 0.6 }, 8.6)
        .set(q("[data-sketch]"), { strokeDashoffset: 1, opacity: 1 }, 9.2);
      loop.current = gsap.timeline({ paused: true }).add(tl, delay + 1); // let the window land first

      const o = { duration: 1.1, ease: "power3.out" };
      const rx = gsap.quickTo(q("[data-lean]")[0], "rotationX", o), ry = gsap.quickTo(q("[data-lean]")[0], "rotationY", o);
      const move = safe!((e: PointerEvent) => { if (e.pointerType !== "mouse") return; rx((0.5 - e.clientY / innerHeight) * 9); ry((e.clientX / innerWidth - 0.5) * 13); }) as (e: PointerEvent) => void;
      addEventListener("pointermove", move, { passive: true });
      return () => { removeEventListener("pointermove", move); loop.current = null; };
    });
  }, { scope: root });

  useGSAP(() => { if (playing) loop.current?.play(); else loop.current?.pause(); }, { dependencies: [playing] });

  return (
    <div ref={root} role="img" aria-label="An idea moving through design and build until the product goes live" className="on-dark w-full text-foreground [perspective:1700px]">
      <div aria-hidden data-lean className="[transform-style:preserve-3d]">
        <div data-pane className="[transform:rotateY(-13deg)_rotateX(5deg)] [transform-style:preserve-3d]">
          <div className="relative w-full [container-type:inline-size]" style={{ aspectRatio: `${W} / ${H}` }}>
            <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ "--spacing": `calc(100cqw / ${W / 4})` } as CSSProperties}>
              {/* Pane */}
              <div className="absolute inset-0 overflow-hidden rounded-u20 border border-white/12 bg-[linear-gradient(150deg,rgb(48_74_65/0.9),rgb(22_36_31/0.9)_38%,rgb(13_23_21/0.94))] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.16)] backdrop-blur-[18px]">
                <div className="flex h-16 items-center justify-between border-b border-white/8 px-7 text-u16"><span className="font-display">Sample project: booking app</span><span className="flex items-center gap-2.5 font-mono text-u14 text-white/60"><span className="size-2 rounded-full bg-accent" />in progress</span></div>
                <div className="absolute inset-x-0 bottom-0 h-[24%] border-t border-white/8 px-7 py-3.5 text-u14">
                  {log.map(([t, a, b], i) => <p key={a} data-log={i} className="flex gap-5 py-[calc(var(--spacing)*0.9)]"><span className="w-16 shrink-0 font-mono text-white/50">{t}</span><span className="w-32 shrink-0">{a}</span><span className="truncate text-white/60">{b}</span></p>)}
                </div>
              </div>
              {/* Wires */}
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full [transform:translateZ(18px)]" fill="none" strokeLinecap="round">
                {wires.map((d, i) => <g key={i}><path d={d} stroke="#fff" opacity=".14" strokeWidth="2" /><path data-lit={i} d={d} pathLength="1" strokeDasharray="1" stroke="#75c9b1" strokeWidth="2" opacity=".75" /><path data-pulse={i} d={d} pathLength="1" strokeDasharray=".22 2" strokeDashoffset=".24" stroke="#d8ed80" strokeWidth="5" opacity="0" /></g>)}
              </svg>
              <Node id="idea" title="Idea" at={box(38, 188, 190, 160)} z={64}>
                <svg viewBox="0 0 150 80" className="h-full w-full" fill="none" stroke="#d8ed80" strokeWidth="2.5" strokeLinecap="round"><path data-sketch pathLength="1" strokeDasharray="1" d="M8 20c14-16 32-14 46-2s-6 34-22 26 4-38 34-34 20 40 46 30 22-28 30-30" /><path data-sketch pathLength="1" strokeDasharray="1" d="M20 66h66M98 66h28" /></svg>
              </Node>
              <Node id="design" title="Design" at={box(310, 88, 238, 160)} z={38}>
                <div className="grid h-full grid-cols-[1fr_2.4fr] gap-2"><span data-block className="rounded-u4 bg-white/16" /><span className="grid grid-rows-[1fr_2fr_1.1fr] gap-2"><span data-block className="rounded-u4 bg-white/16" /><span data-block className="rounded-u4 bg-[#75c9b1]/45" /><span data-block className="w-1/2 rounded-full bg-accent" /></span></div>
              </Node>
              <Node id="build" title="Build" at={box(310, 312, 238, 160)} z={52}>
                <div className="flex h-full flex-col justify-between py-1">{[[0, 46, "#75c9b1"], [10, 62, "rgb(255 255 255/.35)"], [10, 38, "#d8ed80"], [20, 54, "rgb(255 255 255/.35)"], [0, 24, "#75c9b1"]].map(([l, w, c], i) => <span key={i} data-code className="h-[calc(var(--spacing)*1.6)] origin-left rounded-full" style={{ marginLeft: `${l}%`, width: `${w}%`, background: c }} />)}</div>
              </Node>
              <Node id="live" title="Live" at={box(640, 132, 222, 290)} z={92}>
                <div data-product className="flex h-full flex-col rounded-u12 bg-[#f4f5f0] p-3.5 text-[#182b28]">
                  <span className="font-display text-u20 leading-tight font-medium">Pick a time</span>
                  <span className="mt-3 grid grid-cols-3 gap-1.5 text-center text-u12">{["9:00", "10:30", "12:00", "14:00", "15:30", "17:00"].map((t, i) => <span key={t} className={cn("rounded-u4 py-2", i === 1 ? "bg-[#17675d] text-white" : "bg-[#dfe6dd]")}>{t}</span>)}</span>
                  <span className="relative mt-auto"><span data-ring-out className="absolute inset-0 rounded-full border-2 border-accent opacity-0" /><span className="relative grid h-10 place-items-center rounded-full bg-accent text-u14 font-medium">Book</span></span>
                </div>
              </Node>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Node({ id, title, at, z, children }: { id: string; title: string; at: CSSProperties; z: number; children: ReactNode }) {
  return (
    <div data-node={id} className="absolute flex flex-col rounded-u12 bg-[#14211d]/92 p-3.5" style={{ ...at, "--on": 1, transform: `translateZ(${z}px)`,
      border: "1px solid color-mix(in srgb, #d8ed80 calc(var(--on) * 70%), rgb(255 255 255 / 0.16))", boxShadow: "0 24px 50px -22px rgb(0 0 0 / 0.9), 0 0 calc(var(--on) * 34px) -8px rgb(216 237 128 / 0.45)" } as CSSProperties}>
      <span className="mb-2.5 text-u14 text-white/85">{title}</span><div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}
