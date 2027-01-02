import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import type { SceneId } from "@/components/flow/scenes";
import { Cascade, CascadeCard } from "@/components/motion/cascade";
import { TextFill } from "@/components/motion/text-fill";
import { Faqs } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { ProjectArt, ProjectCard } from "@/components/work/project-card";
import { getProject } from "@/content/projects";
import { getService, services } from "@/content/services";
import { company, siteUrl } from "@/content/site";
import { projectTypes } from "@/lib/enquiry/options";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const scenes: Record<string, SceneId> = { "web-development": "mosaic", "mobile-app-development": "ripple", "custom-software": "gates", ecommerce: "cloth", "ui-ux-design": "orb", "cloud-integration": "contour", maintenance: "strands" };
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta({ title: s.title, description: `${s.line} ${s.intro}`.slice(0, 158).replace(/\s\S*$/, "…"), path: `/services/${s.slug}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const i = services.indexOf(s);
  const type = [projectTypes[0], projectTypes[1], projectTypes[2], projectTypes[3], projectTypes[4], projectTypes[5], projectTypes[6]][i];
  const next = services[(i + 1) % services.length];
  return (
    <>
      <PageHead scene={scenes[s.slug]} cloth="leaf" title={s.title} lead={s.line} back={{ href: "/services", label: "All services" }}>
        <ButtonLink href={`/contact?type=${encodeURIComponent(type)}`} size="lg" className="mt-9">Discuss your project</ButtonLink>
      </PageHead>
      <section aria-label="Introduction" className="section"><div className="wrap grid gap-12 lg:grid-cols-12">
        <TextFill className="font-display text-[clamp(1.5rem,2.7vw,2.6rem)] leading-[1.2] tracking-[-0.025em] lg:col-span-7">{s.intro}</TextFill>
        <div className="lg:col-span-4 lg:col-start-9"><h2 className="text-xl">Who it is for</h2><ul className="mt-4">{s.customers.map((c) => <li key={c} className="border-t border-border py-3.5">{c}</li>)}</ul></div>
      </div></section>
      <ProjectArt slug={s.work[0]} className="mx-auto aspect-[4/3] w-full sm:aspect-[2.2]" />
      <section aria-labelledby="problems" className="section"><div className="wrap">
        <h2 id="problems" className="t-section max-w-[14ch]">Problems this solves</h2>
        <Cascade className="mt-12 lg:mt-16">{s.problems.map((p, n) => <CascadeCard key={p.problem} i={n}><h3 className="max-w-[20ch] text-[clamp(1.8rem,4vw,3.8rem)] tracking-[-0.04em]">{p.problem}</h3><p className="max-w-[50ch] text-lg lg:justify-self-end lg:text-xl">{p.answer}</p></CascadeCard>)}</Cascade>
      </div></section>
      <section aria-labelledby="cap" className="section border-y border-border bg-surface"><div className="wrap">
        <h2 id="cap" className="t-section">Capabilities</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-16">{s.capabilities.map((c) => <div key={c.title}><h3 className="text-[1.7rem]">{c.title}</h3><p className="mt-2.5 max-w-[44ch] text-soft">{c.text}</p></div>)}</div>
        <div className="mt-16 grid gap-12 border-t border-border pt-12 lg:grid-cols-[1.6fr_1fr]">
          <div><h3 className="text-xl">Features we often include</h3><ul className="mt-5 grid gap-x-10 sm:grid-cols-2">{s.features.map((f) => <li key={f} className="border-b border-border py-2.5">{f}</li>)}</ul></div>
          <div><h3 className="text-xl">Tools</h3><p className="mt-5 max-w-[40ch] text-soft">We are not limited to one set of tools. We recommend what fits your product, your team and your budget, and explain why before work begins.</p></div>
        </div>
      </div></section>
      <section aria-labelledby="flow" className="section"><div className="wrap grid gap-10 lg:grid-cols-12">
        <h2 id="flow" className="t-section lg:col-span-4">How it runs</h2>
        <ol className="lg:col-span-7 lg:col-start-6">{s.workflow.map((w, n) => <li key={w.step} className="grid grid-cols-[3rem_1fr] border-t border-border py-7"><span aria-hidden className="t-tech pt-1.5 text-brand">{n + 1}</span><div><h3 className="text-2xl">{w.step}</h3><p className="mt-1.5 max-w-[54ch] text-soft">{w.text}</p></div></li>)}</ol>
      </div></section>
      <section aria-labelledby="rel" className="section border-t border-border"><div className="wrap"><h2 id="rel" className="t-section mb-12">Related work</h2><div className="grid gap-x-10 gap-y-14 md:grid-cols-2">{s.work.map((w) => <ProjectCard key={w} p={getProject(w)!} />)}</div></div></section>
      <section aria-labelledby="faq" className="section border-t border-border"><div className="wrap grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><h2 id="faq" className="t-section">Common questions</h2><ButtonLink variant="outline" href={`/services/${next.slug}`} className="mt-8">Next: {next.short}</ButtonLink></div><div className="lg:col-span-7 lg:col-start-6"><Faqs items={s.faqs} /></div></div></section>
      <Cta title={`Let’s talk about your ${({ "web-development": "website", "mobile-app-development": "app", "custom-software": "software", ecommerce: "store", "ui-ux-design": "product", "cloud-integration": "systems", maintenance: "product" } as Record<string, string>)[s.slug]}.`} type={type} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, url: `${siteUrl}/services/${s.slug}`, provider: { "@type": "Organization", name: company.name, url: siteUrl } }} />
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])} />
    </>
  );
}
