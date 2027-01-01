import Link from "next/link";
import { Legal } from "@/components/layout/legal";
import { Placeholder } from "@/components/ui/placeholder";
import { company } from "@/content/site";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Terms of use", path: "/terms", description: "The terms that apply when you use the HAREESHA website." });
export default function Terms() {
  return <Legal title="Terms of use" lead="The terms that apply when you use this website. Client projects are covered by a separate written agreement." sections={[
    { h: "Using this website", body: <p>You may browse this website and contact us about our services. Please do not misuse it, for example by attempting to disrupt it, gain access to systems behind it or send unlawful material through its forms.</p> },
    { h: "Concept projects and demonstrations", body: <p>Projects marked as concepts feature imaginary businesses. Product demonstrations use sample data, take no payments and create no orders or bookings.</p> },
    { h: "Enquiries and briefs", body: <p>Sending an enquiry or project brief does not create a contract. Budget ranges and dates you choose are starting points. A price is binding only when it appears in a written agreement accepted by both sides.</p> },
    { h: "Content", body: <p>The design, text and illustrations on this website belong to {company.name} or are used with permission. Articles offer general guidance and are not professional advice for your situation.</p> },
    { h: "Liability", body: <p>We take care to keep this website accurate and available, but provide it without guarantees. Nothing in these terms limits liability that cannot be limited by law.</p> },
    { h: "Governing law", body: <p>{company.jurisdiction ? `These terms are governed by the laws of ${company.jurisdiction}.` : <Placeholder>Governing law to be added</Placeholder>}</p> },
    { h: "Questions", body: <p>Please use the <Link className="link" href="/contact">contact page</Link>.</p> },
  ]} />;
}
