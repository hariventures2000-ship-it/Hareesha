"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { stages } from "@/content/process";
import { cn } from "@/lib/utils";

export function ProcessStrip() {
  const [at, setAt] = useState(0);
  const s = stages[at];
  return (
    <section aria-labelledby="proc" className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="proc" className="t-section max-w-[14ch]">Seven stages. No black box.</h2>
          <Link href="/process" className="link inline-flex items-center gap-2 pb-2 text-lg">See the full process <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <div role="group" aria-label="Process stages" className="mt-12 grid grid-cols-1 gap-1 sm:grid-cols-7 lg:mt-16">
          {stages.map((st, i) => (
            <button key={st.id} type="button" aria-pressed={at === i} onClick={() => setAt(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
              className={cn("relative flex items-center gap-4 rounded-xl px-4 py-3.5 text-left transition-colors duration-500 sm:h-44 sm:flex-col sm:items-start sm:justify-between lg:h-60 lg:px-5 lg:py-5", i === at ? "bg-brand text-on-brand" : i < at ? "bg-brand/16" : "bg-surface")}>
              <span className="t-tech">{i + 1}</span><span className="font-display text-xl tracking-tight sm:text-[clamp(0.95rem,1.75vw,1.75rem)]">{st.title}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-8 grid min-h-32 gap-x-10 gap-y-4 lg:grid-cols-[1fr_1.15fr]">
          <p className="t-title max-w-[22ch] font-display tracking-tight">{s.line}</p>
          <div><p className="max-w-[60ch]">{s.purpose}</p><p className="mt-3 max-w-[60ch] text-soft">Your part: {s.you}</p></div>
        </div>
      </div>
    </section>
  );
}
