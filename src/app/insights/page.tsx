import { InsightsList } from "@/components/insights-list";
import { Cta } from "@/components/layout/cta";
import { PageHead } from "@/components/layout/page-head";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Insights", path: "/insights", description: "Plain-language guides to websites, apps, software, design, AI, cloud and business technology." });
export default function Insights() {
  return <><PageHead scene="contour" title="Plain answers about building software." lead="Short guides for people who make decisions about technology. General advice, free of jargon." /><section aria-label="Articles" className="py-16 lg:py-24"><div className="wrap"><InsightsList /></div></section><Cta /></>;
}
