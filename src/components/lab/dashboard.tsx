"use client";
import { animate, AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ChartNoAxesCombined, Download, FileChartColumn, Kanban, Pause, Play, Search, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks";
import { cn, inr } from "@/lib/utils";
import { days, events, hours, load, ranges, services, weekdays, type Day } from "./data";

const statuses = ["Waiting", "In progress", "Ready"] as const;
type Status = (typeof statuses)[number];
const initial: { id: string; car: string; owner: string; job: string; total: number; status: Status; done: number }[] = [
  { id: "J-204", car: "Hyundai i20", owner: "Sample customer A", job: "Brake pads", total: 3650, status: "In progress", done: 60 },
  { id: "J-205", car: "Mahindra Bolero", owner: "Sample customer B", job: "Clutch repair", total: 9800, status: "In progress", done: 35 },
  { id: "J-206", car: "Honda City", owner: "Sample customer C", job: "Battery", total: 5400, status: "Ready", done: 100 },
  { id: "J-207", car: "Tata Nexon", owner: "Sample customer D", job: "Suspension", total: 7250, status: "Waiting", done: 0 },
  { id: "J-208", car: "Maruti Swift", owner: "Sample customer E", job: "Oil service", total: 1800, status: "Waiting", done: 0 },
  { id: "J-209", car: "Toyota Innova", owner: "Sample customer F", job: "Full inspection", total: 2500, status: "In progress", done: 80 },
];
const views = [["Overview", ChartNoAxesCombined], ["Jobs", Kanban], ["Reports", FileChartColumn]] as const;
type View = (typeof views)[number][0];
const sum = (a: Day[], k: "sales" | "jobs") => a.reduce((t, d) => t + d[k], 0);
const day = (d: Date, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) => d.toLocaleDateString("en-IN", { ...o, timeZone: "UTC" });
const ease = [0.16, 1, 0.3, 1] as const;

export function DashboardDemo() {
  const [view, setView] = useState<View>("Overview");
  const [n, setN] = useState<number>(30);
  const [jobs, setJobs] = useState(initial);
  const now = days.slice(-n), before = days.slice(-2 * n, -n);

  return (
    <div className="grid min-h-[44rem] lg:grid-cols-[13.5rem_1fr]">
      <nav aria-label="Demo dashboard" className="flex gap-1 border-b border-border bg-background/60 p-3 lg:flex-col lg:border-r lg:border-b-0 lg:p-4">
        <p className="hidden items-center gap-2.5 px-3 pt-2 pb-7 font-display text-xl font-semibold lg:flex"><span aria-hidden className="size-2.5 rounded-full bg-accent ring-4 ring-accent/25" />Torque</p>
        {views.map(([v, Icon]) => (
          <button key={v} type="button" aria-current={view === v ? "page" : undefined} onClick={() => setView(v)} className={cn("relative flex h-11 flex-1 items-center justify-center gap-3 rounded-xl px-3 text-[0.9688rem] transition-colors lg:flex-none lg:justify-start", view === v ? "text-on-brand" : "text-soft hover:text-foreground")}>
            {view === v && <motion.span layoutId="dash-nav" aria-hidden className="absolute inset-0 rounded-xl bg-brand" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
            <Icon size={17} aria-hidden className="relative max-sm:hidden" /><span className="relative">{v}</span>
          </button>
        ))}
        <p className="mt-auto hidden px-3 pb-1 text-[0.875rem] leading-snug text-soft lg:block">Sample data for an imaginary workshop</p>
      </nav>
      <div className="min-w-0 p-4 sm:p-6">
        {view === "Overview" && <Overview n={n} setN={setN} now={now} before={before} />}
        {view === "Jobs" && <Jobs jobs={jobs} move={(id, status) => setJobs((a) => a.map((x) => (x.id === id ? { ...x, status, done: status === "Ready" ? 100 : status === "Waiting" ? 0 : Math.min(60, x.done || 20) } : x)))} />}
        {view === "Reports" && <Reports total={sum(now, "sales")} n={n} />}
      </div>
    </div>
  );
}

const Tile = ({ children, className, i = 0, label }: { children: ReactNode; className?: string; i?: number; label?: string }) => (
  <motion.section aria-label={label} initial={{ opacity: 0, y: 26, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease, delay: i * 0.06 }} className={cn("min-w-0 rounded-2xl border border-border bg-background/55 p-4 sm:p-5", className)}>{children}</motion.section>
);

/** Counts from the last value it showed. */
function Count({ to, format = (v) => String(Math.round(v)) }: { to: number; format?: (v: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(0);
  const still = useReducedMotion();
  const fmt = useRef(format);
  useEffect(() => {
    if (still) { ref.current!.textContent = fmt.current(to); return; }
    const a = animate(from.current, to, { duration: 1.1, ease, onUpdate: (v) => { from.current = v; if (ref.current) ref.current.textContent = fmt.current(v); } });
    return () => a.stop();
  }, [to, still]);
  return <><span className="sr-only">{format(to)}</span><span aria-hidden ref={ref} className="tabular-nums">{format(0)}</span></>;
}

function Overview({ n, setN, now, before }: { n: number; setN: (n: number) => void; now: Day[]; before: Day[] }) {
  const s = sum(now, "sales"), s0 = sum(before, "sales"), j = sum(now, "jobs"), j0 = sum(before, "jobs");
  const use = [71, 78, 74][ranges.findIndex((r) => r.n === n)];
  const spark = (k: "sales" | "jobs" | "avg") => { const step = Math.max(1, Math.floor(now.length / 12)); const out: number[] = []; for (let i = 0; i < now.length; i += step) { const c = now.slice(i, i + step); out.push(k === "avg" ? sum(c, "sales") / sum(c, "jobs") : sum(c, k) / c.length); } return out; };
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-2xl">Workshop overview</h4>
        <div role="group" aria-label="Period" className="inline-flex rounded-full border border-border bg-background/55 p-1">
          {ranges.map((r) => <button key={r.n} type="button" aria-pressed={n === r.n} onClick={() => setN(r.n)} className={cn("relative h-9 rounded-full px-3.5 text-[0.9375rem] transition-colors", n === r.n ? "text-background" : "text-soft hover:text-foreground")}>{n === r.n && <motion.span layoutId="dash-range" aria-hidden className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}<span className="relative">{r.label}</span></button>)}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi i={0} label="Sales" value={s} format={(v) => inr(Math.round(v))} change={s / s0 - 1} line={spark("sales")} />
        <Kpi i={1} label="Jobs finished" value={j} change={j / j0 - 1} line={spark("jobs")} />
        <Kpi i={2} label="Average bill" value={s / j} format={(v) => inr(Math.round(v))} change={s / j / (s0 / j0) - 1} line={spark("avg")} />
        <Tile i={3} label="Bays in use" className="flex items-center justify-between gap-2"><div><p className="text-[0.9375rem] text-soft">Bays in use</p><p className="mt-1.5 font-display text-[clamp(1.5rem,2vw,1.9rem)] tracking-tight"><Count to={use} />%</p></div><Gauge value={use} /></Tile>
        <Tile i={4} label="Sales over time" className="col-span-2 xl:col-span-3"><Area now={now} before={before} /></Tile>
        <Tile i={5} label="Live activity" className="col-span-2 xl:col-span-1"><Feed /></Tile>
        <Tile i={6} label="Busy hours" className="col-span-2"><Heat /></Tile>
        <Tile i={7} label="Sales by service" className="col-span-2"><p className="font-medium">Sales by service</p><Mix total={s} /></Tile>
      </div>
    </div>
  );
}

function Kpi({ label, value, format, change, line, i }: { label: string; value: number; format?: (v: number) => string; change: number; line: number[]; i: number }) {
  const lo = Math.min(...line), hi = Math.max(...line), up = change >= 0, Icon = up ? TrendingUp : TrendingDown;
  const d = line.map((v, k) => `${k ? "L" : "M"}${(k / (line.length - 1)) * 100} ${26 - ((v - lo) / (hi - lo || 1)) * 22}`).join("");
  return (
    <Tile i={i} label={label}>
      <p className="text-[0.9375rem] text-soft">{label}</p>
      <p className="mt-1.5 font-display text-[clamp(1.5rem,2vw,1.9rem)] tracking-tight"><Count to={value} format={format} /></p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className="flex items-center gap-1.5 text-[0.875rem] whitespace-nowrap text-soft"><Icon size={15} aria-hidden className={up ? "text-brand" : "text-danger"} />{up ? "+" : "−"}{Math.abs(change * 100).toFixed(1)}%<span className="sr-only"> against the period before</span></p>
        <svg viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden className="h-7 w-0 max-w-28 flex-1 overflow-visible text-brand"><motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease }} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" /></svg>
      </div>
    </Tile>
  );
}

function Gauge({ value }: { value: number }) {
  return <svg viewBox="0 0 80 80" aria-hidden className="size-[4.5rem] shrink-0 -rotate-90" fill="none" strokeWidth="9" strokeLinecap="round"><circle cx="40" cy="40" r="33" className="stroke-border" /><motion.circle cx="40" cy="40" r="33" className="stroke-brand" initial={{ pathLength: 0 }} animate={{ pathLength: value / 100 }} transition={{ duration: 1.3, ease, delay: 0.25 }} /></svg>;
}

/** Smooth line through every point (Catmull-Rom). */
const curve = (p: [number, number][]) => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const a = p[i - 1], z = p[i - 2] ?? a, n = p[i + 1] ?? [x, y]; return `C${a[0] + (x - z[0]) / 6} ${a[1] + (y - z[1]) / 6} ${x - (n[0] - a[0]) / 6} ${y - (n[1] - a[1]) / 6} ${x} ${y}`; }).join("");

