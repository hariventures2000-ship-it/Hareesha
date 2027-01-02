"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Check, Minus, Plus, Trash2, ZoomIn } from "lucide-react";
import { Flow } from "@/components/flow/flow";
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
  const [cart, setCart] = useState<Partial<Record<ClothId, number>>>({});
  const [id, setId] = useState<ClothId>("madras");
  const [zoom, setZoom] = useState(false);
  const [qty, setQty] = useState(1);
  const [phase, setPhase] = useState<"cart" | "paying" | "done">("cart");
  const lines = products.filter((p) => cart[p.id]).map((p) => ({ ...p, n: cart[p.id]! }));
  const sub = lines.reduce((t, l) => t + l.price * l.n, 0);
  const delivery = sub === 0 || sub >= FREE_OVER ? 0 : DELIVERY;
  const item = products.find((p) => p.id === id)!;
  const put = (id: ClothId, n: number) => setCart((c) => ({ ...c, [id]: Math.min(9, n) }));
  const pay = () => { setPhase("paying"); setTimeout(() => { setPhase("done"); setCart({}); }, 1100); };

  return (
    <div className="grid lg:min-h-[44rem] lg:grid-cols-[1fr_22rem]">
      <div className="relative flex min-h-[40rem] flex-col justify-between overflow-hidden p-5 text-white sm:p-8">
        <Flow scene="cloth" cloth={id} detail={0.9} className="absolute inset-0 bg-[#3a2a22]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.82),rgb(0_0_0/0.5)_38%,rgb(0_0_0/0.05)_68%,rgb(0_0_0/0.35))]" />
        <div className="relative flex items-center justify-between"><p className="font-display text-xl font-semibold">Loomfolk</p><button type="button" onClick={() => setZoom(true)} className="inline-flex h-11 items-center gap-2 rounded-full bg-black/55 px-4 text-[0.9375rem] backdrop-blur-md transition-colors hover:bg-black/80"><ZoomIn size={16} aria-hidden />See the threads</button></div>
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={id} initial={{ opacity: 0, y: 34, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
              <h4 className="max-w-[12ch] text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[0.95] tracking-[-0.045em]">{item.name}</h4>
              <p className="mt-4 max-w-[46ch] text-white/90">{item.text}</p><p className="mt-2 text-white/80">{item.size}, {item.weight}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"><p aria-live="polite" className="min-w-28 font-display text-3xl tabular-nums">{inr(item.price * qty)}</p><div className="[&_[role=group]]:border-white/50 [&_button]:hover:bg-white/15"><Qty label={item.name} value={qty} set={setQty} /></div><Button variant="accent" onClick={() => { put(id, (cart[id] ?? 0) + qty); setPhase("cart"); setQty(1); }}>Add to cart</Button></div>
          <div role="group" aria-label="Choose a cloth" className="mt-7 grid grid-cols-6 gap-2 sm:gap-3">
            {products.map((p) => <button key={p.id} type="button" aria-label={p.name} aria-pressed={id === p.id} onClick={() => { setId(p.id); setQty(1); }} className={cn("relative aspect-square overflow-hidden rounded-xl ring-offset-2 ring-offset-black/60 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 focus-visible:outline-accent", id === p.id ? "-translate-y-1.5 ring-2 ring-accent" : "ring-1 ring-white/40")}><Weave cloth={p.id} zoom={0.9} className="absolute inset-0" /></button>)}
          </div>
        </div>
      </div>
      <aside aria-label="Shopping cart" className="flex flex-col border-t border-border bg-background p-5 sm:p-8 lg:border-t-0 lg:border-l">
        {phase === "done" ? (
          <div role="status" className="my-auto text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-on-accent"><Check aria-hidden /></span><h4 className="mt-5 text-2xl">Order complete</h4><p className="mt-2 text-soft">This was a simulated checkout. No payment was taken.</p><Button variant="outline" className="mt-6" onClick={() => setPhase("cart")}>Keep shopping</Button></div>
        ) : (
          <>
            <h4 className="text-lg">Cart</h4>
            {lines.length === 0 ? <p className="mt-4 text-soft">Nothing here yet. Pick a cloth and add it.</p> : (
              <ul className="mt-3 divide-y divide-border">
                {lines.map((l) => (
                  <motion.li key={l.id} layout initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", bounce: 0.25, duration: 0.6 }} className="flex gap-3.5 py-4">
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-md"><Weave cloth={l.id} zoom={0.7} className="absolute inset-0" /></span>
                    <div className="min-w-0 flex-1"><p className="leading-snug">{l.name}</p><p className="text-[0.9375rem] text-soft">{inr(l.price * l.n)}</p>
                      <div className="mt-2 flex items-center gap-2"><Qty label={l.name} value={l.n} set={(n) => put(l.id, n)} /><button type="button" aria-label={`Remove ${l.name}`} onClick={() => setCart((c) => ({ ...c, [l.id]: undefined }))} className="grid size-10 place-items-center rounded-full text-soft hover:bg-foreground/8 hover:text-foreground"><Trash2 size={16} /></button></div></div>
                  </motion.li>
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
      <GlassModal open={zoom} onClose={() => setZoom(false)} title={item.name}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl"><Weave cloth={id} zoom={4.5} className="absolute inset-0" /></div><p className="mt-4 text-soft">{item.weight}. Good for: {item.use.toLowerCase()}.</p>
      </GlassModal>
    </div>
  );
}
