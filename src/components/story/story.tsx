"use client";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { GlassFloatingCard } from "@/components/glass";
import { COMPACT, PieceUI, TorqueMobile, WIDE, pieceIds, rectStyle, rects, type PieceId } from "@/components/mockups/torque";
import { Phone } from "@/components/mockups/frame";
import { ObjectView } from "@/components/three/object-view";
import { ButtonLink } from "@/components/ui/button";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMedia, useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { DocFace, NeedFace, WireFace } from "./faces";

const scenes = [
  { key: "Idea", title: "Every great product begins with an idea.", text: "It rarely arrives finished. It has a centre, and a lot of loose parts moving around it.", at: 0.35 },
  { key: "Problem", title: "First, find the real problem.", text: "A workshop runs on a diary, phone notes and a spreadsheet. We turn the paperwork into a clear list of what the business needs.", at: 2.12 },
  { key: "Design", title: "Then give it a shape.", text: "Each need takes its place on the screen. Structure first, then the interface people will use.", at: 3.72 },
  { key: "Engineering", title: "Build what sits beneath.", text: "Every button is the top of a stack. Press it, and the request travels down through each layer and back.", at: 5.05 },
  { key: "Product", title: "One product, wherever people are.", text: "The front desk works on a large screen. Mechanics see today’s jobs on a phone. Both read from the same source.", at: 6.25 },
  { key: "Launch", title: "Let’s turn your idea into something real.", text: "Tell us what you have in mind. A rough sketch or a single sentence is a fine place to start.", at: 7.4 },
] as const;
const END = 7.7;

const layers = [
  { name: "Interface", note: "Book the job" },
  { name: "API", note: "Check and route the request" },
  { name: "Services", note: "Reserve the bay, check parts" },
  { name: "Database", note: "Record the booking" },
  { name: "Cloud", note: "Back up and monitor" },
];

// Where the paperwork lands, as offsets from each piece's final place (design px) plus rotation and scale.
const scatter: Record<"wide" | "compact", Record<PieceId, [number, number, number, number]>> = {
  wide: { nav: [690, -6, 9, 0.72], top: [-240, 20, -5, 0.68], schedule: [-210, 96, -8, 0.82], book: [-250, 180, 11, 0.9], stock: [70, -150, 5, 0.66], bill: [-130, -60, -13, 0.95] },
  compact: { nav: [-16, -470, -6, 0.82], top: [18, 110, 5, 0.84], schedule: [-22, 70, -7, 0.72], book: [30, 90, 8, 0.66], stock: [24, -170, 12, 0.95], bill: [-10, 20, -12, 0.95] },
};

