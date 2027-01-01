import type { PieceId } from "@/components/mockups/torque";
import { cn } from "@/lib/utils";

/** Scene 2, before: the paperwork the workshop runs on today. */
export function DocFace({ id, compact }: { id: PieceId; compact: boolean }) {
  const hand = "font-display italic";
  switch (id) {
    case "nav":
      return compact ? <div className="flex h-full items-center bg-[#f3e7c4] px-4 text-u12 text-[#4b3d17]"><p className={hand}>Who is in today? Ask Kumar.</p></div> : (
        <div className="h-full bg-[#f3e7c4] p-5 text-u16 text-[#4b3d17]"><p className={cn(hand, "mb-5 text-u20")}>Who is in?</p>{["Kumar, bay 1", "Selvi, desk", "Arun, late", "Bay 3, ??"].map((t) => <p key={t} className={cn(hand, "border-b border-[#4b3d17]/20 py-3")}>{t}</p>)}</div>
      );
    case "top":
      return <div className={cn("flex h-full items-center gap-3 bg-[#dcefdc] px-5 text-[#1f3b25]", compact ? "text-u12" : "text-u16")}><span className="rounded-u12 bg-white px-4 py-2">Hi, is my car ready yet?</span>{!compact && <span className="rounded-u12 bg-white px-4 py-2">Hello? I called twice</span>}</div>;
    case "schedule":
      return (
        <div className="h-full bg-[#fffdf5] p-5 text-[#26323f]" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 calc(var(--spacing)*9 - 1px), #c9d7e4 calc(var(--spacing)*9 - 1px) calc(var(--spacing)*9))" }}>
          <p className={cn(hand, compact ? "text-u16" : "text-u20")}>Tuesday</p>
          {(compact ? ["9.00 Swift, brakes", "9.00 Bolero (moved?)"] : ["9.00  Swift, brakes", "9.00  Bolero, clutch (moved?)", "11.00  i20, call back first", "City, battery. When?"]).map((t, i) => <p key={t} className={cn(hand, "h-9 pt-2 text-u16", i === 1 && "line-through decoration-[#b6402a] decoration-2")}>{t}</p>)}
        </div>
      );
    case "book":
      return <div className="h-full bg-[#ffe27a] p-5 text-[#473a06]"><p className={cn(hand, compact ? "text-u16" : "text-u20")}>Phone: i20, squeaky brakes, wants Tuesday</p>{!compact && <p className={cn(hand, "mt-6 text-u16")}>No number!!</p>}</div>;
    case "stock":
      return (
        <div className="h-full bg-white text-u12 text-[#26323f]">
          <div className="grid h-full grid-cols-4 grid-rows-5">{["Part", "Qty", "Qty new", "Who", "Pads", "6", "4?", "Arun", "Oil", "14", "", "", "Battery", "#REF!", "2", "", "", "", "", ""].map((t, i) => <span key={i} className={cn("truncate border-r border-b border-[#cfd8d3] px-2 py-1", i < 4 && "bg-[#dfe9df]", t === "#REF!" && "bg-[#f9d5cc] text-[#8d2b18]")}>{t}</span>)}</div>
        </div>
      );
    case "bill":
      return <div className={cn("h-full bg-[#f6d9dc] text-[#56202a]", compact ? "p-3 text-u10" : "p-5 text-u14")}><p className="mb-2 font-mono">CASH MEMO</p><p className="font-mono">Labour 1200</p><p className="font-mono">Parts ____</p>{!compact && <p className={cn(hand, "mt-4")}>find the other copy</p>}</div>;
  }
}

const requirements: Record<PieceId, [string, string]> = {
  nav: ["Roles", "Each person sees their own work"],
  top: ["One place to ask", "Any question answered from one search"],
  schedule: ["A shared schedule", "Everyone reads the same plan, and changes show at once"],
  book: ["Simple booking", "Car, job and time captured in one go"],
  stock: ["Parts that add up", "Stock is checked when a job is booked"],
  bill: ["Running total", "The invoice grows with the work"],
};
/** Scene 2, after: the same pieces, understood. */
export function NeedFace({ id, compact }: { id: PieceId; compact: boolean }) {
  const [t, d] = requirements[id];
  const row = id === "top" || (compact && id === "nav");
  return (
    <div className={cn("flex h-full rounded-u12 border border-[#17675d]/35 bg-[#f7faf5] text-[#182b28]", row ? "items-center gap-5 px-5" : "flex-col justify-between p-5", compact && !row && "p-3")}>
      <p className={cn("font-display leading-[1.05] font-medium", compact ? "text-u14" : "text-u20")}>{t}</p>
      {!(compact && (row || id === "stock" || id === "bill")) && <p className={cn("text-[#52625c]", compact ? "text-u10" : "text-u14")}>{d}</p>}
    </div>
  );
}

/** Scene 3, before: structure without style. */
export function WireFace({ id, compact }: { id: PieceId; compact: boolean }) {
  const box = "border border-[#7d9189] bg-[#f4f5f0]";
  const bar = "bg-[#c3cec6]";
  const inner = () => {
    switch (id) {
      case "nav": return <div className={cn("flex h-full", compact ? "items-center justify-around px-4" : "flex-col gap-5 p-5")}>{Array.from({ length: compact ? 4 : 7 }, (_, i) => <span key={i} className={cn(bar, compact ? "h-3 w-12" : "h-3", !compact && i === 0 && "mb-4 h-5")} />)}</div>;
      case "top": return <div className="flex h-full items-center justify-between px-5"><span className={cn(bar, "h-4 w-1/4")} /><span className={cn("h-8 border border-[#7d9189]", compact ? "w-8" : "w-1/3")} /></div>;
      case "schedule": return <div className="flex h-full flex-col justify-around p-5">{[[0, 40], [18, 50], [6, 30]].map(([l, w], i) => <span key={i} className="relative h-1/4 border-b border-dashed border-[#7d9189]"><span className={cn(bar, "absolute inset-y-1")} style={{ left: `${l}%`, width: `${w}%` }} /></span>)}</div>;
      case "book": return <div className={cn("flex h-full flex-col p-5", compact ? "gap-2" : "gap-3")}>{Array.from({ length: compact ? 1 : 3 }, (_, i) => <span key={i} className="h-9 border border-[#7d9189]" />)}<span className="mt-auto h-9 border-2 border-[#17675d] bg-[#d8ed80]/60" /></div>;
      default: return <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M0 0 100 100M100 0 0 100" stroke="#7d9189" vectorEffect="non-scaling-stroke" /></svg>;
    }
  };
  return <div className={cn("h-full", box)}>{inner()}</div>;
}
