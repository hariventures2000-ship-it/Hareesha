import Link from "next/link";
import { Placeholder } from "@/components/ui/placeholder";
import { company, nav } from "@/content/site";
import { services } from "@/content/services";

const link = "inline-block py-1 text-soft transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-background text-foreground">
      <div className="wrap pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_0.7fr_1fr]">
          <div>
            <p className="max-w-[17ch] font-display text-3xl leading-[1.08] tracking-tight text-balance">{company.tagline}</p>
            <p className="mt-5 max-w-[38ch] text-soft">{company.description}</p>
          </div>
          <nav aria-labelledby="f-services">
            <h2 id="f-services" className="mb-4 text-lg tracking-tight">Services</h2>
            <ul>{services.map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="f-explore">
            <h2 id="f-explore" className="mb-4 text-lg tracking-tight">Explore</h2>
            <ul>{[...nav, { label: "Contact", href: "/contact" }].map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className="mb-4 text-lg tracking-tight">Contact</h2>
            <ul className="space-y-2.5">
              <li>{company.email ? <a className={link} href={`mailto:${company.email}`}>{company.email}</a> : <Placeholder>Email to be added</Placeholder>}</li>
              <li>{company.phone ? <a className={link} href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a> : <Placeholder>Phone to be added</Placeholder>}</li>
              <li>{company.address ? <address className="text-soft not-italic">{company.address}</address> : <Placeholder>Address to be added</Placeholder>}</li>
              {company.social.length ? company.social.map((s) => <li key={s.href}><a className={link} href={s.href} rel="noopener" target="_blank">{s.label}</a></li>) : <li><Placeholder>Social links to be added</Placeholder></li>}
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border py-6 text-[0.9375rem] text-soft">
          <p>© {new Date().getFullYear()} {company.legalName ?? company.name}</p>
          <ul className="flex gap-6"><li><Link className={link} href="/privacy">Privacy</Link></li><li><Link className={link} href="/terms">Terms</Link></li></ul>
        </div>
      </div>
      <p aria-hidden data-decorative className="-mb-[0.19em] text-center font-display text-[18.2vw] leading-[0.8] font-semibold tracking-[-0.055em] text-surface select-none">HAREESHA</p>
    </footer>
  );
}
