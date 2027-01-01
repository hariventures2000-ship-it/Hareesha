import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { ProcessStrip } from "@/components/home/process-strip";
import { ServicesList } from "@/components/home/services-list";
import { TechEcosystem } from "@/components/home/tech";
import { Why } from "@/components/home/why";
import { ArticleRow } from "@/components/insights-list";
import { ProductLab } from "@/components/lab/lab";
import { Cta } from "@/components/layout/cta";
import { Team } from "@/components/layout/team";
import { Story } from "@/components/story/story";
import { Stream } from "@/components/motion/stream";
import { JsonLd } from "@/components/ui/json-ld";
import { ProjectCard } from "@/components/work/project-card";
import { articles } from "@/content/insights";
import { getProject } from "@/content/projects";
import { company, siteUrl } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: `${company.name} | ${company.category}`, description: company.description, path: "/" }),
  title: { absolute: `${company.name} | ${company.category}` },
};

export default function Home() {
  const [a, b, c] = ["torque", "nadi", "loomfolk"].map((s) => getProject(s)!);
  return (
    <Stream>
      <Hero />
      <Philosophy />
      <Story />
      <section aria-labelledby="services" className="section">
        <div className="wrap">
          <div className="mb-12 grid gap-6 lg:mb-20 lg:grid-cols-[1.2fr_1fr] lg:items-end"><h2 id="services" className="t-section max-w-[13ch]">What we design and build.</h2><p className="t-lead max-w-[44ch] lg:justify-self-end">Seven services that work on their own or together. Most projects draw on two or three.</p></div>
          <ServicesList />
        </div>
      </section>
      <section aria-labelledby="work" className="section border-t border-border">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-20">
            <div><h2 id="work" className="t-section max-w-[14ch]">Ideas we have built out.</h2><p className="t-lead mt-6 max-w-[52ch]">These are our own concept projects, designed around imaginary businesses to show how we think.</p></div>
            <Link href="/work" className="link inline-flex items-center gap-2 pb-2 text-lg">All work <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12">
            <div className="lg:col-span-12 [&_.aspect-\[4\/3\]]:lg:aspect-[2.1]"><ProjectCard p={a} /></div>
            <div className="lg:col-span-5"><ProjectCard p={b} /></div>
            <div className="lg:col-span-7 lg:mt-28"><ProjectCard p={c} /></div>
          </div>
        </div>
      </section>
      <ProductLab />
      <ProcessStrip />
      <Why />
      <TechEcosystem />
      <section aria-labelledby="team" className="section border-t border-border">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-20">
          <div><h2 id="team" className="t-section">The people you will work with.</h2><p className="mt-6 max-w-[40ch] text-soft">You deal directly with the people designing and building your product.</p><Link href="/about" className="link mt-7 inline-flex items-center gap-2 text-lg">About the studio <ArrowRight size={18} aria-hidden /></Link></div>
          <Team />
        </div>
      </section>
      <section aria-labelledby="insights" className="section border-t border-border">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14"><h2 id="insights" className="t-section max-w-[15ch]">Useful reading before you build.</h2><Link href="/insights" className="link inline-flex items-center gap-2 pb-2 text-lg">All insights <ArrowRight size={18} aria-hidden /></Link></div>
          <ul className="border-b border-border">{["writing-a-useful-project-brief", "app-or-mobile-website", "when-spreadsheets-stop-working"].map((s) => <li key={s}><ArticleRow a={articles.find((x) => x.slug === s)!} /></li>)}</ul>
        </div>
      </section>
      <Cta />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: company.name, url: siteUrl, description: company.description }} />
    </Stream>
  );
}
