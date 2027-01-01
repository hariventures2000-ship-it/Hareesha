"use client";
import { useState } from "react";
import { CircleCheck, CircleDashed, Download, LoaderCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, inr } from "@/lib/utils";

/* Sample data for an imaginary workshop. */
const week = [["Mon", 18400], ["Tue", 22650], ["Wed", 15900], ["Thu", 26800], ["Fri", 31200], ["Sat", 28750]] as const;
const byService = [["Full inspection", 46200], ["Clutch repair", 38500], ["Brake service", 27400], ["Oil service", 21600], ["Battery", 10000]] as const;
const statuses = ["Waiting", "In progress", "Ready"] as const;
type Status = (typeof statuses)[number];
const initial: { id: string; car: string; owner: string; job: string; total: number; status: Status }[] = [
  { id: "J-204", car: "Hyundai i20", owner: "Sample customer A", job: "Brake pads", total: 3650, status: "In progress" },
  { id: "J-205", car: "Mahindra Bolero", owner: "Sample customer B", job: "Clutch repair", total: 9800, status: "In progress" },
  { id: "J-206", car: "Honda City", owner: "Sample customer C", job: "Battery", total: 5400, status: "Ready" },
  { id: "J-207", car: "Tata Nexon", owner: "Sample customer D", job: "Suspension", total: 7250, status: "Waiting" },
  { id: "J-208", car: "Maruti Swift", owner: "Sample customer E", job: "Oil service", total: 1800, status: "Waiting" },
];
const icon = { Waiting: CircleDashed, "In progress": LoaderCircle, Ready: CircleCheck };
const views = ["Overview", "Jobs", "Reports"] as const;
const total = week.reduce((t, [, v]) => t + v, 0);

