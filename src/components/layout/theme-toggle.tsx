"use client";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { GlassPopover } from "@/components/glass";
import { setTheme, useThemeChoice, type ThemeChoice } from "@/lib/theme";

const options = [
  { id: "light", label: "Light", icon: Sun }, { id: "dark", label: "Dark", icon: Moon }, { id: "system", label: "System", icon: Monitor },
] as const;

export function ThemeToggle() {
  const choice = useThemeChoice();
  return (
    <GlassPopover label="Change colour theme" trigger={<><Sun size={19} aria-hidden className="dark:hidden" /><Moon size={19} aria-hidden className="hidden dark:block" /></>}>
      {(close) => (
        <div role="group" aria-label="Colour theme" className="w-44">
          {options.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={choice === id} onClick={() => { setTheme(id as ThemeChoice); close(); }}
              className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-[0.9375rem] hover:bg-foreground/8">
              <Icon size={17} aria-hidden /><span className="flex-1 text-left">{label}</span>{choice === id && <Check size={16} aria-hidden className="text-brand" />}
            </button>
          ))}
        </div>
      )}
    </GlassPopover>
  );
}
