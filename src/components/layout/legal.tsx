import type { ReactNode } from "react";
import { PageHead } from "./page-head";
export function Legal({ title, lead, sections }: { title: string; lead: string; sections: { h: string; body: ReactNode }[] }) {
  return <><PageHead scene="contour" short title={title} lead={lead} /><div className="wrap py-16 lg:py-24"><div className="max-w-[68ch] lg:ml-[33%]">{sections.map((s) => <section key={s.h} className="mb-11"><h2 className="mb-3 text-2xl">{s.h}</h2><div className="space-y-4">{s.body}</div></section>)}</div></div></>;
}
