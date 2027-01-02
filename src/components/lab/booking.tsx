"use client";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Check, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, inr } from "@/lib/utils";
import { Car } from "./car";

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
    <div role="status" className="grid min-h-[44rem] content-center justify-items-center gap-8 overflow-hidden p-6 text-center">
      <Car service="full" leaving />
      <motion.div initial={{ opacity: 0, y: -70, rotateX: -70 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }} className="w-full max-w-xl origin-top rounded-3xl bg-accent p-7 text-on-accent [mask-image:radial-gradient(circle_12px_at_0_62%,transparent_98%,black),radial-gradient(circle_12px_at_100%_62%,transparent_98%,black)] [mask-composite:intersect] sm:p-9">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-on-accent text-accent"><Check size={24} aria-hidden /></span>
        <h4 className="mt-4 text-3xl">Booked for {day && fmt(day)}</h4>
        <p className="mt-6 border-t border-dashed border-on-accent/50 pt-5">{svc?.name} at {time} for {info.name}. This is a demonstration, so nothing was sent or stored.</p>
      </motion.div>
      <Button variant="outline" onClick={reset}>Book another</Button>
    </div>
  );

  return (
    <div className="grid lg:min-h-[44rem] lg:grid-cols-[1.08fr_1fr]">
      <aside aria-label="Booking summary" className="on-dark relative flex flex-col justify-between overflow-hidden bg-background p-5 text-foreground sm:p-8">
        <div className="flex items-start justify-between gap-4"><h4 className="text-xl">Your booking</h4><p className="text-right text-soft">{day ? fmt(day) : "No date yet"}{time && `, ${time}`}</p></div>
        <div className="my-6 lg:-mx-2"><Car service={service} /></div>
        <div className="flex items-end justify-between gap-4">
          <AnimatePresence mode="wait" initial={false}><motion.div key={service ?? "none"} initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-none tracking-tight">{svc ? svc.name : "No service chosen yet"}</p><p className="mt-2 text-soft">{svc ? `About ${svc.mins} minutes` : "Choose one and the car will show you"}</p>
          </motion.div></AnimatePresence>
          <p className="text-right font-display text-3xl whitespace-nowrap text-accent">{inr(svc?.price ?? 0)}</p>
        </div>
      </aside>
      <div className="flex min-h-[30rem] flex-col p-5 sm:p-8">
        <ol className="mb-8 grid grid-cols-4 gap-2 text-[0.9375rem]">
          {steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={cn(i === step ? "font-medium" : "text-soft")}><span aria-hidden className="mb-2 block h-1 overflow-hidden rounded-full bg-border"><span className={cn("block h-full origin-left rounded-full bg-brand transition-transform duration-700 ease-out-expo", i > step && "scale-x-0")} /></span>{s}</li>)}
        </ol>
        <motion.div key={step} initial={{ opacity: 0, x: 44, filter: "blur(8px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
        {step === 0 && (
          <fieldset><legend className="mb-4 font-display text-2xl tracking-tight">What does the car need?</legend>
            <div className="grid gap-2.5">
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
            <div className="grid grid-cols-4 gap-2 " role="group" aria-label="Date">
              {days.map((d, i) => { const closed = d.getDay() === 0; return (
                <button key={i} type="button" disabled={closed} aria-pressed={date === i} aria-label={fmt(d) + (closed ? ", closed" : "")} onClick={() => { setDate(i); setTime(undefined); }}
                  className={cn("rounded-xl border py-2.5 text-center leading-tight transition-colors", date === i ? "border-brand bg-brand text-on-brand" : "border-border hover:border-control", closed && "border-dashed text-soft line-through")}>
                  <span className="block text-[0.8125rem]">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span><span className="font-display text-xl">{d.getDate()}</span>
                </button>); })}
            </div>
            {date !== undefined && <div className="mt-5 grid grid-cols-3 gap-2" role="group" aria-label="Time">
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
        </motion.div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-7">
          {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-11 items-center gap-1 pr-3 text-soft hover:text-foreground"><ChevronLeft size={18} aria-hidden />Back</button> : <span />}
          <div className="flex items-center gap-4">
            {tried && !ready && step < 2 && <p role="alert" className="text-[0.9375rem] text-danger">{step === 0 ? "Choose a service first" : "Choose a date and time"}</p>}
            <Button onClick={next}>{step === 3 ? "Confirm booking" : "Continue"}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