export function Story() {
  const reduced = useReducedMotion();
  const wide = useMedia("(min-width: 1024px)", true);
  const size = wide ? "wide" : "compact";
  const dim = wide ? WIDE : COMPACT;
  const compact = !wide;

  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const burst = useRef(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const k = () => stage.current!.offsetWidth / dim.w; // design px to screen px
    const P = (id: PieceId) => q(`[data-piece="${id}"]`);
    const face = (n: string) => q(`[data-face="${n}"]`);
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 0.6 },
      onUpdate: () => {
        const t = tl.time();
        setActive(t < 0.8 ? 0 : t < 2.35 ? 1 : t < 3.95 ? 2 : t < 5.5 ? 3 : t < 6.75 ? 4 : 5);
      },
    });
    tlRef.current = tl;

    /* Starting state: paperwork folded inside the object */
    gsap.set(face("doc"), { opacity: 1 });
    gsap.set([face("need"), face("wire"), face("ui")], { opacity: 0 });
    gsap.set(q("[data-plate]"), { opacity: 0 });
    gsap.set(q("[data-layer]"), { autoAlpha: 0, z: 0 });
    gsap.set(q("[data-wire-line]"), { scaleY: 0 });
    gsap.set(q("[data-pulse]"), { autoAlpha: 0 });
    gsap.set(q("[data-bezel]"), { opacity: 0 });
    gsap.set(q("[data-legend]"), { autoAlpha: 0 });
    gsap.set(q("[data-phone]"), { autoAlpha: 0, yPercent: 60, rotation: 6 });
    gsap.set(q("[data-disc]"), { scale: 0, xPercent: -50, yPercent: -50 });
    gsap.set(q("[data-final]"), { autoAlpha: 0, y: 16 });
    scenes.forEach((_, i) => gsap.set(q(`[data-copy="${i}"]`), { opacity: i ? 0 : 1, y: i ? 44 : 0, filter: i ? "blur(16px)" : "blur(0px)" }));

    const copyAt = [0, 1.0, 2.5, 4.05, 5.6, 6.85];
    copyAt.forEach((t, i) => {
      if (i) tl.to(q(`[data-copy="${i}"]`), { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.34, ease: "power2.out" }, t);
      if (i < 5) tl.to(q(`[data-copy="${i}"]`), { opacity: 0, y: -44, filter: "blur(14px)", duration: 0.22, ease: "power2.in" }, copyAt[i + 1] - 0.25);
    });

    /* 1 → 2: the object opens and its contents fly out */
    tl.to(burst, { current: 1, duration: 0.75, ease: "power1.in" }, 0.55);
    tl.to(q("[data-object]"), { autoAlpha: 0, duration: 0.3 }, 1.0);
    pieceIds.forEach((id, i) => {
      const [x, y, w, h] = rects[size][id];
      const [dx, dy, rot, sc] = scatter[size][id];
      const cx = dim.w / 2 - (x + w / 2), cy = dim.h / 2 - (y + h / 2);
      // Needs: pieces near their final place, with room between them
      const nx = -cx * 0.09, ny = -cy * 0.1;
      tl.fromTo(P(id),
        { x: () => cx * k(), y: () => cy * k(), z: () => -900 * k(), scale: 0.3, rotation: rot * 4, rotationX: rot * 5, rotationY: -rot * 7, opacity: 0, filter: "blur(18px)" },
        { x: () => dx * k(), y: () => dy * k(), z: () => (60 + i * 34) * k(), scale: sc, rotation: rot, rotationX: -rot * 1.1, rotationY: rot * 1.9, opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power3.out" }, 0.78 + i * 0.03);
      tl.to(P(id), { x: () => nx * k(), y: () => ny * k(), z: 0, scale: 0.9, rotation: 0, rotationX: 0, rotationY: 0, duration: 0.6 }, 1.5 + i * 0.04);
      tl.to(P(id), { x: 0, y: 0, scale: 1, duration: 0.45 }, 2.5 + i * 0.02);
    });
    tl.to(face("need"), { opacity: 1, duration: 0.25, stagger: 0.04 }, 1.72);
    tl.set(face("doc"), { opacity: 0 }, 2.3);

    /* 3: wireframe, then finished interface */
    tl.to(face("wire"), { opacity: 1, duration: 0.25, stagger: 0.02 }, 2.62);
    tl.to(q("[data-plate]"), { opacity: 1, duration: 0.25 }, 2.85);
    tl.to(face("ui"), { opacity: 1, duration: 0.3, stagger: 0.07 }, 3.2);
    tl.set([face("need"), face("wire")], { opacity: 0 }, 3.95);

    /* 4: tilt the finished screen and reveal the layers beneath it */
    const gap = wide ? 128 : 120;
    tl.to(q("[data-world]"), { rotationX: 57, scale: wide ? 0.5 : 0.53, x: () => (wide ? -130 : -40) * k(), y: () => (wide ? -172 : -136) * k(), duration: 0.6 }, 4.0);
    tl.to(q("[data-spin]"), { rotation: -38, duration: 0.6 }, 4.0); // separate element: GSAP applies Z rotation outermost
    q("[data-layer]").forEach((el, i) => tl.to(el, { autoAlpha: 1, z: () => -(i + 1) * gap * k(), duration: 0.5 }, 4.2 + i * 0.04));
    tl.to(q("[data-wire-line]"), { scaleY: 1, duration: 0.35, ease: "none" }, 4.55);
    tl.to(q("[data-legend]"), { autoAlpha: 1, duration: 0.2 }, 4.5);
    tl.set(q("[data-pulse]"), { autoAlpha: 1, z: 4 }, 4.75);
    tl.to(q("[data-pulse]"), { z: () => -4 * gap * k(), duration: 0.45, ease: "steps(40)" }, 4.75);
    q("[data-legend-row]").forEach((el, i) => tl.fromTo(el, { opacity: 0.45 }, { opacity: 1, duration: 0.06 }, 4.75 + i * 0.1));
    tl.set(q("[data-pulse]"), { autoAlpha: 0 }, 5.3);

    /* 5: the layers fold away and the product appears on its devices */
    tl.to(q("[data-legend]"), { autoAlpha: 0, duration: 0.15 }, 5.35);
    tl.to(q("[data-wire-line]"), { scaleY: 0, duration: 0.25 }, 5.35);
    tl.to(q("[data-layer]"), { z: 0, autoAlpha: 0, duration: 0.4 }, 5.4);
    tl.to(q("[data-world]"), { rotationX: 0, scale: wide ? 0.86 : 0.8, x: () => (wide ? -28 : -30) * k(), y: () => (wide ? -20 : -28) * k(), duration: 0.6 }, 5.45);
    tl.to(q("[data-spin]"), { rotation: 0, duration: 0.6 }, 5.45);
    tl.to(q("[data-bezel]"), { opacity: 1, duration: 0.3 }, 5.8);
    tl.to(q("[data-phone]"), { autoAlpha: 1, yPercent: 0, rotation: 0, duration: 0.5, ease: "power3.out" }, 5.8);

    /* 6: the button everything led to becomes the stage for the launch */
    tl.to(q("[data-disc]"), { scale: 1, duration: 0.6, ease: "power2.out" }, 6.75);
    tl.to(q("[data-devices]"), { scale: 0.88, duration: 0.6 }, 6.75);
    tl.to(q("[data-final]"), { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 7.0);
    tl.to({}, { duration: 0.01 }, END);

    if (reduced) { tl.pause(scenes[0].at); setActive(0); return; }
    stRef.current = ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, animation: tl, invalidateOnRefresh: true });
    return () => { stRef.current = null; tlRef.current = null; };
  }, { scope: root, dependencies: [size, reduced], revertOnUpdate: true });

  const go = (i: number) => {
    const t = scenes[i].at;
    if (reduced) { tlRef.current?.pause(t); setActive(i); return; }
    const st = stRef.current; if (!st) return;
    window.scrollTo({ top: st.start + (st.end - st.start) * (t / tlRef.current!.duration()), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="story-title" data-still className={cn("on-dark relative bg-background text-foreground", !reduced && "h-[620svh] lg:h-[720svh]")} ref={root}>
      <h2 id="story-title" className="sr-only">How an idea becomes a product</h2>
      <div className={cn("drafting overflow-hidden", reduced ? "py-28" : "sticky top-0 z-[2] h-svh bg-background")}>
        <div className={cn("wrap grid h-full grid-rows-[1fr_auto] pt-20 lg:pt-24", reduced && "min-h-[44rem]")}>
          <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-2 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,1fr)] lg:grid-rows-1 lg:items-center lg:gap-10">
            {/* Copy */}
            <div className="relative order-2 min-h-[15.5rem] lg:order-1 lg:min-h-[30rem]">
              {scenes.map((s, i) => (
                <div key={s.key} data-copy={i} className={cn("absolute inset-0 flex flex-col lg:justify-center", active !== i && "pointer-events-none")} style={{ opacity: i ? 0 : 1 }}>
                  <p className="t-tech mb-3 text-brand lg:mb-5">{s.key}</p>
                  <h3 className="text-[clamp(1.8rem,3.5vw,3.6rem)] leading-[1.02] tracking-[-0.04em]">{s.title}</h3>
                  <p className="mt-3 max-w-[40ch] text-base text-soft lg:mt-6 lg:text-lg">{s.text}</p>
                  {i === 5 && <div data-final className="mt-5 lg:mt-8"><ButtonLink href="/contact" size="lg">Start a Project <ArrowUpRight size={18} aria-hidden /></ButtonLink></div>}
                </div>
              ))}
            </div>
            {/* Stage */}
            <div aria-hidden className="relative order-1 grid min-h-0 place-items-center self-stretch lg:order-2">
              <div data-object className="pointer-events-none absolute -inset-x-10 inset-y-0"><ObjectView dark stage={0} burst={burst} fallback={null} className="h-full w-full" /></div>
              <div data-devices className="relative" style={{ width: wide ? "min(100%, calc((100svh - 15rem) * 1.6))" : "min(88%, calc((100svh - 27rem) * 0.6))" }}>
                <div data-disc className="absolute top-1/2 left-1/2 aspect-square w-[122%] rounded-full bg-accent lg:w-[92%]" />
                <div ref={stage} className="relative [perspective:2400px]" style={{ containerType: "inline-size", aspectRatio: `${dim.w} / ${dim.h}` }}>
                  <div key={size} className="mock-in [transform-style:preserve-3d]" style={{ "--mock-w": dim.w } as CSSProperties}>
                    <div data-world className="absolute inset-0 [transform-style:preserve-3d]"><div data-spin className="absolute inset-0 [transform-style:preserve-3d]">
                      {layers.slice(1).map((l, i) => (
                        <div key={l.name} data-layer className="absolute inset-0 overflow-hidden rounded-u20 border-2 border-brand/45 bg-surface/92 text-foreground" style={{ opacity: 0 }}>
                          <LayerArt index={i} compact={compact} /><span className={cn("absolute bottom-6 left-7 font-display font-medium", compact ? "text-u28" : "text-u40")}>{l.name}</span>
                        </div>
                      ))}
                      {(wide ? [[40, 570], [480, 590], [826, 366]] : [[30, 580], [180, 590], [330, 385]]).map(([x, y], i) => (
                        <div key={i} data-wire-line className="absolute w-[3px] origin-top bg-brand" style={{ left: `calc(var(--spacing)*${x / 4})`, top: `calc(var(--spacing)*${y / 4})`, height: `calc(var(--spacing)*${(wide ? 512 : 480) / 4})`, transform: "rotateX(-90deg)" }} />
                      ))}
                      <div data-pulse className="absolute size-9 rounded-full border-4 border-on-accent bg-accent" style={{ opacity: 0, left: `calc(var(--spacing)*${wide ? 202 : 78})`, top: `calc(var(--spacing)*${wide ? 87 : 92})` }} />
                      <div data-bezel className="absolute -inset-3 rounded-u20 bg-[#0f1a17]" style={{ opacity: 0 }} />
                      <div data-plate className="absolute inset-0 rounded-u8 bg-[#eef1ea] shadow-[0_30px_70px_-30px_rgb(13_23_21/0.5)]" />
                      {pieceIds.map((id) => (
                        <div key={id} data-piece={id} className="absolute will-change-transform" style={rectStyle(rects[size][id])}>
                          <div data-face="doc" className="absolute inset-0 overflow-hidden rounded-u4 shadow-[0_14px_30px_-12px_rgb(13_23_21/0.45)]" style={{ opacity: 0 }}><DocFace id={id} compact={compact} /></div>
                          <div data-face="need" className="absolute inset-0" style={{ opacity: 0 }}><NeedFace id={id} compact={compact} /></div>
                          <div data-face="wire" className="absolute inset-0" style={{ opacity: 0 }}><WireFace id={id} compact={compact} /></div>
                          <div data-face="ui" className={cn("absolute inset-0 overflow-hidden", id === "nav" && (compact ? "rounded-b-u8" : "rounded-l-u8"), id === "top" && (compact ? "rounded-t-u8" : "rounded-tr-u8"))}><PieceUI id={id} compact={compact} /></div>
                        </div>
                      ))}
                    </div></div>
                  </div>
                </div>
                <div data-phone className={cn("absolute", wide ? "-right-[1%] -bottom-[9%] w-[21%]" : "-right-[13%] -bottom-[3%] w-[44%]")}>
                  <Phone>{wide ? <TorqueMobile /> : <PhoneJobs />}</Phone>
                </div>
              </div>
              <div data-legend className="absolute right-0 bottom-0 opacity-0 lg:bottom-4">
                <GlassFloatingCard className="lg:px-5 lg:py-4">
                  <ul className="space-y-1 text-[0.8125rem] lg:space-y-2 lg:text-[0.9375rem]">
                    {layers.map((l) => <li key={l.name} data-legend-row className="flex gap-3 lg:grid lg:grid-cols-[5.5rem_1fr]"><b className="font-medium">{l.name}</b><span className="hidden text-soft lg:inline">{l.note}</span></li>)}
                  </ul>
                </GlassFloatingCard>
              </div>
            </div>
          </div>
          {/* Scene index */}
          <div role="group" aria-label="Scenes" className="grid grid-cols-6 gap-1.5 py-5 lg:gap-3 lg:py-7">
            {scenes.map((s, i) => (
              <button key={s.key} type="button" onClick={() => go(i)} aria-current={active === i ? "step" : undefined} aria-label={`${s.key}: ${s.title}`} className="group pt-3 text-left">
                <span className={cn("block h-[3px] rounded-full transition-colors duration-300", i <= active ? "bg-brand" : "bg-border group-hover:bg-control")} />
                <span className={cn("t-tech mt-2 hidden transition-colors sm:block", active === i ? "text-foreground" : "text-soft")}>{s.key}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** On small screens the main device is already a phone, so the second shows the mechanic's view. */
function PhoneJobs() {
  return (
    <div className="mock" style={{ aspectRatio: "300 / 600" }}>
      <div className="mock-in bg-[#10231f] p-6 text-white" style={{ "--mock-w": 300 } as CSSProperties}>
        <p className="mt-4 font-display text-u40 leading-none font-medium">My jobs</p>
        {["Brake pads", "Battery", "Oil service"].map((t, i) => <p key={t} className={cn("mt-5 rounded-u12 p-5 text-u20", i ? "bg-white/10" : "bg-[#d8ed80] text-[#182b28]")}>{t}<span className="block text-u16 opacity-75">{["In progress", "Next", "14:00"][i]}</span></p>)}
      </div>
    </div>
  );
}

function LayerArt({ index, compact }: { index: number; compact: boolean }) {
  const [w, h] = compact ? [360, 600] : [960, 600];
  const nodes = compact ? [[70, 120], [180, 220], [290, 120], [290, 360]] : [[190, 150], [480, 260], [770, 150], [826, 366]];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full text-brand" fill="none" stroke="currentColor" strokeWidth="4">
      {index === 0 && <>{nodes.map(([x, y], i) => i > 0 && <path key={i} d={`M${nodes[i - 1][0]} ${nodes[i - 1][1]}L${x} ${y}`} />)}{nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="26" fill="var(--accent)" />)}</>}
      {index === 1 && nodes.map(([x, y], i) => <rect key={i} x={x - 52} y={y - 46} width="104" height="92" rx="16" fill={i === 3 ? "var(--accent)" : "var(--background)"} />)}
      {index === 2 && nodes.slice(0, 3).map(([x, y], i) => <g key={i}>{[44, 22, 0].map((o) => <ellipse key={o} cx={x} cy={y + o} rx="58" ry="30" fill={o ? "var(--background)" : "var(--accent)"} />)}</g>)}
      {index === 3 && <>{[0, 1, 2, 3].map((i) => <circle key={i} cx={w / 2} cy={h * 0.42} r={40 + i * 48} strokeDasharray={i % 2 ? "10 12" : undefined} />)}<circle cx={w / 2} cy={h * 0.42} r="22" fill="var(--accent)" /></>}
    </svg>
  );
}
