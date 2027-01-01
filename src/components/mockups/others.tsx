import { Mock } from "./frame";
import { Weave, type ClothId } from "./weave";
import { cn } from "@/lib/utils";

/* ---------- Loomfolk ---------- */
const cloth: [ClothId, string, string][] = [["indigo", "Indigo throw", "₹2,400"], ["turmeric", "Turmeric towel", "₹650"], ["leaf", "Leaf check", "₹1,150"]];
export const LoomfolkDesktop = () => (
  <Mock w={960} h={600} label="Loomfolk store home page led by a full-size checked cloth" className="bg-[#f5f1e8]">
    <div className="flex h-full flex-col text-[#2a2420]">
      <div className="flex h-14 items-center justify-between px-8 text-u14"><span className="font-display text-u20 font-semibold">Loomfolk</span><span className="flex gap-7"><span>Throws</span><span>Towels</span><span>Yardage</span></span><span>Cart (2)</span></div>
      <div className="grid flex-1 grid-cols-[1.35fr_1fr]">
        <div className="relative"><Weave cloth="madras" className="absolute inset-0" zoom={1.6} /><span className="absolute bottom-6 left-8 bg-[#f5f1e8] px-4 py-2.5 text-u14">Madras check, 340 g/m²</span></div>
        <div className="flex flex-col p-8"><p className="font-display text-u40 leading-[1] font-medium tracking-tight">Cloth you can read up close.</p><p className="mt-4 text-u14 text-[#6a5c50]">Shown at true thread scale.</p>
          <div className="mt-auto grid grid-cols-3 gap-3">{cloth.map(([c, n, p]) => <div key={n} className="text-u12"><div className="relative mb-2 h-32 overflow-hidden"><Weave cloth={c} className="absolute inset-0" zoom={0.9} /></div><p className="truncate">{n}</p><p className="text-[#6a5c50]">{p}</p></div>)}</div>
        </div>
      </div>
    </div>
  </Mock>
);
export const LoomfolkMobile = () => (
  <Mock w={300} h={600} label="Loomfolk product page on a phone" className="bg-[#f5f1e8]">
    <div className="flex h-full flex-col text-[#2a2420]">
      <div className="flex h-12 items-center justify-between px-4 text-u12"><span className="font-display text-u16 font-semibold">Loomfolk</span>Cart (2)</div>
      <div className="relative flex-1"><Weave cloth="indigo" className="absolute inset-0" zoom={1.3} /></div>
      <div className="p-4"><p className="font-display text-u20 font-medium">Indigo throw</p><p className="mt-1 text-u12 text-[#6a5c50]">150 × 200 cm, medium weight</p><p className="mt-2 text-u16">₹2,400 <span className="text-u12 text-[#6a5c50]">+ ₹80 delivery</span></p><span className="mt-4 grid h-11 place-items-center bg-[#8e2f2a] text-u14 text-white">Add to cart</span></div>
    </div>
  </Mock>
);

