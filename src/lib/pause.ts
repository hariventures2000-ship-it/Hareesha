"use client";
import { useSyncExternalStore } from "react";

/** One switch for all ambient motion on the site. */
let paused = false;
const listeners = new Set<() => void>();
export const togglePaused = () => { paused = !paused; listeners.forEach((l) => l()); };
export const usePaused = () => useSyncExternalStore((cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; }, () => paused, () => false);
