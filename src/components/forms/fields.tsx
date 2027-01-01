"use client";
import { Check, Copy, Paperclip, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { UPLOAD } from "@/lib/enquiry/options";
import { cn } from "@/lib/utils";

export function Field({ label, error, hint, optional, children, className }: {
  label: string; error?: string; hint?: string; optional?: boolean; className?: string;
  children: (a: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const by = [hint && `${id}h`, error && `${id}e`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-medium">{label}{optional && <span className="font-normal text-soft"> (optional)</span>}</label>
      {hint && <p id={`${id}h`} className="mb-2 text-[0.9375rem] text-soft">{hint}</p>}
      {children({ id, "aria-invalid": !!error, "aria-describedby": by })}
      {error && <p id={`${id}e`} className="mt-1.5 text-[0.9375rem] text-danger">{error}</p>}
    </div>
  );
}

/** Pill choices backed by real radio buttons or checkboxes. */
export function Choices({ legend, hideLegend, options, value, onChange, multiple, error, name }: {
  legend: string; hideLegend?: boolean; options: readonly string[]; value: string[]; onChange: (v: string[]) => void; multiple?: boolean; error?: string; name: string;
}) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? id : undefined}>
      <legend className={cn(hideLegend ? "sr-only" : "mb-2.5 font-medium")}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-control px-4.5 py-2 text-[0.9688rem] transition-colors hover:border-foreground has-checked:border-brand has-checked:bg-brand has-checked:text-on-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand">
            <input type={multiple ? "checkbox" : "radio"} name={name} value={o} checked={value.includes(o)} className="absolute inset-0 cursor-pointer opacity-0"
              onChange={(e) => onChange(multiple ? (e.target.checked ? [...value, o] : value.filter((v) => v !== o)) : [o])} />
            {o}
          </label>
        ))}
      </div>
      {error && <p id={id} role="alert" className="mt-2.5 text-[0.9375rem] text-danger">{error}</p>}
    </fieldset>
  );
}

export function FilePicker({ files, setFiles, error }: { files: File[]; setFiles: (f: File[]) => void; error?: string }) {
  const [local, setLocal] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const add = (list: FileList | null) => {
    const next = [...files, ...Array.from(list ?? [])];
    if (input.current) input.current.value = "";
    if (next.length > UPLOAD.maxFiles) return setLocal(`Attach up to ${UPLOAD.maxFiles} files`);
    if (next.some((f) => !/\.(pdf|png|jpe?g|webp)$/i.test(f.name))) return setLocal("Use PDF, PNG, JPG or WebP files");
    if (next.reduce((n, f) => n + f.size, 0) > UPLOAD.maxTotal) return setLocal("Attachments are over 4 MB in total");
    setLocal(""); setFiles(next);
  };
  const message = local || error;
  return (
    <div>
      <p className="mb-1.5 font-medium">Attachments <span className="font-normal text-soft">(optional)</span></p>
      <label htmlFor={id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-control px-4 py-4 transition-colors hover:border-foreground has-focus-visible:outline-2 has-focus-visible:outline-brand">
        <Paperclip size={18} aria-hidden className="shrink-0 text-brand" /><span>Choose files <span className="block text-[0.9375rem] text-soft">{UPLOAD.label}</span></span>
        <input ref={input} id={id} type="file" multiple accept={UPLOAD.accept} className="sr-only" aria-describedby={message ? `${id}e` : undefined} onChange={(e) => add(e.target.files)} />
      </label>
      {files.length > 0 && <ul className="mt-2">{files.map((f, i) => <li key={i} className="flex items-center justify-between gap-3 border-b border-border py-1 text-[0.9688rem]"><span className="truncate">{f.name} <span className="text-soft">{(f.size / 1024).toFixed(0)} KB</span></span><button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, n) => n !== i))} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-foreground/8"><X size={16} /></button></li>)}</ul>}
      {message && <p id={`${id}e`} role="alert" className="mt-1.5 text-[0.9375rem] text-danger">{message}</p>}
    </div>
  );
}

/** Invisible to people and assistive technology; form-filling bots tend to complete it. */
export function Honeypot({ value, set }: { value: string; set: (s: string) => void }) {
  return <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden"><label>Leave this empty<input tabIndex={-1} autoComplete="off" name="website" value={value} onChange={(e) => set(e.target.value)} /></label></div>;
}

export function Sent({ reference, emailSent, children }: { reference: string; emailSent: boolean; children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  return (
    <div role="status" tabIndex={-1} ref={(el) => { el?.focus({ preventScroll: true }); el?.scrollIntoView({ block: "center" }); }} className="rounded-3xl bg-brand p-7 text-on-brand outline-none sm:p-12">
      <span className="grid size-14 place-items-center rounded-full bg-accent text-on-accent"><Check aria-hidden /></span>
      <h2 className="t-section mt-7">Thank you. It’s with us.</h2>
      <p className="mt-5 max-w-[48ch]">{emailSent ? "We have emailed you a confirmation. " : "Your enquiry has been saved. "}Keep this reference in case you need to follow up.</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span data-testid="reference" className="font-mono text-2xl">{reference}</span>
        <Button size="sm" variant="accent" onClick={async () => { try { await navigator.clipboard.writeText(reference); setCopied(true); } catch { /* clipboard unavailable: the reference is on screen */ } }}><Copy size={15} aria-hidden />{copied ? "Copied" : "Copy"}</Button>
      </div>
      {children}
    </div>
  );
}
