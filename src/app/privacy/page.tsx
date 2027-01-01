import Link from "next/link";
import { Legal } from "@/components/layout/legal";
import { Placeholder } from "@/components/ui/placeholder";
import { company } from "@/content/site";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Privacy policy", path: "/privacy", description: "What information the HAREESHA website collects, why, and the choices you have." });
export default function Privacy() {
  return <Legal title="Privacy policy" lead="What this website collects, why we need it and what you can ask us to do with it." sections={[
    { h: "Who we are", body: <p>This website is operated by {company.legalName ?? company.name}. {!company.legalName && <Placeholder>Registered company name to be added</Placeholder>}</p> },
    { h: "What you send us", body: <p>When you submit an enquiry or project brief, we receive the details you enter: name, email address, company, country, project information, links and any files you attach. We use them to respond and to prepare a proposal if you ask for one.</p> },
    { h: "What is collected automatically", body: <><p>To prevent abuse of the form, we store a one-way hash of your IP address for about a day. The hash is used only to count recent submissions.</p><p>This website does not use advertising or analytics cookies. If you choose a light or dark theme, that choice is saved in your own browser.</p></> },
    { h: "Product demonstrations", body: <p>The demonstrations on our homepage run entirely in your browser. Nothing you type into them is sent to us.</p> },
    { h: "Who processes it", body: <p>We use service providers for hosting (Vercel), database and file storage (Supabase) and email delivery (Resend). They process information on our behalf and may do so outside your country. We do not sell personal information.</p> },
    { h: "How long we keep it", body: <p>We keep enquiries for as long as needed to respond and to maintain business records. <Placeholder>Retention period to be confirmed</Placeholder></p> },
    { h: "Your choices", body: <p>You can ask for a copy of your information, or ask us to correct or delete it. Use the <Link className="link" href="/contact">contact form</Link> and include your enquiry reference if you have one.</p> },
  ]} />;
}