function Area({ now, before }: { now: Day[]; before: Day[] }) {
  const id = useId().replace(/\W/g, "");
  const [at, setAt] = useState<number | null>(null);
  const n = now.length, top = Math.ceil(Math.max(...now.map((d) => d.sales), ...before.map((d) => d.sales)) / 10000) * 10000;
  const X = (i: number) => (i / (n - 1)) * 100, Y = (v: number) => 100 - (v / top) * 100;
  const line = curve(now.map((d, i) => [X(i), Y(d.sales)])), prev = curve(before.map((d, i) => [X(i), Y(d.sales)]));
  const point = (e: PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1))))); };
  const key = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); setAt((a) => Math.max(0, Math.min(n - 1, (a ?? n - 1) + d))); };
  const on = at === null ? null : Math.min(at, n - 1), h = on === null ? null : now[on];
  return (
    <figure className="flex h-full flex-col">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1"><span className="font-medium">Sales over time</span>
        <span className="flex gap-5 text-[0.875rem] text-soft"><span className="flex items-center gap-2"><span aria-hidden className="h-0.5 w-5 rounded bg-brand" />This period</span><span className="flex items-center gap-2"><span aria-hidden className="w-5 border-t-2 border-dashed border-control" />Period before</span></span></figcaption>
      <div className="relative mt-5 ml-10 min-h-52 flex-1 sm:min-h-60">
        {[0, 0.5, 1].map((t) => <div key={t} aria-hidden className="absolute inset-x-0 border-t border-border" style={{ bottom: `${t * 100}%` }}><span className="absolute -top-2.5 right-full pr-2.5 text-[0.8125rem] leading-5 text-soft tabular-nums">{t ? `₹${(top * t) / 1000}k` : "0"}</span></div>)}
        <div role="slider" tabIndex={0} aria-label="Day" aria-valuemin={1} aria-valuemax={n} aria-valuenow={(on ?? n - 1) + 1} aria-valuetext={`${day(now[on ?? n - 1].date)}: ${inr(now[on ?? n - 1].sales)}`} onKeyDown={key} onFocus={() => setAt((a) => a ?? n - 1)} onBlur={() => setAt(null)} onPointerMove={point} onPointerDown={point} onPointerLeave={() => setAt(null)} className="absolute inset-0 cursor-crosshair touch-pan-y">
          <motion.div key={n} className="absolute inset-0" initial={{ clipPath: "inset(-10% 100% -10% 0%)" }} animate={{ clipPath: "inset(-10% 0% -10% 0%)" }} transition={{ duration: 1.25, ease: [0.65, 0, 0.35, 1] }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="h-full w-full overflow-visible text-brand" fill="none">
              <defs><linearGradient id={`a${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".42" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
              <path d={`${line}V100H0Z`} fill={`url(#a${id})`} /><path d={prev} className="stroke-control" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" /><path d={line} stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
          </motion.div>
          {h && on !== null && <>
            <span aria-hidden className="absolute inset-y-0 w-px bg-foreground/40" style={{ left: `${X(on)}%` }} /><span aria-hidden className="absolute -mt-[7px] -ml-[7px] size-3.5 rounded-full border-[3px] border-surface bg-brand shadow" style={{ left: `${X(on)}%`, top: `${Y(h.sales)}%` }} />
            <div role="tooltip" className="pointer-events-none absolute -top-2 z-10 rounded-xl bg-foreground px-3.5 py-2.5 text-[0.875rem] leading-snug whitespace-nowrap text-background" style={{ left: `${X(on)}%`, transform: `translateX(${X(on) > 60 ? "calc(-100% - 14px)" : "14px"})` }}>{day(h.date, { weekday: "short", day: "numeric", month: "short" })}<br /><b className="text-base font-medium">{inr(h.sales)}</b><br />Before: {inr(before[on].sales)}</div>
          </>}
        </div>
      </div>
      <div aria-hidden className="mt-2.5 ml-10 flex justify-between text-[0.8125rem] text-soft">{[0, 1, 2, 3].map((k) => <span key={k}>{day(now[Math.round((k / 3) * (n - 1))].date)}</span>)}</div>
    </figure>
  );
}

function Feed() {
  const [live, setLive] = useState(true);
  const [k, setK] = useState(4);
  const still = useReducedMotion();
  useEffect(() => { if (!live || still) return; const t = setInterval(() => { if (!document.hidden) setK((x) => x + 1); }, 2800); return () => clearInterval(t); }, [live, still]);
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between"><p className="flex items-center gap-2.5 font-medium"><span aria-hidden className="relative flex size-2.5"><span className={cn("absolute inset-0 rounded-full bg-brand", live && "animate-ping")} /><span className="relative size-2.5 rounded-full bg-brand" /></span>Activity</p>
        <button type="button" onClick={() => setLive(!live)} aria-label={live ? "Pause activity" : "Resume activity"} className="-my-1 grid size-9 place-items-center rounded-full text-soft hover:bg-foreground/8 motion-reduce:hidden">{live ? <Pause size={15} /> : <Play size={15} />}</button></div>
      <ul className="relative mt-3 min-h-64 flex-1 overflow-hidden [mask-image:linear-gradient(black_72%,transparent)]">
        <AnimatePresence initial={false} mode="popLayout">
          {Array.from({ length: 5 }, (_, i) => k - i).map((e, i) => <motion.li key={e} layout initial={{ opacity: 0, y: -30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }} className="mb-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[0.9375rem] leading-snug">{events[((e % events.length) + events.length) % events.length]}<span className="mt-0.5 block text-[0.8125rem] text-soft">{i ? `${i * 4} min ago` : "Just now"}</span></motion.li>)}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Heat() {
  const [on, setOn] = useState<[number, number] | null>(null);
  const max = Math.max(...load.flat());
  const peak = load.flatMap((r, d) => r.map((v, h) => ({ v, d, h }))).sort((a, b) => b.v - a.v)[0];
  const [d, h] = on ?? [peak.d, peak.h];
  return (
    <figure>
      <figcaption className="flex flex-wrap justify-between gap-x-4"><span className="font-medium">Busy hours</span><span className="text-[0.875rem] text-soft">{weekdays[d]}, {hours[h]}:00. {load[d][h]} bookings{on ? "" : ", the busiest"}</span></figcaption>
      <div role="img" aria-label={`Bookings by weekday and hour. Busiest: ${weekdays[peak.d]} at ${hours[peak.h]}:00 with ${peak.v}`} className="mt-4 grid grid-cols-[2.4rem_repeat(10,1fr)] gap-1 text-[0.8125rem] text-soft" onPointerLeave={() => setOn(null)}>
        {load.map((row, r) => [<span key={r} className="self-center">{weekdays[r]}</span>, ...row.map((v, c) => <motion.span key={`${r}-${c}`} onPointerEnter={() => setOn([r, c])} initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + (r + c) * 0.025, duration: 0.45, ease }} className={cn("h-7 rounded-md", r === d && c === h && "ring-2 ring-foreground")} style={{ background: `color-mix(in oklab, var(--brand) ${8 + (v / max) * 92}%, var(--surface))` }} />)])}
        <span />{hours.map((x) => <span key={x} className="text-center">{x}</span>)}
      </div>
    </figure>
  );
}

function Mix({ total }: { total: number }) {
  return (
    <ul className="mt-4 space-y-3.5">
      {services.map(([name, share], i) => <li key={name}><p className="flex justify-between text-[0.9375rem]"><span>{name}</span><span className="text-soft tabular-nums">{inr(Math.round(total * share))}</span></p><span aria-hidden className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-foreground/8"><motion.span className="block h-full origin-left rounded-full bg-brand" style={{ width: `${(share / services[0][1]) * 100}%` }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, ease, delay: 0.3 + i * 0.07 }} /></span></li>)}
    </ul>
  );
}

function Jobs({ jobs, move }: { jobs: typeof initial; move: (id: string, s: Status) => void }) {
  const [q, setQ] = useState("");
  const shown = jobs.filter((j) => `${j.id} ${j.car} ${j.owner} ${j.job}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h4 className="text-2xl">Job board</h4>
        <div className="relative"><Search size={16} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-soft" /><label htmlFor="job-q" className="sr-only">Search jobs</label><input id="job-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jobs" className="field h-11 w-56 !rounded-full !py-0 !pl-10" /></div></div>
      <div className="grid gap-3 md:grid-cols-3">
        {statuses.map((s) => { const list = shown.filter((j) => j.status === s); return (
          <section key={s} aria-label={s} className="min-h-40 rounded-2xl border border-border bg-background/55 p-3 md:min-h-[34rem]">
            <p className="flex justify-between px-2 pt-1 pb-3 font-medium">{s}<span className="text-soft tabular-nums">{list.length}</span></p>
            <ul className="space-y-2.5">
              {list.map((j) => (
                <motion.li key={j.id} layoutId={j.id} transition={{ type: "spring", bounce: 0.2, duration: 0.65 }} className="rounded-xl border border-border bg-surface p-4">
                  <p className="flex justify-between gap-2"><span className="font-display text-lg leading-tight tracking-tight">{j.car}</span><span className="t-tech text-soft">{j.id}</span></p>
                  <p className="mt-1 text-[0.9375rem] text-soft">{j.job}, {inr(j.total)}</p>
                  <span aria-hidden className="mt-3.5 block h-1.5 overflow-hidden rounded-full bg-foreground/8"><motion.span className="block h-full rounded-full bg-brand" initial={false} animate={{ width: `${j.done}%` }} transition={{ duration: 0.8, ease }} /></span>
                  <select aria-label={`Status of ${j.id}`} value={j.status} onChange={(e) => move(j.id, e.target.value as Status)} className="mt-3 h-10 w-full rounded-lg border border-control bg-surface px-2.5 text-[0.9375rem]">{statuses.map((x) => <option key={x}>{x}</option>)}</select>
                </motion.li>))}
              {!list.length && <li className="rounded-xl border border-dashed border-border p-4 text-center text-[0.9375rem] text-soft">{q ? "No matching jobs" : "Nothing here"}</li>}
            </ul>
          </section>); })}
      </div>
    </div>
  );
}

function Reports({ total, n }: { total: number; n: number }) {
  const exportCsv = () => {
    const csv = ["Service,Sales (INR)", ...services.map(([s, v]) => `${s},${Math.round(total * v)}`)].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "sample-report.csv" }).click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const arcs = services.map(([name, share], i) => ({ name, share, a: services.slice(0, i).reduce((t, x) => t + x[1], 0), mix: 100 - i * 19 }));
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h4 className="text-2xl">Sales by service, last {n} days</h4><Button size="sm" variant="outline" onClick={exportCsv}><Download size={15} aria-hidden />Download CSV</Button></div>
      <div className="grid items-center gap-8 rounded-2xl border border-border bg-background/55 p-5 sm:p-8 xl:grid-cols-[20rem_1fr]">
        <div className="relative mx-auto w-full max-w-72">
          <svg viewBox="0 0 200 200" aria-hidden className="-rotate-90" fill="none" strokeWidth="26">{arcs.map((s, i) => <motion.circle key={s.name} cx="100" cy="100" r="82" stroke={`color-mix(in oklab, var(--brand) ${s.mix}%, var(--surface))`} initial={{ pathLength: 0 }} animate={{ pathLength: s.share - 0.008 }} transition={{ duration: 0.9, ease, delay: i * 0.1 }} style={{ rotate: s.a * 360, transformOrigin: "100px 100px" }} />)}</svg>
          <p className="absolute inset-0 grid place-content-center text-center"><span className="font-display text-3xl tracking-tight"><Count to={total} format={(v) => inr(Math.round(v))} /></span><span className="text-[0.9375rem] text-soft">Total sales</span></p>
        </div>
        <table className="w-full text-left"><thead className="text-[0.9375rem] text-soft"><tr>{["Service", "Sales", "Share"].map((h, i) => <th key={h} scope="col" className={cn("pb-3 font-normal", i > 0 && "text-right")}>{h}</th>)}</tr></thead>
          <tbody>{arcs.map((s) => <tr key={s.name} className="border-t border-border"><th scope="row" className="py-3.5 font-normal"><span aria-hidden className="mr-3 inline-block size-3 rounded-sm" style={{ background: `color-mix(in oklab, var(--brand) ${s.mix}%, var(--surface))` }} />{s.name}</th><td className="text-right tabular-nums">{inr(Math.round(total * s.share))}</td><td className="text-right text-soft tabular-nums">{Math.round(s.share * 100)}%</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
