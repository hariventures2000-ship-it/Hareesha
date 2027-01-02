import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { VisionBuilder } from "@/components/forms/vision-builder";
import { PageHead } from "@/components/layout/page-head";
import { Placeholder } from "@/components/ui/placeholder";
import { company } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({ title: "Contact", path: "/contact", description: "Tell HAREESHA about your project. Send a short enquiry or build a structured project brief in ten questions." });

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const brief = q.mode === "brief";
  const tab = (on: boolean) => cn("flex min-h-12 items-center rounded-full px-5 py-2 whitespace-nowrap transition-colors max-sm:px-3.5 max-sm:text-[0.9375rem]", on ? "bg-brand text-on-brand" : "text-soft hover:text-foreground");
  return (
    <>
      <PageHead scene="ripple" short title={brief ? "Shape your idea into a brief." : "Tell us what you have in mind."} lead={brief ? "Ten short questions. You can go back at any time and check everything before it is sent." : "Share as much as you know. Rough ideas are welcome, and there is no obligation."} />
      <div className="wrap grid gap-14 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-8">
          <nav aria-label="Ways to get in touch" className="mb-10 inline-flex flex-wrap rounded-[1.75rem] border border-border bg-surface p-1"><Link href="/contact" scroll={false} aria-current={brief ? undefined : "page"} className={tab(!brief)}>Short enquiry</Link><Link href="/contact?mode=brief" scroll={false} aria-current={brief ? "page" : undefined} className={tab(brief)}>Project Vision Builder</Link></nav>
          {brief ? <VisionBuilder /> : <ContactForm projectType={typeof q.type === "string" ? q.type : undefined} />}
        </div>
        <aside className="lg:col-span-3 lg:col-start-10"><div className="lg:sticky lg:top-32">
          <h2 className="text-xl">What happens next</h2>
          <ol className="mt-4">{["We read what you send and note any questions.", "We reply by email to arrange a conversation.", "If we are a good fit, you receive a written proposal."].map((t) => <li key={t} className="border-t border-border py-3.5 text-soft">{t}</li>)}</ol>
          <h2 className="mt-8 text-xl">Other ways to reach us</h2>
          <ul className="mt-4 space-y-2.5"><li>{company.email ? <a className="link" href={`mailto:${company.email}`}>{company.email}</a> : <Placeholder>Email to be added</Placeholder>}</li><li>{company.phone ? <a className="link" href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a> : <Placeholder>Phone to be added</Placeholder>}</li></ul>
        </div></aside>
      </div>
    </>
  );
}
