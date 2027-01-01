import { Placeholder } from "@/components/ui/placeholder";
import { team } from "@/content/site";
export function Team() {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-3">
      {team.map((p, i) => (
        <li key={i}>
          <div aria-hidden className="drafting grid aspect-[4/5] place-items-center rounded-2xl border border-dashed border-control">
            <svg viewBox="0 0 80 100" className="w-2/5 text-border" fill="currentColor"><circle cx="40" cy="30" r="18" /><path d="M4 100c0-26 14-42 36-42s36 16 36 42z" /></svg>
          </div>
          <h3 className="mt-5 text-2xl">{p.name}</h3><p className="text-soft">{p.role}</p><p className="mt-3 max-w-[36ch]">{p.bio}</p>
          {p.placeholder && <p className="mt-4"><Placeholder>Team details to be added</Placeholder></p>}
        </li>
      ))}
    </ul>
  );
}
