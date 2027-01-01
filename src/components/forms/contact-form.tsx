"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { sendEnquiry } from "@/lib/enquiry/client";
import { budgets, projectTypes, timelines } from "@/lib/enquiry/options";
import { contactSchema, type ContactInput } from "@/lib/enquiry/schema";
import { Choices, Field, FilePicker, Honeypot, Sent } from "./fields";

export function ContactForm({ projectType }: { projectType?: string }) {
  const { register, control, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", country: "", description: "", features: "", urls: "", projectType: projectTypes.find((p) => p === projectType) },
  });
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [trap, setTrap] = useState("");
  const [problem, setProblem] = useState("");
  const [sent, setSent] = useState<{ reference: string; emailSent: boolean } | null>(null);
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);

  const submit = (e: FormEvent) => handleSubmit(async (data) => {
    setProblem(""); setFileError("");
    const r = await sendEnquiry({ kind: "enquiry", ...data }, files, { website: trap, elapsed: (Date.now() - opened.current) / 1000 });
    if (r.ok) return setSent(r);
    setProblem(r.message);
    for (const [k, m] of Object.entries(r.fields ?? {})) { if (k === "files") setFileError(m); else setError(k as keyof ContactInput, { message: m }); }
  }, () => setProblem("Some answers need attention. They are marked above."))(e);

  if (sent) return <Sent {...sent} />;
  const err = (k: keyof ContactInput) => errors[k]?.message;
  return (
    <form onSubmit={submit} noValidate className="relative space-y-12">
      <Honeypot value={trap} set={setTrap} />
      <section aria-labelledby="c1" className="space-y-6"><h2 id="c1" className="t-title">About you</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" error={err("name")}>{(a) => <input className="field" autoComplete="name" {...a} {...register("name")} />}</Field>
          <Field label="Email" error={err("email")}>{(a) => <input className="field" type="email" autoComplete="email" {...a} {...register("email")} />}</Field>
          <Field label="Company" optional error={err("company")}>{(a) => <input className="field" autoComplete="organization" {...a} {...register("company")} />}</Field>
          <Field label="Country" error={err("country")}>{(a) => <input className="field" autoComplete="country-name" {...a} {...register("country")} />}</Field>
        </div>
      </section>
      <section aria-labelledby="c2" className="space-y-7"><h2 id="c2" className="t-title">About the project</h2>
        <Controller control={control} name="projectType" render={({ field }) => <Choices legend="What do you need?" name={field.name} options={projectTypes} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("projectType")} />} />
        <Field label="What should it do for your business?" hint="A few sentences is plenty. Describe the problem before the solution." error={err("description")}>{(a) => <textarea className="field min-h-36" {...a} {...register("description")} />}</Field>
        <Field label="Features it must have" optional error={err("features")}>{(a) => <textarea className="field min-h-20" {...a} {...register("features")} />}</Field>
        <Controller control={control} name="budget" render={({ field }) => <Choices legend="Approximate budget" name={field.name} options={budgets} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("budget")} />} />
        <Controller control={control} name="timeline" render={({ field }) => <Choices legend="Timeline" name={field.name} options={timelines} value={field.value ? [field.value] : []} onChange={([v]) => field.onChange(v)} error={err("timeline")} />} />
        <Field label="Links to sites or products you like" optional hint="Up to 5, one on each line." error={err("urls")}>{(a) => <textarea className="field min-h-20" placeholder="https://" {...a} {...register("urls")} />}</Field>
        <FilePicker files={files} setFiles={(f) => { setFiles(f); setFileError(""); }} error={fileError} />
      </section>
      <div className="border-t border-border pt-7">
        {problem && <p role="alert" className="mb-5 rounded-xl border border-danger px-4 py-3 text-danger">{problem}</p>}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4"><Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"}</Button><p className="max-w-[38ch] text-[0.9375rem] text-soft">We use these details only to respond. See our <Link href="/privacy" className="link">privacy policy</Link>.</p></div>
      </div>
    </form>
  );
}
