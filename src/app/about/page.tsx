import Link from "next/link";
import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { Team } from "@/components/layout/team";
import { Placeholder } from "@/components/ui/placeholder";
import { services } from "@/content/services";
import { companyStory, mission, philosophy, values, vision } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About", path: "/about", description: "HAREESHA is a digital product engineering and creative technology studio. Read about our mission, values and the way we approach engineering." });

export default function About() {
  return (
    <>
      <PageHead title="A studio for ideas that need building." lead="HAREESHA designs and engineers digital products for businesses in India and around the world, from first launches to systems a whole company depends on." />
      <section aria-labelledby="story" className="section"><div className="wrap grid gap-8 lg:grid-cols-12">
        <h2 id="story" className="t-section lg:col-span-4">Our story</h2>
        <div className="space-y-6 text-[clamp(1.15rem,1.5vw,1.4rem)] leading-relaxed lg:col-span-7 lg:col-start-6">
          {companyStory ? <p>{companyStory}</p> : <><p>HAREESHA exists because good ideas are often let down by the way they are built. Design is done in one place, code in another, and the original purpose gets lost on the way.</p><p>We keep strategy, design and engineering together, so that the reason for a product is still visible in the finished thing.</p><p><Placeholder>Founding date and history to be added</Placeholder></p></>}
        </div>
      </div></section>
      <section aria-label="Mission and vision" className="bg-brand text-on-brand"><div className="wrap grid lg:grid-cols-2">
        {[["Mission", mission], ["Vision", vision]].map(([t, x], i) => <div key={t} className={i ? "border-t border-on-brand/25 py-14 lg:border-t-0 lg:border-l lg:py-28 lg:pl-16" : "py-14 lg:py-28 lg:pr-16"}><h2 className="text-xl">{t}</h2><p className="mt-5 max-w-[22ch] font-display text-[clamp(1.7rem,3vw,3rem)] leading-[1.1] tracking-[-0.03em]">{x}</p></div>)}
      </div></section>
      <section aria-labelledby="values" className="section"><div className="wrap">
        <h2 id="values" className="t-section max-w-[12ch]">What we hold to.</h2>
        <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:gap-y-20">{values.map((v, i) => <div key={v.title} data-settle className={i % 2 ? "lg:mt-20" : undefined}><h3 className="text-[clamp(1.6rem,2.8vw,2.7rem)]">{v.title}</h3><p className="mt-4 max-w-[42ch] text-lg text-soft">{v.text}</p></div>)}</div>
      </div></section>
      <section aria-labelledby="eng" className="on-dark section bg-background text-foreground"><div className="wrap grid gap-12 lg:grid-cols-12">
        <h2 id="eng" className="t-section lg:col-span-5">How we think about engineering</h2>
        <dl className="lg:col-span-6 lg:col-start-7">{philosophy.map((p) => <div key={p.title} className="border-t border-border py-7"><dt className="font-display text-2xl tracking-tight">{p.title}</dt><dd className="mt-2 max-w-[54ch] text-soft">{p.text}</dd></div>)}</dl>
      </div></section>
      <section aria-labelledby="people" className="section"><div className="wrap"><h2 id="people" className="t-section mb-12 lg:mb-16">Founders and team</h2><Team /></div></section>
      <section aria-labelledby="cap" className="section border-t border-border"><div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 id="cap" className="t-section">What we can do</h2></div>
        <ul className="lg:col-span-7 lg:col-start-6">{services.map((s) => <li key={s.slug} className="border-t border-border"><Link href={`/services/${s.slug}`} className="grid gap-1 py-5 transition-colors hover:text-brand sm:grid-cols-[1fr_1.2fr] sm:gap-6"><span className="font-display text-xl tracking-tight">{s.title}</span><span className="text-soft">{s.line}</span></Link></li>)}</ul>
      </div></section>
      <Cta />
    </>
  );
}
