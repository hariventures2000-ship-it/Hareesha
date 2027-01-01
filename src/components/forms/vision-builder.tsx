"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { sendEnquiry } from "@/lib/enquiry/client";
import { budgets, featureOptions, industries, integrationOptions, platforms, projectTypes, timelines } from "@/lib/enquiry/options";
import { briefSchema, splitUrls, type BriefInput } from "@/lib/enquiry/schema";
import { cn } from "@/lib/utils";
import { Choices, Field, Honeypot, Sent } from "./fields";

const steps: { name: string; title: string; help?: string; fields: (keyof BriefInput)[] }[] = [
  { name: "Project", title: "What would you like to build?", fields: ["projectType"] },
  { name: "Industry", title: "Which industry are you in?", fields: ["industry"] },
  { name: "Audience", title: "Who will use it?", help: "Think about the main group first. What do they do, and where will they be when they use it?", fields: ["audience"] },
  { name: "Features", title: "What must it be able to do?", help: "Choose the essentials for a first release.", fields: ["features"] },
  { name: "Platforms", title: "Where should it run?", fields: ["platforms"] },
  { name: "Integrations", title: "What does it need to connect to?", fields: ["integrations"] },
  { name: "Budget", title: "What budget do you have in mind?", help: "A range helps us suggest something realistic. It is not a commitment.", fields: ["budget"] },
  { name: "Timeline", title: "When would you like it?", fields: ["timeline"] },
  { name: "Description", title: "Tell us the idea in your own words.", fields: ["description", "urls"] },
  { name: "Contact", title: "How can we reach you?", fields: ["name", "email", "company", "country"] },
];
const REVIEW = steps.length;
const pack = (list: string[], note: string) => [list.join(", "), note.trim()].filter(Boolean).join(". ");

const summarise = (v: BriefInput): [number, string, string][] => [
  [0, "Project type", v.projectType], [1, "Industry", v.industry], [2, "Audience", v.audience], [3, "Required features", v.features || "To be discussed"],
  [4, "Platforms", v.platforms.join(", ")], [5, "Integrations", v.integrations || "To be discussed"], [6, "Approximate budget", v.budget], [7, "Timeline", v.timeline],
  [8, "Description", v.description], [8, "Reference links", splitUrls(v.urls).join("\n") || "None"],
  [9, "Contact", [v.name, v.company, v.country, v.email].filter(Boolean).join("\n")],
];

