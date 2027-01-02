"use client";
import dynamic from "next/dynamic";
import { Component, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";
import { useResolvedTheme } from "@/lib/theme";

const LightField = dynamic(() => import("./light-field"), { ssr: false });
const MorphObject = dynamic(() => import("./morph-object"), { ssr: false });

let support: boolean | undefined;
const hasWebGL = () => {
  if (support === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      support = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch { support = false; }
  }
  return support;
};
class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

/** Loads the 3D object on demand, pauses it off screen and falls back to `fallback` without WebGL. */
export function ObjectView({ stage = 0, burst, fallback, className, dark }: { dark?: boolean; stage?: number; burst?: RefObject<number>; fallback: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "200px");
  const theme = useResolvedTheme();
  const still = useReducedMotion();
  const webgl = useSyncExternalStore(() => () => {}, hasWebGL, () => null);
  return (
    <div ref={ref} className={className} aria-hidden>
      {webgl === false ? fallback : webgl && <Guard fallback={fallback}><MorphObject stage={stage} burst={burst} dark={dark ?? theme === "dark"} still={still} active={near} /></Guard>}
    </div>
  );
}

/** Decorative point floor. Nothing is shown when WebGL is missing. */
export function FieldView({ paused, className }: { paused?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "80px");
  const theme = useResolvedTheme();
  const still = useReducedMotion();
  const webgl = useSyncExternalStore(() => () => {}, hasWebGL, () => null);
  return <div ref={ref} className={className} aria-hidden>{webgl && <Guard fallback={null}><LightField still={still} active={near && !paused} dark={theme === "dark"} /></Guard>}</div>;
}
