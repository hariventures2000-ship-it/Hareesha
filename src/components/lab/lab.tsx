"use client";
import { motion, MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Flow } from "@/components/flow/flow";
import { Tabs } from "@/components/ui/tabs";
import { gsap, useGSAP } from "@/lib/gsap";
import { BookingDemo } from "./booking";
import { DashboardDemo } from "./dashboard";
import { ShopDemo } from "./shop";

const Enter = ({ children }: { children: React.ReactNode }) => <motion.div initial={{ opacity: 0, y: 40, rotateX: -10, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transitionEnd: { transform: "none", filter: "none" } }} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;

export function ProductLab() {
  const root = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  // The first demo starts again when it comes into view, so its opening is not played to an empty room.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (!screen.current!.contains(document.activeElement)) setSeen(true); }, { threshold: 0.12 });
    io.observe(screen.current!);
    return () => io.disconnect();
  }, []);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The screen stands up out of the floor as it is reached
      gsap.fromTo("[data-screen]", { rotationX: 34, scale: 0.84, y: 90, transformPerspective: 1500, transformOrigin: "50% 0%" }, { rotationX: 0, scale: 1, y: 0, ease: "power1.out", clearProps: "transform", scrollTrigger: { trigger: "[data-screen]", start: "top 100%", end: "top 32%", scrub: 0.4 } });
      gsap.fromTo("[data-glow]", { yPercent: -14 }, { yPercent: 14, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: root });
  return (
    <section ref={root} id="lab" aria-labelledby="lab-title" className="section relative overflow-hidden border-t border-border">
      <div data-glow aria-hidden className="absolute inset-x-0 top-[22%] h-[78%] opacity-70 [mask-image:linear-gradient(transparent_14%,black_42%,black_72%,transparent)]"><Flow scene="strands" className="h-full w-full" detail={0.6} /></div>
      <div className="wrap relative">
        <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="lab-title" className="t-section max-w-[13ch]">Don’t take our word for it. Use it.</h2>
          <p className="t-lead max-w-[46ch] lg:justify-self-end">Three products, working in this page. All names, prices and records are sample data, and nothing you enter leaves your browser.</p>
        </div>
        <div ref={screen} data-still data-screen><MotionConfig reducedMotion="user">
          <Tabs label="Product demonstrations" panelClassName="mt-5 overflow-hidden rounded-[1.75rem] border border-border bg-surface text-foreground shadow-[0_60px_120px_-50px_rgb(13_23_21/0.6)]" items={[
            { label: "Dashboard", content: <Enter key={seen ? "d" : "d0"}><DashboardDemo /></Enter> },
            { label: "Booking", content: <Enter key="b"><BookingDemo /></Enter> },
            { label: "Online store", content: <Enter key="s"><ShopDemo /></Enter> },
          ]} />
        </MotionConfig></div>
      </div>
    </section>
  );
}
