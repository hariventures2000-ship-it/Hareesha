"use client";
import { useRef } from "react";
import { Flow } from "@/components/flow/flow";
import type { SceneId } from "@/components/flow/scenes";
import type { ClothId } from "@/components/mockups/weave";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeadArt({ scene, cloth }: { scene: SceneId; cloth?: ClothId }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const head = ref.current!.closest("[data-head-root]")!;
      gsap.from("[data-art]", { scale: 1.35, opacity: 0, duration: 1.9, ease: "expo.out" });
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: head, start: "top top", end: "bottom top", scrub: true } })
        .to(ref.current, { yPercent: 22, scale: 1.18 }, 0)
        .to(head.querySelector("[data-head-copy]"), { yPercent: 26, opacity: 0, filter: "blur(10px)", ease: "power1.in" }, 0);
    });
  }, { scope: ref });
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 opacity-45 [mask-image:linear-gradient(to_top,transparent_18%,black_80%)] md:left-[36%] md:opacity-100 md:[mask-image:linear-gradient(100deg,transparent_8%,black_62%)]">
      <div data-art className="h-full w-full"><Flow scene={scene} cloth={cloth} className="h-full w-full" /></div>
    </div>
  );
}