/* ---------- Nadi ---------- */
export const NadiQueue = () => (
  <Mock w={300} h={600} label="Nadi app showing token 27, with token 21 being seen now" className="bg-[#fbe9e0]">
    <div className="flex h-full flex-col p-5 text-[#3d1d16]">
      <p className="mt-3 text-u14">Your token</p><p className="font-display text-u96 leading-[0.95] font-medium tracking-tighter">27</p>
      <p className="mt-1 text-u14 text-[#8a4a3b]">Now seeing 21</p>
      <div className="mt-5 grid grid-cols-6 gap-1.5">{[22, 23, 24, 25, 26, 27].map((n) => <span key={n} className={cn("grid h-9 place-items-center rounded-u8 text-u12", n === 27 ? "bg-[#b23820] text-white" : n < 24 ? "bg-[#f0b8a4]" : "bg-[#f7d6c8]")}>{n}</span>)}</div>
      <div className="mt-5 rounded-u20 bg-white p-4"><p className="text-u12 text-[#8a4a3b]">Leave home in about</p><p className="mt-1 font-display text-u28 font-medium">25 to 35 min</p><p className="mt-2 text-u12 text-[#8a4a3b]">We will let you know.</p></div>
      <span className="mt-auto grid h-12 place-items-center rounded-full bg-[#3d1d16] text-u14 text-white">Hold a place for family</span>
    </div>
  </Mock>
);
export const NadiAlert = () => (
  <Mock w={300} h={600} label="Nadi alert telling the patient it is time to leave" className="bg-[#b23820]">
    <div className="flex h-full flex-col p-5 text-white">
      <p className="mt-3 text-u14">3 people ahead of you</p><p className="mt-4 font-display text-u64 leading-[0.92] font-medium tracking-tighter">Time to set off.</p>
      <div className="mt-auto space-y-2 text-u14"><p className="flex justify-between border-t border-white/35 pt-3">Token <b className="font-medium">27</b></p><p className="flex justify-between border-t border-white/35 pt-3">Travel time <b className="font-medium">12 min</b></p></div>
      <span className="mt-6 grid h-12 place-items-center rounded-full bg-white text-u14 text-[#8d2b18]">I am on my way</span>
    </div>
  </Mock>
);
export const NadiBoard = () => (
  <Mock w={960} h={600} label="Nadi waiting-room display showing the current token" className="bg-[#3d1d16]">
    <div className="grid h-full grid-cols-[1.3fr_1fr] text-[#fbe9e0]">
      <div className="flex flex-col p-10"><p className="text-u20">Now seeing</p><p className="my-auto font-display text-[calc(var(--spacing)*85)] leading-[0.8] font-medium tracking-tighter">21</p><p className="text-u20 text-[#f0b8a4]">Room 2</p></div>
      <div className="flex flex-col justify-center gap-4 bg-[#b23820] p-10">{[22, 23, 24, 25].map((n, i) => <p key={n} className="flex items-baseline justify-between border-b border-white/30 pb-3 font-display text-u40">{n}<span className="font-sans text-u16">{i === 0 ? "Please come in" : i === 1 ? "Next" : "Waiting"}</span></p>)}</div>
    </div>
  </Mock>
);

/* ---------- Saltline ---------- */
function Coast({ night = false }: { night?: boolean }) {
  const c = night ? ["#1b2a3a", "#33475a", "#1f5560", "#16414c", "#0f2d36", "#f2d9a0"] : ["#f6dcc0", "#f2c6a0", "#4f99a0", "#2f7a84", "#1f5560", "#fff3dc"];
  return (
    <svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="960" height="600" fill={c[0]} /><circle cx="690" cy="235" r="62" fill={c[5]} />
      <path d="M0 290 150 236 262 262 400 214 560 282 960 262V600H0z" fill={c[1]} /><path d="M0 306H960V600H0z" fill={c[2]} />
      <path d="M0 372c130-22 250 16 400 2s330-30 560 4v222H0z" fill={c[3]} /><path d="M0 462c200-34 330 26 540 6s290-20 420-2v134H0z" fill={c[4]} />
      <path d="M628 318h124M650 334h80M666 350h48" stroke={c[5]} strokeWidth="5" strokeLinecap="round" opacity=".7" />
      <path d="M96 306v-58l44-26 44 26v58z" fill="#fff8ea" /><path d="M88 252l52-32 52 32" stroke="#b6533a" strokeWidth="9" fill="none" /><path d="M130 306v-28h20v28z" fill="#b6533a" />
    </svg>
  );
}
export const SaltlineDesktop = () => (
  <Mock w={960} h={600} label="Saltline guesthouse home page with an illustrated coastline and booking bar">
    <Coast />
    <div className="relative flex h-full flex-col text-[#14383f]">
      <div className="flex items-center justify-between px-9 pt-7 text-u14"><span className="font-display text-u20 font-semibold">Saltline</span><span className="flex gap-7"><span>Rooms</span><span>The day</span><span>Getting here</span></span></div>
      <p className="px-9 pt-9 font-display text-u64 leading-[0.95] font-medium tracking-tighter">Wake up to the tide.</p>
      <div className="mt-auto mb-8 mx-9 flex items-center justify-between rounded-u12 bg-[#fff8ea] py-3 pr-3 pl-6 text-u14"><span>Arrive <b className="font-medium">Fri 12</b></span><span>Leave <b className="font-medium">Sun 14</b></span><span>Guests <b className="font-medium">2</b></span><span className="rounded-u8 bg-[#b6533a] px-6 py-3 text-white">See rooms</span></div>
    </div>
  </Mock>
);
export const SaltlineMobile = () => (
  <Mock w={300} h={600} label="Saltline evening view on a phone">
    <Coast night />
    <div className="relative flex h-full flex-col p-5 text-[#fff3dc]"><span className="mt-2 font-display text-u16 font-semibold">Saltline</span><p className="mt-8 font-display text-u40 leading-[0.98] font-medium tracking-tight">Evenings are for the porch.</p><div className="mt-auto rounded-u12 bg-[#fff8ea] p-4 text-u12 text-[#14383f]"><p className="flex justify-between">Fri 12 to Sun 14 <span>2 guests</span></p><span className="mt-3 grid h-10 place-items-center rounded-u8 bg-[#b6533a] text-u14 text-white">See rooms</span></div></div>
  </Mock>
);

