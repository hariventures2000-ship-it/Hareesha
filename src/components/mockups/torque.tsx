import { Mock } from "./frame";
import { cn } from "@/lib/utils";

/**
 * Torque is drawn as six pieces. At rest they form the finished interface; the
 * homepage story moves the same six pieces from loose paperwork to product.
 */
export type PieceId = "nav" | "top" | "schedule" | "book" | "stock" | "bill";
export type Rect = [x: number, y: number, w: number, h: number];
export const WIDE = { w: 960, h: 600 };
export const COMPACT = { w: 360, h: 600 };
export const rects: Record<"wide" | "compact", Record<PieceId, Rect>> = {
  wide: { nav: [0, 0, 168, 600], top: [168, 0, 792, 68], schedule: [192, 92, 500, 290], book: [716, 92, 220, 290], stock: [192, 406, 500, 170], bill: [716, 406, 220, 170] },
  compact: { nav: [0, 540, 360, 60], top: [0, 0, 360, 60], schedule: [14, 74, 332, 190], book: [14, 276, 332, 128], stock: [14, 416, 160, 112], bill: [186, 416, 160, 112] },
};
export const pieceIds = Object.keys(rects.wide) as PieceId[];
export const rectStyle = ([x, y, w, h]: Rect) => ({
  left: `calc(var(--spacing) * ${x / 4})`, top: `calc(var(--spacing) * ${y / 4})`, width: `calc(var(--spacing) * ${w / 4})`, height: `calc(var(--spacing) * ${h / 4})`,
});

const jobs = [
  { bay: "Bay 1", items: [[0, 34, "Brake pads", "Swift"], [40, 30, "Oil service", "i20"]] },
  { bay: "Bay 2", items: [[12, 46, "Clutch repair", "Bolero"]] },
  { bay: "Bay 3", items: [[4, 22, "Battery", "City"], [52, 40, "Suspension", "Nexon"]] },
] as { bay: string; items: [number, number, string, string][] }[];

const card = "rounded-u12 bg-white text-[#182b28]";

