import { Cascade, CascadeCard } from "@/components/motion/cascade";
const rows = [
  ["You approve a design, and something else gets built.", "Designers and engineers work on the same components, so the approved screen is the one you get."],
  ["Weeks go by with no sign of progress.", "You have a private preview link from the first slice of work, and it is updated as we go."],
  ["The scope grows and nobody mentions the cost.", "New requests are written down with their effect on time and budget before you decide."],
  ["When the contract ends, you lose access.", "Code, hosting and store accounts are set up in your company’s name."],
];
export function Why() {
  return (
    <section aria-labelledby="why" className="section border-t border-border">
      <div className="wrap">
        <h2 id="why" className="t-section max-w-[16ch]">Why HAREESHA? Because projects go wrong in familiar ways.</h2>
        <Cascade className="mt-12 lg:mt-20">
          {rows.map(([a, b], i) => <CascadeCard key={a} i={i}><p className="max-w-[40ch] text-lg lg:text-xl"><span className="sr-only">The worry: </span>{a}</p><p className="max-w-[24ch] font-display text-[clamp(1.75rem,4vw,3.9rem)] leading-[1.02] tracking-[-0.04em]"><span className="sr-only">How we work: </span>{b}</p></CascadeCard>)}
        </Cascade>
      </div>
    </section>
  );
}