export function VisionBuilder() {
  const { register, control, trigger, getValues, setValue, setError, handleSubmit, formState: { errors, isSubmitting } } = useForm<BriefInput>({
    resolver: zodResolver(briefSchema),
    defaultValues: { name: "", email: "", company: "", country: "", description: "", features: "", urls: "", industry: "", audience: "", platforms: [], integrations: "" },
  });
  const [step, setStep] = useState(0);
  const [editing, setEditing] = useState(false);
  const [features, setFeatures] = useState({ list: [] as string[], note: "" });
  const [links, setLinks] = useState({ list: [] as string[], note: "" });
  const [trap, setTrap] = useState("");
  const [problem, setProblem] = useState("");
  const [sent, setSent] = useState<{ reference: string; emailSent: boolean } | null>(null);
  const opened = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => { opened.current = Date.now(); }, []);
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const top = heading.current?.closest("form")?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({ top: top - 120 });
  }, [step]);

  const err = (k: keyof BriefInput) => errors[k]?.message;
  const to = (n: number) => { moved.current = true; setProblem(""); setStep(n); };
  const next = async () => {
    if (!(await trigger(steps[step].fields, { shouldFocus: true }))) return;
    to(editing ? REVIEW : step + 1); setEditing(false);
  };
  const submit = (e: FormEvent) => handleSubmit(async (data) => {
    setProblem("");
    const r = await sendEnquiry({ kind: "brief", ...data }, [], { website: trap, elapsed: (Date.now() - opened.current) / 1000 });
    if (r.ok) return setSent(r);
    const bad = Object.entries(r.fields ?? {});
    bad.forEach(([k, m]) => setError(k as keyof BriefInput, { message: m }));
    const at = steps.findIndex((s) => s.fields.some((f) => bad.some(([k]) => k === f)));
    if (at >= 0) { setEditing(true); to(at); } else setProblem(r.message);
  })(e);
  const download = () => {
    const md = `# Project brief${sent ? ` ${sent.reference}` : ""}\n\n` + summarise(getValues()).map(([, k, v]) => `## ${k}\n\n${v}\n`).join("\n") + "\nThis brief records what was requested. It is not a quotation.\n";
    const url = URL.createObjectURL(new Blob([md], { type: "text/markdown" }));
    Object.assign(document.createElement("a"), { href: url, download: `project-brief${sent ? `-${sent.reference}` : ""}.md` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (sent) return <Sent {...sent}><div className="mt-9 border-t border-on-brand/25 pt-6"><p className="mb-4 max-w-[48ch]">Your answers are ready as a structured brief you can keep or share with colleagues.</p><Button variant="accent" onClick={download}><Download size={17} aria-hidden />Download the brief</Button></div></Sent>;

  const s = steps[step];
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (step === REVIEW) void submit(e); else void next(); }} className="relative overflow-hidden rounded-3xl border border-border bg-surface">
      <Honeypot value={trap} set={setTrap} />
      <div className="flex items-center justify-between px-5 pt-6 sm:px-10 sm:pt-8"><p className="text-soft">{step === REVIEW ? "Review" : `${s.name}, step ${step + 1} of ${steps.length}`}</p></div>
      <div role="progressbar" aria-label="Brief progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step} className="mx-5 mt-4 flex gap-1 sm:mx-10">
        {steps.map((x, i) => <span key={x.name} className={cn("h-1 flex-1 rounded-full transition-colors duration-500", i < step ? "bg-brand" : i === step ? "bg-control" : "bg-border")} />)}
      </div>
      <div className="min-h-[24rem] px-5 py-8 sm:px-10 sm:py-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }}>
            <h2 ref={heading} tabIndex={-1} className="text-[clamp(1.75rem,3.2vw,2.75rem)] outline-none">{step === REVIEW ? "Does this look right?" : s.title}</h2>
            {step !== REVIEW && s.help && <p className="mt-3 max-w-[56ch] text-soft">{s.help}</p>}
            <div className="mt-7 space-y-6">
              {step === 0 && <Controller control={control} name="projectType" render={({ field }) => <Choices legend={s.title} hideLegend name="projectType" options={projectTypes} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("projectType")} />} />}
              {step === 1 && <Controller control={control} name="industry" render={({ field }) => <Choices legend={s.title} hideLegend name="industry" options={industries} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("industry")} />} />}
              {step === 2 && <Field label="Target audience" error={err("audience")}>{(a) => <textarea className="field min-h-36" {...a} {...register("audience")} />}</Field>}
              {step === 3 && <><Choices legend="Features" hideLegend multiple name="features" options={featureOptions} value={features.list} onChange={(list) => { const f = { ...features, list }; setFeatures(f); setValue("features", pack(f.list, f.note)); }} /><Field label="Anything else?" optional error={err("features")}>{(a) => <textarea className="field min-h-24" {...a} value={features.note} onChange={(e) => { const f = { ...features, note: e.target.value }; setFeatures(f); setValue("features", pack(f.list, f.note)); }} />}</Field></>}
              {step === 4 && <Controller control={control} name="platforms" render={({ field }) => <Choices legend={s.title} hideLegend multiple name="platforms" options={platforms} value={field.value} onChange={field.onChange} error={err("platforms")} />} />}
              {step === 5 && <><Choices legend="Integrations" hideLegend multiple name="integrations" options={integrationOptions} value={links.list} onChange={(list) => { const only = list.at(-1) === "None yet" ? ["None yet"] : list.filter((x) => x !== "None yet"); const l = { ...links, list: only }; setLinks(l); setValue("integrations", pack(l.list, l.note)); }} /><Field label="Name any specific systems" optional error={err("integrations")}>{(a) => <input className="field" {...a} value={links.note} onChange={(e) => { const l = { ...links, note: e.target.value }; setLinks(l); setValue("integrations", pack(l.list, l.note)); }} />}</Field></>}
              {step === 6 && <Controller control={control} name="budget" render={({ field }) => <Choices legend={s.title} hideLegend name="budget" options={budgets} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("budget")} />} />}
              {step === 7 && <Controller control={control} name="timeline" render={({ field }) => <Choices legend={s.title} hideLegend name="timeline" options={timelines} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("timeline")} />} />}
              {step === 8 && <><Field label="Description" hint="What problem does it solve, and what happens today without it?" error={err("description")}>{(a) => <textarea className="field min-h-40" {...a} {...register("description")} />}</Field><Field label="Links you would like us to see" optional error={err("urls")}>{(a) => <textarea className="field min-h-20" placeholder="https://" {...a} {...register("urls")} />}</Field></>}
              {step === 9 && <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={err("name")}>{(a) => <input className="field" autoComplete="name" {...a} {...register("name")} />}</Field>
                <Field label="Email" error={err("email")}>{(a) => <input className="field" type="email" autoComplete="email" {...a} {...register("email")} />}</Field>
                <Field label="Company" optional error={err("company")}>{(a) => <input className="field" autoComplete="organization" {...a} {...register("company")} />}</Field>
                <Field label="Country" error={err("country")}>{(a) => <input className="field" autoComplete="country-name" {...a} {...register("country")} />}</Field>
              </div>}
              {step === REVIEW && <><dl className="border-t border-border">{summarise(getValues()).map(([at, k, v]) => <div key={k} className="grid gap-x-6 gap-y-1 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr_auto]"><dt className="text-soft">{k}</dt><dd className="break-words whitespace-pre-line">{v}</dd><dd><button type="button" className="link text-brand" aria-label={`Edit ${k.toLowerCase()}`} onClick={() => { setEditing(true); to(at); }}>Edit</button></dd></div>)}</dl><p className="text-[0.9375rem] text-soft">This brief starts a conversation. It is not a quotation, and any price or date is agreed in writing later. See our <Link href="/privacy" className="link">privacy policy</Link>.</p></>}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      {problem && <p role="alert" className="mx-5 mb-5 rounded-xl border border-danger px-4 py-3 text-danger sm:mx-10">{problem}</p>}
      <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-5 sm:px-10">
        {step > 0 && !editing ? <button type="button" onClick={() => to(step - 1)} className="inline-flex h-11 items-center gap-1 pr-3 text-soft hover:text-foreground"><ChevronLeft size={18} aria-hidden />Back</button> : <span />}
        <Button type="submit" disabled={isSubmitting}>{step === REVIEW ? (isSubmitting ? "Sending…" : "Send the brief") : editing ? "Save and review" : step === REVIEW - 1 ? "Review brief" : "Continue"}</Button>
      </div>
    </form>
  );
}