export function PieceUI({ id, compact }: { id: PieceId; compact: boolean }) {
  switch (id) {
    case "nav":
      return compact ? (
        <div className="flex h-full items-center justify-around bg-[#10231f] text-u10 text-white/65">
          {["Today", "Jobs", "Parts", "More"].map((t, i) => <span key={t} className={cn("rounded-full px-3 py-1.5", i === 0 && "bg-white/12 text-white")}>{t}</span>)}
        </div>
      ) : (
        <div className="flex h-full flex-col bg-[#10231f] p-4 text-u14 text-white/65">
          <p className="mb-7 flex items-center gap-2 px-2 pt-1 font-display text-u20 font-semibold text-white"><span className="size-3 rounded-full bg-[#d8ed80]" />Torque</p>
          {["Today", "Jobs", "Parts", "Customers", "Invoices", "Reports"].map((t, i) => <span key={t} className={cn("rounded-u8 px-3 py-2.5", i === 0 && "bg-white/12 text-white")}>{t}</span>)}
          <span className="mt-auto border-t border-white/12 px-2 pt-3 text-u12">Front desk</span>
        </div>
      );
    case "top":
      return (
        <div className={cn("flex h-full items-center justify-between bg-white text-[#182b28]", compact ? "px-4" : "px-6")}>
          <span className={cn("font-display font-medium", compact ? "text-u16" : "text-u20")}>{compact ? "Today" : "Today in the workshop"}</span>
          {compact ? <span className="size-7 rounded-full bg-[#dff0e9]" /> : <span className="flex h-9 w-60 items-center rounded-full bg-[#f0f3ee] px-4 text-u12 text-[#52625c]">Find a job, car or customer</span>}
        </div>
      );
    case "schedule":
      return (
        <div className={cn(card, "flex h-full flex-col p-4")}>
          <p className="flex justify-between text-u14 font-medium">Bays <span className="font-normal text-[#52625c]">9:00 to 18:00</span></p>
          <div className="mt-2 flex flex-1 flex-col divide-y divide-[#e6ebe5]">
            {jobs.map((b, r) => (
              <div key={b.bay} className="flex flex-1 items-center gap-3">
                <span className="w-9 shrink-0 text-u12 text-[#52625c]">{b.bay}</span>
                <div className="relative h-[72%] flex-1">
                  {b.items.map(([l, w, t, car], i) => (
                    <span key={t} className={cn("absolute inset-y-0 flex flex-col justify-center overflow-hidden rounded-u8 px-2.5 text-u12 leading-tight whitespace-nowrap", (r + i) % 3 === 0 ? "bg-[#17675d] text-white" : (r + i) % 3 === 1 ? "bg-[#cfe9df]" : "bg-[#e9eee6]")} style={{ left: `${l}%`, width: `${w}%` }}>
                      <b className="font-medium">{t}</b>{!compact && <span className="opacity-75">{car}</span>}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "book":
      return (
        <div className={cn(card, "flex h-full flex-col p-4")}>
          <p className="text-u14 font-medium">New booking</p>
          <div className={cn("mt-3 grid gap-2 text-u12 text-[#52625c]", compact && "grid-cols-2")}>
            {(compact ? ["Hyundai i20", "Brake check"] : ["Hyundai i20", "Brake check", "Tue, 10:30, Bay 1"]).map((t) => <span key={t} className="rounded-u8 border border-[#d5ddd5] px-3 py-2.5">{t}</span>)}
          </div>
          <span data-cta className="mt-auto grid h-9 place-items-center rounded-full bg-[#d8ed80] text-u14 font-medium">Book the job</span>
        </div>
      );
    case "stock": {
      const rows = [["Brake pads, front", "6", 60], ["Engine oil 5W-30", "14", 90], ["Battery 45Ah", "2", 18]] as const;
      return (
        <div className={cn(card, "flex h-full flex-col", compact ? "p-3" : "p-4")}>
          <p className={cn("font-medium", compact ? "text-u12" : "text-u14")}>Parts</p>
          <div className="mt-1 flex flex-1 flex-col justify-around">
            {rows.map(([n, q, f]) => (
              <div key={n} className={cn("flex items-center gap-4", compact ? "text-u10" : "text-u12")}>
                <span className="flex-1 truncate">{compact ? n.split(",")[0] : n}</span>
                {!compact && <span className="h-1.5 w-36 overflow-hidden rounded-full bg-[#e9eee6]"><span className="block h-full rounded-full bg-[#2b8274]" style={{ width: `${f}%` }} /></span>}
                <span className="w-5 text-right tabular-nums">{q}</span>
                {!compact && <span className="w-16 text-[#52625c]">{f < 20 ? "Order now" : "In stock"}</span>}
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "bill":
      return (
        <div className={cn("flex h-full flex-col rounded-u12 bg-[#17675d] text-white", compact ? "p-3" : "p-4")}>
          <p className={compact ? "text-u12" : "text-u14"}>Running invoice</p>
          {!compact && <div className="mt-2.5 space-y-1 text-u12 text-white/80"><p className="flex justify-between">Labour <span>₹1,200</span></p><p className="flex justify-between">Parts <span>₹2,450</span></p></div>}
          <p className={cn("mt-auto font-display font-medium", compact ? "text-u20" : "text-u28")}>₹3,650</p>
        </div>
      );
  }
}

export function TorqueDesktop({ label = "Torque workshop dashboard with bay schedule, booking form, parts list and invoice" }: { label?: string }) {
  return <Mock {...WIDE} label={label} className="bg-[#eef1ea]">{pieceIds.map((id) => <div key={id} className="absolute overflow-hidden" style={rectStyle(rects.wide[id])}><PieceUI id={id} compact={false} /></div>)}</Mock>;
}
export function TorqueMobile({ label = "Torque on a phone, showing today's bays and quick booking" }: { label?: string }) {
  return <Mock {...COMPACT} label={label} className="bg-[#eef1ea]">{pieceIds.map((id) => <div key={id} className="absolute overflow-hidden" style={rectStyle(rects.compact[id])}><PieceUI id={id} compact /></div>)}</Mock>;
}
