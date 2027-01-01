"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <section className="wrap flex min-h-[85svh] flex-col items-start justify-center py-36"><h1 className="t-page max-w-[12ch]">Something didn’t load.</h1><p className="t-lead mt-7 max-w-[44ch]">The problem is on our side. Trying again often fixes it.</p><Button className="mt-9" onClick={reset}>Try again</Button></section>;
}
