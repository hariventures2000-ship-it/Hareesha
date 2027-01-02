import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { extraScreen, screens } from "@/components/mockups";
import { Browser, Phone } from "@/components/mockups/frame";
import { Flow } from "@/components/flow/flow";
import { projectScene } from "@/components/flow/scenes";
import { Cascade, CascadeCard } from "@/components/motion/cascade";
import { Rise } from "@/components/motion/rise";
import { TextFill } from "@/components/motion/text-fill";
import { JsonLd } from "@/components/ui/json-ld";
import { KindTag, ProjectArt } from "@/components/work/project-card";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { breadcrumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? pageMeta({ title: `${p.title}: ${p.category} ${p.kind === "concept" ? "concept" : "project"}`, description: `${p.summary} ${p.kind === "concept" ? "A concept project by HAREESHA." : ""}`.trim(), path: `/work/${p.slug}` }) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const s = screens[p.slug], service = getService(p.service)!;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <PageHead scene={projectScene[p.slug]} title={p.title} lead={p.summary} back={{ href: "/work", label: "All work" }}>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"><KindTag kind={p.kind} /><span className="text-soft">{p.category}</span><span className="text-soft">{p.sector}</span></div>
      </PageHead>
      <div className="relative overflow-hidden" style={{ backgroundColor: s.backdrop }}><Flow scene={projectScene[p.slug]} className="absolute inset-0" /><div className="wrap relative py-12 lg:py-28"><Rise><Browser className="mx-auto max-w-6xl">{s.desktop}</Browser></Rise></div></div>
      <section aria-label="Overview" className="section"><div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7"><TextFill className="font-display text-[clamp(1.5rem,2.7vw,2.6rem)] leading-[1.2] tracking-[-0.025em]">{p.overview}</TextFill>{p.kind === "concept" && <p className="mt-6 max-w-[60ch] text-soft">{p.title} is a studio concept. The business is imaginary, and all names and figures in the screens are samples.</p>}</div>
        <dl className="lg:col-span-4 lg:col-start-9"><dt className="font-display text-xl tracking-tight">Technology</dt><dd className="mt-3 mb-8 flex flex-wrap gap-2">{p.technologies.map((t) => <span key={t} className="t-tech rounded-md border border-border bg-surface px-3 py-1.5">{t}</span>)}</dd><dt className="font-display text-xl tracking-tight">Service</dt><dd className="mt-2"><Link className="link" href={`/services/${service.slug}`}>{service.title}</Link></dd></dl>
      </div></section>
      <section aria-label="Problem and solution" className="border-y border-border"><div className="wrap grid lg:grid-cols-2">
        {[["The problem", p.problem], ["The solution", p.solution]].map(([t, x], i) => <div key={t} className={i ? "border-t border-border py-14 lg:border-t-0 lg:border-l lg:py-24 lg:pl-16" : "py-14 lg:py-24 lg:pr-16"}><h2 className="text-[clamp(1.8rem,3vw,2.9rem)]">{t}</h2><p className="mt-5 max-w-[52ch] text-lg text-soft">{x}</p></div>)}
      </div></section>
      <section aria-labelledby="feat" className="section"><div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="relative overflow-hidden rounded-3xl px-[12%] py-[9%]" style={{ backgroundColor: s.backdrop }}><Flow scene={projectScene[p.slug]} className="absolute inset-0" /><div className="relative flex items-start justify-center gap-[7%]"><Phone className={extraScreen[p.slug] ? "w-[47%]" : "w-[56%]"}>{s.mobile}</Phone>{extraScreen[p.slug] && <Phone className="mt-[12%] w-[47%]">{extraScreen[p.slug]}</Phone>}</div></div>
        <div><h2 id="feat" className="t-section">Features</h2><dl className="mt-9">{p.features.map((f) => <div key={f.title} className="border-t border-border py-5"><dt className="font-display text-xl tracking-tight">{f.title}</dt><dd className="mt-1 text-soft">{f.text}</dd></div>)}</dl></div>
      </div></section>
      <section aria-labelledby="dec" className="section border-y border-border bg-surface"><div className="wrap grid gap-10 lg:grid-cols-12"><h2 id="dec" className="t-section lg:col-span-4">Design decisions</h2><Cascade className="lg:col-span-8 lg:col-start-5">{p.decisions.map((d, n) => <CascadeCard key={d} i={n + 1} className="!min-h-[min(19rem,44svh)] content-end"><p className="max-w-[26ch] font-display text-[clamp(1.5rem,2.7vw,2.6rem)] leading-[1.08] tracking-[-0.03em]">{d}</p></CascadeCard>)}</Cascade></div></section>
      <section aria-labelledby="out" className="section"><div className="wrap grid gap-8 lg:grid-cols-12"><h2 id="out" className="t-section lg:col-span-4">Outcomes</h2><div className="lg:col-span-7 lg:col-start-6">{p.outcomes ? <dl className="grid gap-8 sm:grid-cols-2">{p.outcomes.map((o) => <div key={o.label}><dt className="text-soft">{o.label}</dt><dd className="font-display text-4xl">{o.value}</dd></div>)}</dl> : <p className="max-w-[52ch] text-lg text-soft">{p.title} has not been used by a real business, so there are no results to report. We publish figures only when a client has confirmed them.</p>}</div></div></section>
      <Link href={`/work/${next.slug}`} className="group block border-t border-border"><div className="wrap grid items-center gap-8 py-14 sm:grid-cols-2 lg:py-20"><div><p className="text-soft">Next project</p><p className="t-section mt-2 font-display font-medium">{next.title}</p></div><ProjectArt slug={next.slug} className="aspect-[2/1] rounded-3xl" /></div></Link>
      <Cta />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }, { name: p.title, path: `/work/${p.slug}` }])} />
    </>
  );
}
