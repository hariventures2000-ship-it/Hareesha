import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { WorkGrid } from "@/components/work/work-grid";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Work", path: "/work", description: "Concept projects by HAREESHA across web, mobile, e-commerce, custom software and product design." });
export default function Work() {
  return <><PageHead scene="mosaic" title="Work that shows its thinking." lead="Everything here is a concept project: a real design problem with an imaginary business. Client work will appear when we have permission to share it." /><section aria-label="Projects" className="py-16 lg:py-24"><div className="wrap"><WorkGrid /></div></section><Cta /></>;
}
