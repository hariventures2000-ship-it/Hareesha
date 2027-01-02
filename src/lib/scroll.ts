import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };
/** Scrolls to a section. `data-land` moves the landing point down by that many screen heights, for pinned sections. */
export function scrollToSection(el: HTMLElement) {
  const top = el.getBoundingClientRect().top + scrollY + Number(el.dataset.land ?? 0) * innerHeight;
  if (lenis) lenis.scrollTo(top, { duration: 1.5, easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2) });
  else scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
