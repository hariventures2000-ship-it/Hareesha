"use client";
import { Pause, Play } from "lucide-react";
import { GlassButton } from "@/components/glass";
import { togglePaused, usePaused } from "@/lib/pause";
import { cn } from "@/lib/utils";

export function PauseButton({ className }: { className?: string }) {
  const paused = usePaused();
  return <GlassButton size="sm" aria-pressed={paused} onClick={togglePaused} className={cn("h-11 motion-reduce:hidden", className)}>{paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}{paused ? "Play" : "Pause"}</GlassButton>;
}
