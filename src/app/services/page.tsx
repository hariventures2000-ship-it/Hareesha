import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { ServicesList } from "@/components/home/services-list";
import { ProcessStrip } from "@/components/home/process-strip";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Services", path: "/services", description: "Website, mobile app, custom software and e-commerce development, product design, cloud integration and maintenance from one studio." });
export default function Services() {
  return <><PageHead title="Seven ways we can help." lead="Choose the service closest to what you need. If you are not sure, describe the problem and we will suggest a starting point." /><section aria-label="All services" className="section"><div className="wrap"><ServicesList /></div></section><div className="border-t border-border"><ProcessStrip /></div><Cta /></>;
}
