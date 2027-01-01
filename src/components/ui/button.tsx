import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const base = "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap transition-[transform,background-color,color,box-shadow,border-color] duration-300 ease-out-expo active:scale-[0.97] disabled:opacity-55";
const sizes = { md: "h-12 px-6 text-base", lg: "h-14 px-7 text-[1.0625rem] max-sm:h-13 max-sm:px-4.5 max-sm:text-base", sm: "h-10 px-4.5 text-[0.9375rem]" };
const variants = {
  primary: "bg-brand text-on-brand hover:bg-foreground hover:text-background",
  accent: "bg-accent text-on-accent hover:bg-foreground hover:text-background",
  outline: "border border-control text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  glass: "glass glass-press text-foreground",
};
type Style = { variant?: keyof typeof variants; size?: keyof typeof sizes; className?: string; children: ReactNode };

export const buttonClass = ({ variant = "primary", size = "md", className }: Omit<Style, "children">) => cn(base, sizes[size], variants[variant], className);

export function ButtonLink({ variant, size, className, ...p }: Style & ComponentProps<typeof Link>) {
  return <Link className={buttonClass({ variant, size, className })} {...p} />;
}
export function Button({ variant, size, className, type = "button", ...p }: Style & ComponentProps<"button">) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...p} />;
}
