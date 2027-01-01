import { z } from "zod";
import { budgets, projectTypes, timelines } from "./options";

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters`);
const pick = <T extends readonly [string, ...string[]]>(o: T, message: string) => z.enum(o, { error: message });

const isWebUrl = (s: string) => { try { const u = new URL(s); return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes("."); } catch { return false; } };
/** Accepts links separated by new lines, spaces or commas. */
export const splitUrls = (s: string) => s.split(/[\s,]+/).filter(Boolean);

const shared = {
  name: text(100).min(2, "Enter your name"),
  email: z.string().trim().max(200, "This email is too long").pipe(z.email("Enter an email address like name@example.com")),
  company: text(150),
  country: text(80).min(2, "Enter your country"),
  description: text(5000).min(20, "Tell us a little more, at least 20 characters"),
  features: text(2000),
  budget: pick(budgets, "Choose a budget range"),
  timeline: pick(timelines, "Choose a timeline"),
  urls: text(1000).refine((s) => splitUrls(s).length <= 5, "Add up to 5 links").refine((s) => splitUrls(s).every(isWebUrl), "Use full links that start with https://"),
};

export const contactSchema = z.object({ ...shared, projectType: pick(projectTypes, "Choose a project type") });
export type ContactInput = z.infer<typeof contactSchema>;

export const briefSchema = z.object({
  ...shared,
  projectType: pick(projectTypes, "Choose a project type"),
  industry: text(100).min(2, "Choose the closest industry"),
  audience: text(1000).min(5, "Describe who will use it"),
  platforms: z.array(text(40)).min(1, "Choose at least one platform").max(10),
  integrations: text(1000),
});
export type BriefInput = z.infer<typeof briefSchema>;

/** What the API accepts. `website` is a hidden field that only bots fill in. */
export const submissionSchema = z.discriminatedUnion("kind", [
  contactSchema.extend({ kind: z.literal("enquiry") }),
  briefSchema.extend({ kind: z.literal("brief") }),
]);
export type Submission = z.infer<typeof submissionSchema>;
export const guardSchema = z.object({ website: z.string().max(500), elapsed: z.number() });

export type ApiResult =
  | { ok: true; reference: string; emailSent: boolean }
  | { ok: false; message: string; fields?: Record<string, string> };
