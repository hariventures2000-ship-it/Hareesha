/**
 * COMPANY DETAILS: edit this file first.
 *
 * Anything set to `null` (or `placeholder: true`) is unknown. The site shows a
 * dashed "to be added" marker in its place and never invents a value.
 */
export type Social = { label: string; href: string };
export type Person = { name: string; role: string; bio: string; placeholder?: boolean };

export const company = {
  name: "HAREESHA",
  category: "Digital Product Engineering and Creative Technology Studio",
  tagline: "Ideas into Experiences. Technology into Impact.",
  headline: "From bold ideas to digital realities.",
  description:
    "We design, engineer and deliver digital experiences that help businesses evolve, operate smarter and grow without limits.",
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  /** Registered legal entity name, used in the privacy policy and terms. */
  legalName: null as string | null,
  /** Country/state whose law governs the terms. */
  jurisdiction: null as string | null,
  social: [] as Social[],
};

/** Shown on the About page. Replace with the real founding story. */
export const companyStory: string | null = null;

export const team: Person[] = [
  { name: "Founder name", role: "Role to be added", bio: "Two or three sentences on background, focus and what clients work with them on.", placeholder: true },
  { name: "Team member name", role: "Role to be added", bio: "Two or three sentences on background, focus and what clients work with them on.", placeholder: true },
  { name: "Team member name", role: "Role to be added", bio: "Two or three sentences on background, focus and what clients work with them on.", placeholder: true },
];

export const mission =
  "To turn business ideas into digital products that people find easy to use and teams find easy to run.";
export const vision =
  "A world where a good idea is never held back by the technology it needs, whatever the size of the business behind it.";

export const values = [
  { title: "Clarity before code", text: "We write down what a product must do, and what it will not do, before anyone builds it." },
  { title: "Show the work", text: "You see working software early and often. A demo settles more questions than a status report." },
  { title: "Own the details", text: "Empty states, error messages and slow connections are part of the product, so we design them too." },
  { title: "Leave it maintainable", text: "Readable code, documented decisions and accounts in your name. You should never be locked in." },
];

export const philosophy = [
  { title: "Choose boring foundations", text: "Proven databases, typed code and mainstream frameworks. Novelty goes where your customers will notice it." },
  { title: "Build the riskiest part first", text: "The integration nobody is sure about, or the screen everything depends on, gets tested in the first weeks." },
  { title: "Treat speed as a feature", text: "We set performance limits at the start and check against them on ordinary phones and networks." },
  { title: "Make it work for everyone", text: "Keyboard access, contrast and screen-reader support are built in with each component." },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/insights" },
];

// Without NEXT_PUBLIC_SITE_URL, a Vercel build uses the project's own production address.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/$/, "");
