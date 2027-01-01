"use client";
import { useSyncExternalStore } from "react";

export type ThemeChoice = "light" | "dark" | "system";
const KEY = "hareesha-theme";
const listeners = new Set<() => void>();

const read = (): ThemeChoice => {
  try { const v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : "system"; } catch { return "system"; }
};
const apply = () => {
  const c = read();
  const dark = c === "dark" || (c === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
};
export function setTheme(c: ThemeChoice) {
  try { if (c === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, c); } catch {}
  apply(); listeners.forEach((l) => l());
}
function subscribe(cb: () => void) {
  const m = matchMedia("(prefers-color-scheme: dark)");
  const on = () => { apply(); cb(); };
  listeners.add(cb); m.addEventListener("change", on); window.addEventListener("storage", on);
  return () => { listeners.delete(cb); m.removeEventListener("change", on); window.removeEventListener("storage", on); };
}
export const useThemeChoice = () => useSyncExternalStore(subscribe, read, () => "system" as ThemeChoice);
export const useResolvedTheme = () =>
  useSyncExternalStore(subscribe, () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"), () => "light" as const);
