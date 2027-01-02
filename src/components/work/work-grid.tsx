"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { categories, projects, type Category } from "@/content/projects";
import { cn } from "@/lib/utils";
import { Rise } from "@/components/motion/rise";
import { ProjectCard } from "./project-card";

export function WorkGrid() {
  const [cat, setCat] = useState<Category | "All">("All");
  const list = projects.filter((p) => cat === "All" || p.category === cat);
  return (
    <div>
      <div role="group" aria-label="Filter by category" className="mb-12 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("h-11 rounded-full border px-5 transition-colors", cat === c ? "border-brand bg-brand text-on-brand" : "border-control hover:border-foreground")}>{c}</button>)}
      </div>
      <p role="status" className="sr-only">{list.length} {list.length === 1 ? "project" : "projects"} shown</p>
      <ul data-still className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }} className={cn(list.length > 2 && i % 2 === 1 && "md:mt-24")}><Rise><ProjectCard p={p} level="h2" /></Rise></motion.li>)}
          {cat === "All" && <motion.li key="yours" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:mt-24"><Link href="/contact" className="group flex aspect-[4/3] flex-col justify-between rounded-3xl bg-accent p-7 text-on-accent lg:p-10"><span className="t-section max-w-[10ch] font-display font-medium">Yours could be next.</span><span className="inline-flex items-center gap-2 text-lg">Start a project <ArrowUpRight size={20} aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span></Link></motion.li>}
        </AnimatePresence>
      </ul>
    </div>
  );
}
