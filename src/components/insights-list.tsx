"use client";
import Link from "next/link";
import { useState } from "react";
import { articles, readingMinutes, topics, type Article, type Topic } from "@/content/insights";
import { cn } from "@/lib/utils";

export function ArticleRow({ a, level: H = "h3" }: { a: Article; level?: "h2" | "h3" }) {
  return (
    <Link href={`/insights/${a.slug}`} className="group relative grid gap-x-10 transition-[padding] duration-500 ease-out-expo lg:hover:pl-6 gap-y-2 border-t border-border py-7 lg:grid-cols-[12rem_1fr_24rem] lg:py-9">
      <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
      <p className="text-soft">{a.topic}<span className="lg:block"><span className="lg:hidden">, </span>{readingMinutes(a)} min read</span></p>
      <H className="max-w-[24ch] text-[clamp(1.5rem,2.5vw,2.4rem)] leading-[1.1] transition-colors group-hover:text-brand">{a.title}</H>
      <p className="max-w-[44ch] text-soft">{a.summary}</p>
    </Link>
  );
}
export function InsightsList() {
  const [t, setT] = useState<Topic | "All">("All");
  return (
    <div>
      <div role="group" aria-label="Filter by topic" className="mb-12 flex flex-wrap gap-2">
        {(["All", ...topics] as const).map((c) => <button key={c} type="button" aria-pressed={t === c} onClick={() => setT(c)} className={cn("h-11 rounded-full border px-5 transition-colors", t === c ? "border-brand bg-brand text-on-brand" : "border-control hover:border-foreground")}>{c}</button>)}
      </div>
      <ul className="border-b border-border">{articles.filter((a) => t === "All" || a.topic === t).map((a) => <li key={a.slug}><ArticleRow a={a} level="h2" /></li>)}</ul>
    </div>
  );
}
