"use client";
import { useMemo, useState } from "react";
import { Check, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, inr } from "@/lib/utils";

const services = [
  { id: "oil", name: "Oil service", mins: 45, price: 1800, note: "Oil and filter change with a fluid check" },
  { id: "brakes", name: "Brake check", mins: 30, price: 600, note: "Pads, discs and brake fluid inspected" },
  { id: "full", name: "Full inspection", mins: 90, price: 2500, note: "Forty-point check with a written report" },
  { id: "battery", name: "Battery test", mins: 20, price: 300, note: "Charge, load and terminal test" },
];
const slots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
const steps = ["Service", "Date", "Details", "Review"];
const sample = { name: "Anita Sample", phone: "98765 43210", note: "Squeaks when braking in the morning" };

export function BookingDemo() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string>();
  const [date, setDate] = useState<number>();
  const [time, setTime] = useState<string>();
  const [info, setInfo] = useState({ name: "", phone: "", note: "" });
  const [tried, setTried] = useState(false);
  const days = useMemo(() => Array.from({ length: 12 }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i + 1); return d; }), []);
  const svc = services.find((s) => s.id === service);
  const day = date === undefined ? undefined : days[date];
  const taken = (d: number, s: number) => (d * 5 + s * 3) % 4 === 0;
  const errors = { name: info.name.trim().length < 2 ? "Enter a name" : "", phone: info.phone.replace(/\D/g, "").length < 10 ? "Enter a 10-digit phone number" : "" };
  const ready = [!!service, !!day && !!time, !errors.name && !errors.phone, true][step];
  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  const next = () => { if (!ready) { setTried(true); return; } setTried(false); setStep((s) => s + 1); };
  const reset = () => { setStep(0); setService(undefined); setDate(undefined); setTime(undefined); setInfo({ name: "", phone: "", note: "" }); setTried(false); };

  if (step === 4) return (
    <div role="status" className="grid min-h-[27rem] place-items-center p-8 text-center">
      <div>
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-on-accent"><Check size={28} aria-hidden /></span>
        <h4 className="mt-6 text-3xl">Booked for {day && fmt(day)}</h4>
        <p className="mx-auto mt-3 max-w-[42ch] text-soft">{svc?.name} at {time} for {info.name}. This is a demonstration, so nothing was sent or stored.</p>
        <Button variant="outline" className="mt-7" onClick={reset}>Book another</Button>
      </div>
    </div>
  );

  return (
    <div className="grid lg:grid-cols-[1fr_19rem]">
      <div className="flex min-h-[27rem] flex-col p-5 sm:p-8">
        <ol className="mb-7 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
          {steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={cn(i === step ? "font-medium" : "text-soft")}>{i < step && <Check size={14} aria-hidden className="mr-1 inline text-brand" />}{s}</li>)}
        </ol>
        {step === 0 && (
          <fieldset><legend className="mb-4 font-display text-2xl tracking-tight">What does the car need?</legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {services.map((s) => (
                <label key={s.id} className="cursor-pointer rounded-2xl border border-border p-4 transition-colors hover:border-control has-checked:border-brand has-checked:bg-brand/8 has-focus-visible:outline-2 has-focus-visible:outline-brand">
                  <input type="radio" name="svc" className="sr-only" checked={service === s.id} onChange={() => setService(s.id)} />
                  <span className="flex justify-between gap-3 font-medium">{s.name}<span>{inr(s.price)}</span></span><span className="mt-1 block text-[0.9375rem] text-soft">{s.note}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {step === 1 && (
          <div><h4 className="mb-4 text-2xl">When suits you?</h4>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" role="group" aria-label="Date">
              {days.map((d, i) => { const closed = d.getDay() === 0; return (
                <button key={i} type="button" disabled={closed} aria-pressed={date === i} aria-label={fmt(d) + (closed ? ", closed" : "")} onClick={() => { setDate(i); setTime(undefined); }}
                  className={cn("rounded-xl border py-2.5 text-center leading-tight transition-colors", date === i ? "border-brand bg-brand text-on-brand" : "border-border hover:border-control", closed && "border-dashed text-soft line-through")}>
                  <span className="block text-[0.8125rem]">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span><span className="font-display text-xl">{d.getDate()}</span>
                </button>); })}
            </div>
            {date !== undefined && <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6" role="group" aria-label="Time">
              {slots.map((t, i) => <button key={t} type="button" disabled={taken(date, i)} aria-pressed={time === t} onClick={() => setTime(t)} className={cn("h-11 rounded-full border text-[0.9375rem] tabular-nums transition-colors", time === t ? "border-brand bg-brand text-on-brand" : "border-border hover:border-control", taken(date, i) && "border-dashed text-soft line-through")}>{t}</button>)}
            </div>}
          </div>
        )}
        {step === 2 && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h4 className="text-2xl">Who is it for?</h4><Button size="sm" variant="outline" onClick={() => setInfo(sample)}>Use sample details</Button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(["name", "phone"] as const).map((f) => (
                <div key={f}><label htmlFor={`bk-${f}`} className="mb-1.5 block text-[0.9375rem] font-medium">{f === "name" ? "Name" : "Phone"}</label>
                  <input id={`bk-${f}`} className="field" autoComplete="off" inputMode={f === "phone" ? "tel" : undefined} value={info[f]} aria-invalid={tried && !!errors[f]} aria-describedby={tried && errors[f] ? `bk-${f}-e` : undefined} onChange={(e) => setInfo({ ...info, [f]: e.target.value })} />
                  {tried && errors[f] && <p id={`bk-${f}-e`} className="mt-1.5 text-[0.9375rem] text-danger">{errors[f]}</p>}</div>
              ))}
              <div className="sm:col-span-2"><label htmlFor="bk-note" className="mb-1.5 block text-[0.9375rem] font-medium">Anything we should know? <span className="font-normal text-soft">Optional</span></label><input id="bk-note" className="field" value={info.note} onChange={(e) => setInfo({ ...info, note: e.target.value })} /></div>
            </div>
          </div>
        )}
        {step === 3 && (
          <div><h4 className="mb-4 text-2xl">Check the booking</h4>
            <dl className="divide-y divide-border border-y border-border">
              {[["Service", svc?.name], ["Date", day && fmt(day)], ["Time", time], ["Name", info.name], ["Phone", info.phone], ["Note", info.note || "None"]].map(([k, v]) => <div key={k} className="grid grid-cols-[6rem_1fr] py-2.5"><dt className="text-soft">{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-7">
          {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-11 items-center gap-1 pr-3 text-soft hover:text-foreground"><ChevronLeft size={18} aria-hidden />Back</button> : <span />}
          <div className="flex items-center gap-4">
            {tried && !ready && step < 2 && <p role="alert" className="text-[0.9375rem] text-danger">{step === 0 ? "Choose a service first" : "Choose a date and time"}</p>}
            <Button onClick={next}>{step === 3 ? "Confirm booking" : "Continue"}</Button>
          </div>
        </div>
      </div>
      <aside aria-label="Booking summary" className="border-t border-border bg-background p-5 sm:p-8 lg:border-t-0 lg:border-l">
        <h4 className="text-lg">Your booking</h4>
        <p className="mt-4">{svc ? svc.name : <span className="text-soft">No service chosen yet</span>}</p>
        {svc && <p className="text-soft">About {svc.mins} minutes</p>}
        {day && <p className="mt-3">{fmt(day)}{time && `, ${time}`}</p>}
        <p className="mt-6 border-t border-border pt-4 font-display text-3xl">{inr(svc?.price ?? 0)}</p>
        <p className="text-[0.9375rem] text-soft">Sample price, paid at the workshop</p>
      </aside>
    </div>
  );
}