export function DashboardDemo() {
  const [view, setView] = useState<(typeof views)[number]>("Overview");
  const [jobs, setJobs] = useState(initial);
  const [q, setQ] = useState("");
  const [only, setOnly] = useState<Status | "All">("All");
  const shown = jobs.filter((j) => (only === "All" || j.status === only) && `${j.id} ${j.car} ${j.owner} ${j.job}`.toLowerCase().includes(q.toLowerCase()));
  const count = (s: Status) => jobs.filter((j) => j.status === s).length;

  const exportCsv = () => {
    const csv = ["Service,Sales (INR)", ...byService.map(([n, v]) => `${n},${v}`)].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "sample-report.csv" });
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="grid min-h-[34rem] lg:grid-cols-[12.5rem_1fr]">
      <nav aria-label="Demo dashboard" className="flex gap-1 border-b border-border bg-background p-3 lg:flex-col lg:border-r lg:border-b-0 lg:p-4">
        <p className="hidden px-3 pt-2 pb-5 font-display text-xl font-semibold lg:block">Torque</p>
        {views.map((v) => <button key={v} type="button" aria-current={view === v ? "page" : undefined} onClick={() => setView(v)} className={cn("h-11 flex-1 rounded-xl px-3 text-center text-[0.9688rem] transition-colors lg:flex-none lg:text-left", view === v ? "bg-brand text-on-brand" : "hover:bg-foreground/6")}>{v}</button>)}
      </nav>
      <div className="min-w-0 p-5 sm:p-8">
        {view === "Overview" && (
          <div>
            <h4 className="text-2xl">This week</h4>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-5 sm:grid-cols-4">
              {[["Sales", inr(total)], ["In progress", count("In progress")], ["Waiting", count("Waiting")], ["Ready", count("Ready")]].map(([k, v]) => <div key={k} className="flex flex-col-reverse"><dt className="text-[0.9375rem] text-soft">{k}</dt><dd className="font-display text-3xl tracking-tight">{v}</dd></div>)}
            </dl>
            <WeekChart />
          </div>
        )}
        {view === "Jobs" && (
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="mr-auto text-2xl">Jobs</h4>
              <div className="relative"><Search size={16} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-soft" /><label htmlFor="job-q" className="sr-only">Search jobs</label><input id="job-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jobs" className="field h-11 w-48 !py-0 !pl-10" /></div>
              <label htmlFor="job-s" className="sr-only">Filter by status</label>
              <select id="job-s" value={only} onChange={(e) => setOnly(e.target.value as Status)} className="field h-11 !w-auto !py-0"><option>All</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Job list">
              <table className="w-full min-w-[38rem] text-left text-[0.9688rem]">
                <thead className="text-soft"><tr>{["Job", "Car", "Work", "Total", "Status"].map((h) => <th key={h} scope="col" className={cn("border-b border-border pb-2.5 font-normal", h === "Total" && "pr-6 text-right")}>{h}</th>)}</tr></thead>
                <tbody>
                  {shown.map((j) => { const I = icon[j.status]; return (
                    <tr key={j.id} className="border-b border-border">
                      <td className="py-3.5 pr-4 font-mono text-[0.875rem]">{j.id}</td><td className="pr-4">{j.car}<span className="block text-[0.875rem] text-soft">{j.owner}</span></td><td className="pr-4">{j.job}</td><td className="pr-6 text-right tabular-nums">{inr(j.total)}</td>
                      <td><span className="flex items-center gap-2"><I size={16} aria-hidden className="shrink-0 text-brand" /><select aria-label={`Status of ${j.id}`} value={j.status} onChange={(e) => setJobs((a) => a.map((x) => x.id === j.id ? { ...x, status: e.target.value as Status } : x))} className="h-10 rounded-lg border border-transparent bg-transparent pr-1 hover:border-control">{statuses.map((s) => <option key={s}>{s}</option>)}</select></span></td>
                    </tr>); })}
                </tbody>
              </table>
              {!shown.length && <p className="py-10 text-center text-soft">No jobs match. Clear the search or choose another status.</p>}
            </div>
          </div>
        )}
        {view === "Reports" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="text-2xl">Sales by service, this week</h4><Button size="sm" variant="outline" onClick={exportCsv}><Download size={15} aria-hidden />Download CSV</Button></div>
            <table className="mt-6 w-full text-left"><thead className="sr-only"><tr><th>Service</th><th>Sales</th><th>Share</th></tr></thead>
              <tbody>{byService.map(([n, v]) => <tr key={n} className="border-t border-border"><th scope="row" className="w-36 py-3.5 pr-3 font-normal sm:w-44">{n}</th><td className="w-24 pr-4 text-right tabular-nums">{inr(v)}</td><td aria-label={`${Math.round(v / total * 100)} percent`}><span className="flex items-center gap-2.5"><span className="h-3.5 rounded-r bg-brand" style={{ width: `${v / byService[0][1] * 78}%` }} /><span className="text-[0.875rem] text-soft">{Math.round(v / total * 100)}%</span></span></td></tr>)}</tbody>
              <tfoot><tr className="border-t border-foreground"><th scope="row" className="py-3.5 font-medium">Total</th><td className="pr-4 text-right font-medium tabular-nums">{inr(total)}</td><td /></tr></tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function WeekChart() {
  const [on, setOn] = useState<number | null>(null);
  const max = 35000;
  return (
    <figure className="mt-7">
      <figcaption className="text-[0.9688rem] font-medium">Sales per day</figcaption>
      <div className="relative mt-5 h-48" onPointerLeave={() => setOn(null)}>
        {[0, 10000, 20000, 30000].map((t) => <div key={t} aria-hidden className="absolute inset-x-0 border-t border-border" style={{ bottom: `${t / max * 100}%` }}><span className="absolute -top-2.5 left-0 bg-surface pr-2 text-[0.8125rem] leading-5 text-soft tabular-nums">{t ? `₹${t / 1000}k` : "0"}</span></div>)}
        <ul className="absolute inset-0 left-12 flex">
          {week.map(([d, v], i) => (
            <li key={d} className="relative flex flex-1 items-end justify-center">
              <button type="button" aria-label={`${d}: ${inr(v)}`} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onBlur={() => setOn(null)} className="flex h-full w-full items-end justify-center">
                <span className={cn("w-[min(2rem,58%)] rounded-t bg-brand transition-opacity", on !== null && on !== i && "opacity-45")} style={{ height: `${v / max * 100}%` }} />
              </button>
              {on === i && <span role="tooltip" className="pointer-events-none absolute z-10 mb-2 rounded-lg bg-foreground px-2.5 py-1 text-[0.875rem] whitespace-nowrap text-background tabular-nums" style={{ bottom: `${v / max * 100}%` }}>{d}, {inr(v)}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="mt-2 ml-12 flex text-[0.875rem] text-soft">{week.map(([d]) => <span key={d} className="flex-1 text-center">{d}</span>)}</div>
    </figure>
  );
}
