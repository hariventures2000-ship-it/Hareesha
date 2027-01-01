import Link from "next/link";
import type { ReactNode } from "react";
export function PageHead({ title, lead, back, children }: { title: string; lead?: string; back?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <header className="drafting border-b border-border">
      <div className="wrap pt-36 pb-14 lg:pt-48 lg:pb-20">
        {back && <Link href={back.href} className="link mb-7 inline-block text-soft">{back.label}</Link>}
        <div className="grid gap-x-10 gap-y-7 lg:grid-cols-12 lg:items-end">
          <h1 key={title} className="t-page max-w-[14ch] lg:col-span-8">{title}</h1>
          {lead && <p className="t-lead max-w-[44ch] lg:col-span-4">{lead}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
