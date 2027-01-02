import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { ProcessTimeline } from "@/components/process-timeline";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Process", path: "/process", description: "Seven stages from first conversation to ongoing improvement, with the purpose, your involvement and the deliverables at each one." });
export default function Process() {
  return <><PageHead scene="gates" title="From conversation to launch, and after." lead="Seven stages, each ending with a question we answer together. You always know what is happening, what you will receive and what we need from you." /><div className="section"><div className="wrap"><ProcessTimeline /></div></div><Cta title="Ready for stage one?" /></>;
}
