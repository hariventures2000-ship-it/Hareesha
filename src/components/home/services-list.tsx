"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Flow } from "@/components/flow/flow";
import type { SceneId } from "@/components/flow/scenes";
import { Browser, Phone } from "@/components/mockups/frame";
import { LedgerMobile, LoomfolkDesktop, NadiAlert, NadiQueue, SaltlineDesktop } from "@/components/mockups/others";
import { TorqueDesktop } from "@/components/mockups/torque";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { CloudDiagram, HealthDiagram } from "./diagrams";

const previews: Record<string, { scene: SceneId; dark?: boolean; node: ReactNode }> = {
  "web-development": { scene: "mosaic", node: <Browser className="w-[84%]"><SaltlineDesktop /></Browser> },
  "mobile-app-development": { scene: "ripple", node: <div className="flex w-[74%] items-start gap-[6%]"><Phone className="w-1/2"><NadiQueue /></Phone><Phone className="mt-[14%] w-1/2"><NadiAlert /></Phone></div> },
  "custom-software": { scene: "gates", node: <Browser className="w-[84%]"><TorqueDesktop /></Browser> },
  ecommerce: { scene: "cloth", node: <Browser className="w-[84%]"><LoomfolkDesktop /></Browser> },
  "ui-ux-design": { scene: "orb", node: <Phone className="w-[38%] rotate-6"><LedgerMobile /></Phone> },
  "cloud-integration": { scene: "contour", dark: true, node: <CloudDiagram /> },
  maintenance: { scene: "strands", node: <div className="grid w-[82%] place-items-center rounded-3xl bg-accent py-[9%] shadow-[0_40px_80px_-36px_rgb(13_23_21/0.6)]"><HealthDiagram /></div> },
};
const ease = [0.16, 1, 0.3, 1] as const;

/** Services beside a live stage. The stage follows the pointer, the keyboard, or the row you have scrolled to. */
export function ServicesList() {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const over = useRef(false);

  // The row lights at once; the stage waits until the pointer settles, so sweeping down the list stays light.
  useEffect(() => { const t = setTimeout(() => setShown(at), 90); return () => clearTimeout(t); }, [at]);
  useEffect(() => {
    const rows = [...list.current!.children];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !over.current) setAt(rows.indexOf(e.target)); }), { rootMargin: "-46% 0px -46% 0px" });
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const s = services[shown], p = previews[s.slug];
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
      <ul ref={list} onPointerEnter={(e) => { over.current = e.pointerType === "mouse"; }} onPointerLeave={() => { over.current = false; }} className="border-t border-border">
        {services.map((x, i) => { const on = at === i; return (
          <li key={x.slug} className="relative isolate border-b border-border">
            <span aria-hidden className={cn("absolute inset-0 -z-10 hidden origin-left bg-brand transition-transform duration-500 ease-out-expo lg:block", !on && "scale-x-0")} />
            <Link href={`/services/${x.slug}`} onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)} onFocus={() => setAt(i)} className={cn("grid grid-cols-[1fr_auto] items-center gap-4 py-5 transition-[padding,color] duration-500 ease-out-expo lg:py-6.5", on && "lg:px-7 lg:text-on-brand")}>
              <span><span className="block font-display text-[clamp(1.5rem,2.5vw,2.35rem)] leading-[1.1] tracking-[-0.03em]">{x.title}</span><span className={cn("mt-1.5 block text-soft transition-colors duration-500", on && "lg:text-on-brand")}>{x.line}</span></span>
              <ArrowUpRight aria-hidden className={cn("size-7 transition-transform duration-500 ease-out-expo max-lg:text-brand", on ? "lg:rotate-45" : "lg:scale-0")} />
              <span aria-hidden className={cn("relative col-span-2 mt-2 grid h-60 place-items-center overflow-hidden rounded-2xl border border-border bg-background lg:hidden", previews[x.slug].dark && "on-dark")}><Flow scene={previews[x.slug].scene} cloth="indigo" detail={0.6} className="absolute inset-0" /><span className="relative grid w-[70%] place-items-center">{previews[x.slug].node}</span></span>
            </Link>
          </li>); })}
      </ul>
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full [perspective:1400px]">
          <MotionConfig reducedMotion="user">
            <AnimatePresence initial={false}>
              <motion.div key={s.slug} className={cn("absolute inset-0 grid place-items-center overflow-hidden rounded-[2rem] border border-border bg-background shadow-[0_50px_100px_-50px_rgb(13_23_21/0.6)]", p.dark && "on-dark")}
                initial={{ rotateY: 64, x: 120, scale: 0.86, opacity: 0, zIndex: 2 }} animate={{ rotateY: 0, x: 0, scale: 1, opacity: 1, zIndex: 2 }} exit={{ rotateY: -48, x: -90, scale: 0.84, opacity: 0, zIndex: 1 }} transition={{ duration: 0.7, ease }}>
                <Flow scene={p.scene} cloth="indigo" className="absolute inset-0" />
                <motion.div className="relative grid w-full place-items-center" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease, delay: 0.14 }}>{p.node}</motion.div>
              </motion.div>
            </AnimatePresence>
          </MotionConfig>
        </div>
      </div>
    </div>
  );
}
