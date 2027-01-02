"use client";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** A see-through car. The parts a service touches light up. */
export function Car({ service, leaving }: { service?: string; leaving?: boolean }) {
  const on = (...ids: string[]) => ids.includes(service ?? "") || service === "full";
  const part = (lit: boolean) => cn("transition-all duration-700", lit ? "fill-accent/25 stroke-accent [filter:drop-shadow(0_0_7px_rgb(216_237_128/0.75))]" : "fill-transparent stroke-[#6b7f75]");
  return (
    <motion.svg viewBox="0 0 640 270" aria-hidden className="w-full max-w-2xl overflow-visible" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" animate={leaving ? { x: [0, -24, 1600] } : undefined} transition={{ duration: 2.2, times: [0, 0.22, 1], ease: ["easeOut", "easeIn"], delay: 1.5 }}>
      <ellipse cx="320" cy="238" rx="290" ry="13" className={cn(leaving ? "fill-foreground/8" : "fill-black/40")} />
      <motion.g animate={service && !leaving ? { y: [0, 5, 0] } : undefined} key={service} transition={{ duration: 0.5 }}>
        {/* Shell */}
        <path className={cn(leaving ? "fill-brand/10 stroke-brand" : "fill-white/[0.04] stroke-[#75c9b1]")} d="M36 196c-9-20-8-46 6-58 16-13 58-19 104-25 30-32 78-64 132-67 76-4 128 8 178 62 54 6 112 16 134 38 14 14 16 34 12 50H552a54 54 0 0 0-108 0H204a54 54 0 0 0-108 0z" />
        <path className={leaving ? "stroke-brand" : "stroke-[#75c9b1]/70"} d="M176 112c24-27 62-50 104-52l6 52zM304 59c56-2 92 8 126 54H312zM296 62v134M214 138h20M322 138h20M44 142c16 0 30 4 38 12M596 150c-16 0-26 4-32 10" />
        {/* Engine */}
        <g className={part(on("oil"))}><rect x="66" y="140" width="64" height="38" rx="6" /><path d="M76 140v-10h44v10M130 152h14v16h-14" /><path d="M98 148c-7 9-9 13-9 17a9 9 0 0 0 18 0c0-4-2-8-9-17z" /></g>
        {/* Battery */}
        <g className={part(on("battery"))}><rect x="152" y="126" width="36" height="25" rx="4" /><path d="M159 126v-5h7v5M174 126v-5h7v5M160 139h8M172 139h8M176 135v8" /></g>
        {/* Drive line */}
        <path className={part(on())} d="M188 182h262M236 174h62v17h-62zM470 120c30-4 60 0 76 10l-6 24h-60z" />
        {/* Wheels and discs */}
        {[150, 498].map((x) => <g key={x}>
          <circle cx={x} cy="196" r="42" className={cn(leaving ? "fill-foreground/10 stroke-foreground" : "fill-black/50 stroke-[#eff5f0]/80")} />
          <motion.g style={{ transformOrigin: `${x}px 196px` }} animate={leaving ? { rotate: 1440 } : { rotate: on("brakes") ? 360 : 0 }} transition={leaving ? { duration: 2, ease: "easeIn", delay: 1.5 } : { duration: 1.6, ease: [0.16, 1, 0.3, 1] }}>
            <circle cx={x} cy="196" r="25" className={part(on("brakes"))} />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={x + Math.round(Math.cos((a * Math.PI) / 180) * 1600) / 100} cy={196 + Math.round(Math.sin((a * Math.PI) / 180) * 1600) / 100} r="2.6" className={part(on("brakes"))} />)}
          </motion.g>
          <circle cx={x} cy="196" r="6" className={part(on("brakes"))} /><path className={part(on("brakes"))} d={`M${x + 18} 176a28 28 0 0 1 9 26l-9-3a18 18 0 0 0-6-16z`} />
        </g>)}
      </motion.g>
      {service === "full" && !leaving && <motion.g initial={{ x: 0, opacity: 0 }} animate={{ x: [0, 580], opacity: [0, 1, 1, 0] }} transition={{ duration: 2, ease: "easeInOut" }}><rect x="-40" y="24" width="70" height="214" fill="url(#scan)" /><path d="M30 20v222" className="stroke-accent" strokeWidth="3" /></motion.g>}
      <defs><linearGradient id="scan"><stop stopColor="#d8ed80" stopOpacity="0" /><stop offset="1" stopColor="#d8ed80" stopOpacity=".35" /></linearGradient></defs>
    </motion.svg>
  );
}
