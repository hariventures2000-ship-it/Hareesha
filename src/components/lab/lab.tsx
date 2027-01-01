"use client";
import { Tabs } from "@/components/ui/tabs";
import { BookingDemo } from "./booking";
import { DashboardDemo } from "./dashboard";
import { ShopDemo } from "./shop";

export function ProductLab() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="on-dark section bg-background text-foreground">
      <div className="wrap">
        <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="lab-title" className="t-section max-w-[13ch]">Don’t take our word for it. Use it.</h2>
          <p className="t-lead max-w-[46ch] lg:justify-self-end">Three small products, working in this page. All names, prices and records are sample data, and nothing you enter leaves your browser.</p>
        </div>
        <Tabs label="Product demonstrations" panelClassName="mt-6 overflow-hidden rounded-3xl bg-surface text-foreground [color-scheme:light]" items={[
          { label: "Booking", content: <div data-theme="light" className="bg-surface text-foreground"><BookingDemo /></div> },
          { label: "Online store", content: <div data-theme="light" className="bg-surface text-foreground"><ShopDemo /></div> },
          { label: "Dashboard", content: <div data-theme="light" className="bg-surface text-foreground"><DashboardDemo /></div> },
        ]} />
      </div>
    </section>
  );
}
