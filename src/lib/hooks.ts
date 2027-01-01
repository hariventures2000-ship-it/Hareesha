"use client";
import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

export function useMedia(query: string, server = false) {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => window.matchMedia(query).matches,
    () => server,
  );
}
export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");

const noop = () => () => {};
/** False on the server and during hydration, true afterwards. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

export function useInView(ref: RefObject<Element | null>, margin = "0px") {
  const [inView, set] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
}