/* ---------- Pocket Ledger ---------- */
const people = [["Ravi Stores", "owes you", "₹1,850"], ["Meena", "owes you", "₹420"], ["Milk supplier", "you owe", "₹960"]];
export const LedgerMobile = () => (
  <Mock w={300} h={600} label="Pocket Ledger home screen with money in and money out buttons" className="bg-[#f7d64a]">
    <div className="flex h-full flex-col p-4 text-[#1d1b12]">
      <p className="mt-3 text-u14">Left today</p><p className="font-display text-[calc(var(--spacing)*13)] leading-[1.05] font-medium tracking-tight">₹6,240</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5">{["In", "Out"].map((t, i) => <span key={t} className={cn("flex h-28 flex-col justify-between rounded-u12 p-3", i ? "bg-white" : "bg-[#1d1b12] text-white")}><span className="font-display text-u28">{i ? "−" : "+"}</span><span className="text-u14">Money {t.toLowerCase()}</span></span>)}</div>
      <div className="mt-5 flex-1 rounded-u12 bg-white px-4 py-2">{people.map(([n, s, a]) => <div key={n} className="flex items-center justify-between border-b border-black/10 py-3 last:border-0"><div><p className="text-u14">{n}</p><p className="text-u12 text-[#6b6749]">{s}</p></div><p className="font-display text-u16 font-medium">{a}</p></div>)}</div>
    </div>
  </Mock>
);
export const LedgerDesktop = () => (
  <Mock w={960} h={600} label="Pocket Ledger design study: wireframe, person page and colour system" className="bg-[#f7d64a]">
    <div className="grid h-full grid-cols-[1fr_1.25fr] text-[#1d1b12]">
      <div className="flex flex-col p-10"><p className="font-display text-u64 leading-[0.92] font-medium tracking-tighter">A page per person.</p><p className="mt-5 text-u16">The notebook, kept up to date.</p><div className="mt-auto flex gap-2">{["#1d1b12", "#ffffff", "#fff3b8", "#b89a14"].map((c) => <span key={c} className="size-12 rounded-full ring-1 ring-black/10" style={{ background: c }} />)}</div></div>
      <div className="mt-12 rounded-tl-u20 bg-white p-9"><div className="flex items-end justify-between"><p className="font-display text-u28 font-medium">Ravi Stores</p><p className="text-right"><span className="block text-u14 text-[#6b6749]">owes you</span><span className="font-display text-u40 font-medium">₹1,850</span></p></div>
        <div className="mt-5 text-u16">{[["Mon", "Rice and oil", "+ ₹1,200"], ["Wed", "Paid in cash", "− ₹500"], ["Thu", "Sugar, tea", "+ ₹650"], ["Sat", "Biscuits", "+ ₹500"]].map(([d, t, a]) => <p key={t} className="grid grid-cols-[calc(var(--spacing)*16)_1fr_auto] border-t border-black/10 py-4"><span className="text-[#6b6749]">{d}</span>{t}<span className="font-display">{a}</span></p>)}</div>
        <span className="mt-4 inline-grid h-12 place-items-center rounded-full bg-[#1d1b12] px-7 text-u14 text-white">Send a friendly reminder</span></div>
    </div>
  </Mock>
);
