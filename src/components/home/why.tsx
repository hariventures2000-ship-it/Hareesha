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
        <div role="table" aria-label="Common problems and how HAREESHA works" className="mt-12 lg:mt-20">
          <div role="row" className="hidden pb-4 text-soft lg:grid lg:grid-cols-[1fr_1.25fr] lg:gap-16"><span role="columnheader">What people worry about</span><span role="columnheader">How we work</span></div>
          {rows.map(([a, b]) => (
            <div role="row" key={a} className="grid gap-x-16 gap-y-3 border-t border-border py-7 lg:grid-cols-[1fr_1.25fr] lg:py-9">
              <p role="cell" className="max-w-[34ch] text-lg text-soft">{a}</p><p role="cell" className="max-w-[36ch] font-display text-[clamp(1.3rem,2vw,1.9rem)] leading-[1.2] tracking-[-0.02em]">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
