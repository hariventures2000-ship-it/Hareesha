import { ButtonLink } from "@/components/ui/button";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return <section className="drafting"><div className="wrap flex min-h-[85svh] flex-col justify-center py-36"><h1 className="t-page max-w-[12ch]">This page isn’t part of the plan.</h1><p className="t-lead mt-7 max-w-[44ch]">The address may have changed, or the link may be incomplete.</p><div className="mt-9 flex flex-wrap gap-3"><ButtonLink href="/">Go to the homepage</ButtonLink><ButtonLink href="/work" variant="outline">See our work</ButtonLink></div></div></section>;
}
