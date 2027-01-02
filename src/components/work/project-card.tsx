import Link from "next/link";
import { Browser, Phone } from "@/components/mockups/frame";
import { screens } from "@/components/mockups";
import { Flow } from "@/components/flow/flow";
import { projectScene } from "@/components/flow/scenes";
import { Tilt } from "@/components/motion/tilt";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export const KindTag = ({ kind }: { kind: Project["kind"] }) => (kind === "concept" ? <span className="rounded-full border border-control px-3 py-1 text-[0.875rem] whitespace-nowrap">Concept project</span> : null);

export function ProjectArt({ slug, className }: { slug: string; className?: string }) {
  const s = screens[slug];
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ backgroundColor: s.backdrop }}>
      <Flow scene={projectScene[slug]} detail={0.6} className="absolute inset-0" />
      <div className="absolute top-[13%] left-[7%] w-[76%] transition-transform duration-1000 ease-out-expo group-hover:-translate-y-2"><Browser>{s.desktop}</Browser></div>
      <div className="absolute right-[6%] bottom-[-9%] w-[21%] transition-transform duration-1000 ease-out-expo group-hover:-translate-y-5"><Phone>{s.mobile}</Phone></div>
    </div>
  );
}
export function ProjectCard({ p, className, level: H = "h3" }: { p: Project; className?: string; level?: "h2" | "h3" }) {
  return (
    <article className={className}>
      <Link href={`/work/${p.slug}`} className="group block">
        <Tilt><ProjectArt slug={p.slug} className="aspect-[4/3] rounded-3xl" /></Tilt>
        <div className="mt-5 flex items-start justify-between gap-4"><div><H className="t-title">{p.title}</H><p className="mt-1.5 max-w-[46ch] text-soft">{p.summary}</p></div><KindTag kind={p.kind} /></div>
      </Link>
    </article>
  );
}
