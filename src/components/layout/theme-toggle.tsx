"use client";
import { useRef } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { GlassPopover } from "@/components/glass";
import { setTheme, useThemeChoice, type ThemeChoice } from "@/lib/theme";

const options = [{ id: "light", label: "Light", icon: Sun }, { id: "dark", label: "Dark", icon: Moon }, { id: "system", label: "System", icon: Monitor }] as const;

/** Applies a theme, spreading it out from the button where the browser supports it. */
function spread(id: ThemeChoice, from: HTMLElement) {
  const was = document.documentElement.dataset.theme;
  const will = id === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : id;
  if (was === will || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { setTheme(id); return; }
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.documentElement.dataset.switching = "";
  const t = document.startViewTransition(() => setTheme(id));
  t.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 600, easing: "cubic-bezier(0.65,0,0.35,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
  t.finished.finally(() => { delete document.documentElement.dataset.switching; });
  }

/** Light, Dark or System, from the header. */
export function ThemeToggle() {
  const choice = useThemeChoice();
  const root = useRef<HTMLDivElement>(null);
  return (
    <div ref={root}>
      <GlassPopover label="Change colour theme" trigger={<><Sun size={19} aria-hidden className="dark:hidden" /><Moon size={19} aria-hidden className="hidden dark:block" /></>}>
        {(close) => (
          <div role="group" aria-label="Colour theme" className="w-44">
            {options.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={choice === id} onClick={() => { close(); spread(id, root.current!); }} className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-[0.9375rem] hover:bg-foreground/8">
                <Icon size={17} aria-hidden /><span className="flex-1 text-left">{label}</span>{choice === id && <Check size={16} aria-hidden className="text-brand" />}
              </button>
            ))}
          </div>
        )}
      </GlassPopover>
    </div>
  );
}
