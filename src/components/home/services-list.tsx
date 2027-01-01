"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Browser, Phone } from "@/components/mockups/frame";
import { LedgerMobile, LoomfolkDesktop, NadiAlert, NadiQueue, SaltlineDesktop } from "@/components/mockups/others";
import { TorqueDesktop } from "@/components/mockups/torque";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { CloudDiagram, HealthDiagram } from "./diagrams";

const previews: Record<string, { bg: string; node: ReactNode }> = {
  "web-development": { bg: "#9cc4c4", node: <Browser className="w-[86%]"><SaltlineDesktop /></Browser> },
  "mobile-app-development": { bg: "#f0b8a4", node: <div className="flex w-[74%] items-start gap-[6%]"><Phone className="w-1/2"><NadiQueue /></Phone><Phone className="mt-[14%] w-1/2"><NadiAlert /></Phone></div> },
  "custom-software": { bg: "#17675d", node: <Browser className="w-[86%]"><TorqueDesktop /></Browser> },
  ecommerce: { bg: "#d9c9ae", node: <Browser className="w-[86%]"><LoomfolkDesktop /></Browser> },
  "ui-ux-design": { bg: "#f7d64a", node: <Phone className="w-[38%] rotate-6"><LedgerMobile /></Phone> },
  "cloud-integration": { bg: "#16241f", node: <CloudDiagram /> },
  maintenance: { bg: "#d8ed80", node: <HealthDiagram /> },
};

export function ServicesList() {
  const [at, setAt] = useState(0);
  const p = previews[services[at].slug];
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:gap-16">
      <ul className="border-t border-border">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-border">
            <Link href={`/services/${s.slug}`} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 lg:py-6">
              <span>
                <span className={cn("block font-display text-[clamp(1.5rem,2.5vw,2.35rem)] leading-[1.1] tracking-[-0.03em] transition-[color,transform] duration-500 ease-out-expo lg:group-hover:translate-x-3", at === i ? "lg:text-foreground" : "lg:text-soft")}>{s.title}</span>
                <span className={cn("mt-1.5 block text-soft transition-transform duration-500 ease-out-expo lg:group-hover:translate-x-3")}>{s.line}</span>
              </span>
              <ArrowUpRight aria-hidden className={cn("text-brand transition-[opacity,transform] duration-300", at === i ? "lg:opacity-100" : "lg:-translate-x-2 lg:opacity-0")} />
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-3xl transition-colors duration-700" style={{ backgroundColor: p.bg }}>
          <AnimatePresence initial={false}>
            <motion.div key={at} className="absolute inset-0 grid place-items-center" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>{p.node}</motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
