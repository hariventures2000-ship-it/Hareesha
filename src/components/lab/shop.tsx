"use client";
import { useState } from "react";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { GlassModal } from "@/components/glass";
import { Weave, type ClothId } from "@/components/mockups/weave";
import { Button } from "@/components/ui/button";
import { cn, inr } from "@/lib/utils";

const products: { id: ClothId; name: string; price: number; size: string; weight: string; use: string; text: string }[] = [
  { id: "madras", name: "Madras check throw", price: 2200, size: "150 × 200 cm", weight: "340 g/m²", use: "Throws", text: "A dense red and navy check. Heavy enough for a sofa, soft enough for an afternoon nap." },
  { id: "indigo", name: "Indigo stripe throw", price: 2400, size: "150 × 200 cm", weight: "320 g/m²", use: "Throws", text: "Fine chalk lines over deep indigo. The colour softens with washing." },
  { id: "turmeric", name: "Turmeric bath towel", price: 650, size: "75 × 150 cm", weight: "220 g/m²", use: "Towels", text: "A flat-woven towel that dries quickly and folds small for travel." },
  { id: "leaf", name: "Leaf check tablecloth", price: 1150, size: "150 × 220 cm", weight: "190 g/m²", use: "Table", text: "An open check in garden greens. Seats six with an even drop on each side." },
  { id: "chalk", name: "Chalk windowpane cloth", price: 980, size: "150 × 180 cm", weight: "180 g/m²", use: "Table", text: "Ink lines on undyed cotton. Quiet under busy plates." },
  { id: "brick", name: "Brick stripe hand towel", price: 320, size: "45 × 75 cm", weight: "210 g/m²", use: "Towels", text: "A narrow stripe in warm brick, finished with a hanging loop." },
];
const filters = ["All", "Throws", "Towels", "Table"];
const DELIVERY = 80, FREE_OVER = 3000;

function Qty({ value, set, label }: { value: number; set: (n: number) => void; label: string }) {
  const b = "grid size-10 place-items-center rounded-full hover:bg-foreground/8 disabled:opacity-35";
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full border border-control">
      <button type="button" className={b} aria-label="Decrease" disabled={value <= 1} onClick={() => set(value - 1)}><Minus size={15} /></button>
      <span aria-live="polite" className="w-6 text-center tabular-nums">{value}</span>
      <button type="button" className={b} aria-label="Increase" disabled={value >= 9} onClick={() => set(value + 1)}><Plus size={15} /></button>
    </div>
  );
}

export function ShopDemo() {
  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState<Partial<Record<ClothId, number>>>({});
  const [viewing, setViewing] = useState<ClothId | null>(null);
  const [qty, setQty] = useState(1);
  const [phase, setPhase] = useState<"cart" | "paying" | "done">("cart");
  const lines = products.filter((p) => cart[p.id]).map((p) => ({ ...p, n: cart[p.id]! }));
  const sub = lines.reduce((t, l) => t + l.price * l.n, 0);
  const delivery = sub === 0 || sub >= FREE_OVER ? 0 : DELIVERY;
  const item = products.find((p) => p.id === viewing);
  const put = (id: ClothId, n: number) => setCart((c) => ({ ...c, [id]: Math.min(9, n) }));
  const pay = () => { setPhase("paying"); setTimeout(() => { setPhase("done"); setCart({}); }, 1100); };

  return (
    <div className="grid lg:grid-cols-[1fr_21rem]">
      <div className="p-5 sm:p-8">
        <div role="group" aria-label="Filter products" className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={cn("h-10 rounded-full border px-4 text-[0.9375rem] transition-colors", filter === f ? "border-foreground bg-foreground text-background" : "border-border hover:border-control")}>{f}</button>)}
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3">
          {products.filter((p) => filter === "All" || p.use === filter).map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => { setViewing(p.id); setQty(1); }} className="group block w-full text-left">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-lg"><Weave cloth={p.id} zoom={1.5} className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-110" /></span>
                <span className="mt-3 block leading-snug font-medium">{p.name}</span><span className="text-soft">{inr(p.price)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <aside aria-label="Shopping cart" className="flex flex-col border-t border-border bg-background p-5 sm:p-8 lg:border-t-0 lg:border-l">
        {phase === "done" ? (
          <div role="status" className="my-auto text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-on-accent"><Check aria-hidden /></span><h4 className="mt-5 text-2xl">Order complete</h4><p className="mt-2 text-soft">This was a simulated checkout. No payment was taken.</p><Button variant="outline" className="mt-6" onClick={() => setPhase("cart")}>Keep shopping</Button></div>
        ) : (
          <>
            <h4 className="text-lg">Cart</h4>
            {lines.length === 0 ? <p className="mt-4 text-soft">Nothing here yet. Open a cloth to see its details and add it.</p> : (
              <ul className="mt-3 divide-y divide-border">
                {lines.map((l) => (
                  <li key={l.id} className="flex gap-3.5 py-4">
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-md"><Weave cloth={l.id} zoom={0.7} className="absolute inset-0" /></span>
                    <div className="min-w-0 flex-1"><p className="leading-snug">{l.name}</p><p className="text-[0.9375rem] text-soft">{inr(l.price * l.n)}</p>
                      <div className="mt-2 flex items-center gap-2"><Qty label={l.name} value={l.n} set={(n) => put(l.id, n)} /><button type="button" aria-label={`Remove ${l.name}`} onClick={() => setCart((c) => ({ ...c, [l.id]: undefined }))} className="grid size-10 place-items-center rounded-full text-soft hover:bg-foreground/8 hover:text-foreground"><Trash2 size={16} /></button></div></div>
                  </li>
                ))}
              </ul>
            )}
            <dl className="mt-auto space-y-1.5 border-t border-border pt-5">
              <div className="flex justify-between text-soft"><dt>Subtotal</dt><dd>{inr(sub)}</dd></div>
              <div className="flex justify-between text-soft"><dt>Delivery</dt><dd>{sub && !delivery ? "Free" : inr(delivery)}</dd></div>
              <div className="flex justify-between pt-2 font-display text-2xl"><dt>Total</dt><dd>{inr(sub + delivery)}</dd></div>
            </dl>
            <Button className="mt-5 w-full" disabled={!lines.length || phase === "paying"} onClick={pay}>{phase === "paying" ? "Completing order…" : "Simulate checkout"}</Button>
            <p className="mt-3 text-center text-[0.9375rem] text-soft">Free delivery over {inr(FREE_OVER)}</p>
          </>
        )}
      </aside>
      <GlassModal open={!!item} onClose={() => setViewing(null)} title={item?.name ?? "Product"}>
        {item && (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-xl"><Weave cloth={item.id} zoom={2.4} className="absolute inset-0" /></div>
            <div className="flex flex-col"><p>{item.text}</p>
              <dl className="mt-5 divide-y divide-border border-y border-border text-[0.9688rem]">{[["Size", item.size], ["Weight", item.weight], ["Good for", item.use]].map(([k, v]) => <div key={k} className="flex justify-between py-2"><dt className="text-soft">{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className="mt-5 font-display text-3xl">{inr(item.price * qty)}</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-5"><Qty label={item.name} value={qty} set={setQty} /><Button onClick={() => { put(item.id, (cart[item.id] ?? 0) + qty); setPhase("cart"); setViewing(null); }}>Add to cart</Button></div></div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}
