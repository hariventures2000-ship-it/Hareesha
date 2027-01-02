import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleRow } from "@/components/insights-list";
import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { ReadingBar } from "@/components/motion/reading-bar";
import { JsonLd } from "@/components/ui/json-ld";
import { articles, getArticle, readingMinutes } from "@/content/insights";
import { company, siteUrl } from "@/content/site";
import { breadcrumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { ...pageMeta({ title: a.title, description: a.summary, path: `/insights/${a.slug}`, type: "article", publishedTime: a.published }), authors: [{ name: a.author.name }] } : {};
}
export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <>
      <article>
        <ReadingBar />
        <PageHead scene={(["contour", "ripple", "strands", "mosaic", "gates", "orb"] as const)[articles.indexOf(a) % 6]} title={a.title} lead={a.summary} back={{ href: "/insights", label: "All insights" }}>
          <p className="mt-9 flex flex-wrap gap-x-7 gap-y-1 text-soft"><span>{a.topic}</span><span>By {a.author.name}</span><time dateTime={a.published}>{new Date(`${a.published}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time><span>{readingMinutes(a)} min read</span></p>
        </PageHead>
        <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <nav aria-label="In this article" className="hidden lg:col-span-3 lg:block"><div className="sticky top-32"><p className="mb-3 font-display text-lg tracking-tight">In this article</p><ul>{a.sections.map((s) => <li key={s.heading}><a href={`#${id(s.heading)}`} className="block py-1.5 text-soft hover:text-foreground">{s.heading}</a></li>)}</ul></div></nav>
          <div className="max-w-[66ch] text-[1.125rem] leading-[1.7] lg:col-span-8 lg:col-start-5">
            <p className="text-[clamp(1.25rem,1.7vw,1.55rem)] leading-[1.45] tracking-[-0.01em]">{a.intro}</p>
            {a.sections.map((s) => <section key={s.heading} id={id(s.heading)} className="mt-12"><h2 className="text-[clamp(1.6rem,2.4vw,2.2rem)]">{s.heading}</h2>{s.paragraphs.map((p) => <p key={p} className="mt-4">{p}</p>)}{s.list && <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-brand">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}</section>)}
            <footer className="mt-16 rounded-2xl border border-border bg-surface p-6 text-base"><p className="font-display text-lg tracking-tight">About the author</p><p className="mt-1.5 text-soft">{a.author.name}. {a.author.about}</p></footer>
          </div>
        </div>
      </article>
      <section aria-labelledby="rel" className="section border-t border-border"><div className="wrap"><h2 id="rel" className="t-section mb-10">Related reading</h2><ul className="border-b border-border">{a.related.map((r) => <li key={r}><ArticleRow a={getArticle(r)!} /></li>)}</ul></div></section>
      <Cta />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, datePublished: a.published, articleSection: a.topic, mainEntityOfPage: `${siteUrl}/insights/${a.slug}`, author: { "@type": "Organization", name: a.author.name }, publisher: { "@type": "Organization", name: company.name, url: siteUrl } }} />
      <JsonLd data={breadcrumbs([{ name: "Insights", path: "/insights" }, { name: a.title, path: `/insights/${a.slug}` }])} />
    </>
  );
}
