import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function Cta({ title = "Have an idea? Let’s give it a shape.", text = "Send a short enquiry, or answer ten quick questions and leave with a structured project brief.", type }: { title?: string; text?: string; type?: string }) {
  const q = type ? `?type=${encodeURIComponent(type)}` : "";
  return (
    <section aria-labelledby="cta" className="bg-accent text-on-accent">
      <div className="wrap flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-32">
        <div><h2 id="cta" className="t-page max-w-[13ch]">{title}</h2><p className="mt-7 max-w-[46ch] text-lg">{text}</p></div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ButtonLink href={`/contact${q}`} size="lg" className="!bg-on-accent !text-accent hover:!bg-[#17675d]">Start a Project <ArrowUpRight size={18} aria-hidden /></ButtonLink>
          <ButtonLink href="/contact?mode=brief" size="lg" variant="outline" className="!border-on-accent !text-on-accent hover:!bg-on-accent hover:!text-accent">Build a project brief</ButtonLink>
        </div>
      </div>
    </section>
  );
}
