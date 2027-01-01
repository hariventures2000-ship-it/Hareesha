/** Small explanatory drawings for services that have no single screen to show. */
export function CloudDiagram() {
  const nodes = [[70, 70, "Sales"], [70, 200, "Accounts"], [70, 330, "Shipping"]] as const;
  return (
    <svg viewBox="0 0 400 400" className="w-[84%]" fill="none" stroke="#75c9b1" strokeWidth="1.75" fontFamily="var(--font-space)" fontSize="16">
      {nodes.map(([x, y, t]) => <g key={t}><path d={`M${x + 52} ${y}C190 ${y} 170 200 240 200`} strokeDasharray="5 6" /><rect x={x - 52} y={y - 25} width="104" height="50" rx="12" fill="#22372f" /><text x={x} y={y + 5} textAnchor="middle" fill="#eff5f0" stroke="none">{t}</text><circle cx={x + 52} cy={y} r="5" fill="#d8ed80" stroke="none" /></g>)}
      <circle cx="300" cy="200" r="60" fill="#17675d" /><circle cx="300" cy="200" r="78" strokeDasharray="2 8" /><text x="300" y="205" textAnchor="middle" fill="#eff5f0" stroke="none">One record</text>
    </svg>
  );
}
export function HealthDiagram() {
  const items = ["Backups tested", "Security updates applied", "Certificates valid", "Errors reviewed", "Page speed checked"];
  return (
    <div className="w-[78%] font-display text-[#182b28]">
      <p className="text-[clamp(1.6rem,2.6vw,2.6rem)] leading-none tracking-tight">A quiet week is the goal.</p>
      <ul className="mt-8 border-t border-[#182b28]/25">{items.map((t) => <li key={t} className="flex items-center justify-between border-b border-[#182b28]/25 py-3 text-[clamp(0.95rem,1.15vw,1.15rem)]">{t}<svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 10.500 4 4 8-9" /></svg></li>)}</ul>
    </div>
  );
}
