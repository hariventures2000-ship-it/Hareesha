"use client";
import { useState } from "react";
import { techByBuild, techLayers } from "@/content/technologies";
import { cn } from "@/lib/utils";

export function TechEcosystem() {
  const [build, setBuild] = useState<string | null>("A website");
  const lit = build ? techByBuild[build] : null;
  return (
    <section aria-labelledby="tech" className="section border-t border-border">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="tech" className="t-section max-w-[12ch]">Tools picked for the job.</h2>
          <div className="lg:justify-self-end">
            <p className="mb-4 text-soft">Choose what you want to build to see a typical set.</p>
            <div role="group" aria-label="What you want to build" className="flex flex-wrap gap-2">
              {Object.keys(techByBuild).map((b) => <button key={b} type="button" aria-pressed={build === b} onClick={() => setBuild(build === b ? null : b)} className={cn("h-11 rounded-full border px-4.5 text-[0.9688rem] transition-colors", build === b ? "border-brand bg-brand text-on-brand" : "border-control hover:border-foreground")}>{b}</button>)}
            </div>
          </div>
        </div>
        <dl className="mt-12 border-t border-border lg:mt-16">
          {techLayers.map((l) => (
            <div key={l.layer} className="grid gap-x-8 gap-y-3 border-b border-border py-6 lg:grid-cols-[17rem_1fr] lg:py-7">
              <dt><span className="font-display text-xl tracking-tight">{l.layer}</span><span className="block text-soft">{l.note}</span></dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1 font-display text-[clamp(1.3rem,2.3vw,2.1rem)] leading-tight tracking-[-0.025em] lg:gap-x-8">
                {l.items.map((t) => { const on = !lit || lit.includes(t); return <span key={t} className={cn("inline-flex items-center gap-2 transition-colors duration-500", on ? "text-foreground" : "text-soft")}>{lit && on && <span aria-hidden className="size-2 rounded-full bg-brand" />}{t}{lit && on && <span className="sr-only"> (used)</span>}</span>; })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
