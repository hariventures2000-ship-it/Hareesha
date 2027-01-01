"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { GlassNavbar } from "@/components/glass";
import { ButtonLink } from "@/components/ui/button";
import { nav } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(path === "/"); // the bar takes its colours from whatever it floats over
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path; // navigating away closes the menu
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      setDark([...document.querySelectorAll("#page .on-dark")].some((e) => { const r = e.getBoundingClientRect(); return r.top <= 48 && r.bottom >= 48; }));
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("page");
    main?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenOn(null); burger.current?.focus(); } };
    const mq = matchMedia("(min-width: 1024px)");
    const wide = () => mq.matches && setOpenOn(null);
    document.addEventListener("keydown", key); mq.addEventListener("change", wide);
    return () => {
      main?.removeAttribute("inert"); document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", key); mq.removeEventListener("change", wide);
    };
  }, [open]);

  return (
    <header ref={header} className={cn("fixed inset-x-0 top-0 z-50 px-3 pt-3 text-foreground sm:px-5 sm:pt-4", dark && "on-dark")}>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-0 -z-10 bg-background/97 lg:hidden">
            <nav aria-label="Mobile" className="flex h-full flex-col justify-between overflow-y-auto px-6 pt-28 pb-8">
              <ul>
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="border-b border-border">
                    <Link href={n.href} onClick={() => setOpenOn(null)} aria-current={isActive(path, n.href) ? "page" : undefined}
                      className={cn("flex items-center justify-between py-3.5 font-display text-4xl tracking-tight", isActive(path, n.href) && "text-brand")}>
                      {n.label}{isActive(path, n.href) && <span aria-hidden className="size-2.5 rounded-full bg-brand" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ButtonLink href="/contact" size="lg" onClick={() => setOpenOn(null)} className="mt-8 w-full">Let’s Talk <ArrowUpRight size={18} aria-hidden /></ButtonLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <GlassNavbar solid={scrolled && !open} className="mx-auto max-w-[1480px]">
        <div className="flex h-16 items-center justify-between pr-2.5 pl-5 sm:pl-6">
          <Link href="/" aria-label="HAREESHA home" className="rounded-full"><Logo /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((n) => {
                const active = isActive(path, n.href);
                return (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={active ? "page" : undefined}
                      className={cn("relative flex h-11 items-center px-4 text-[0.9688rem] transition-colors hover:text-foreground", active || scrolled ? "text-foreground" : "text-soft")}>
                      {n.label}
                      {active && <motion.span layoutId="nav-dot" aria-hidden className="absolute bottom-1 left-1/2 -ml-[2.5px] size-[5px] rounded-full bg-brand" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <ButtonLink href="/contact" size="sm" className="h-11 max-lg:hidden">Let’s Talk</ButtonLink>
            <button ref={burger} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu"
              onClick={() => setOpenOn(open ? null : path)} className="grid size-11 place-items-center rounded-full bg-foreground text-background lg:hidden">
              <span aria-hidden className="relative block h-2.5 w-5">
                <span className={cn("absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300", open ? "top-1 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300", open ? "top-1 -rotate-45" : "top-2")} />
              </span>
            </button>
          </div>
        </div>
      </GlassNavbar>
    </header>
  );
}
