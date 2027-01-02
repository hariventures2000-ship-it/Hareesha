"use client";
import { useEffect, useRef, useState } from "react";
import { cloths, type Cloth, type ClothId } from "@/components/mockups/weave";
import { useInView, useReducedMotion } from "@/lib/hooks";
import { usePaused } from "@/lib/pause";
import { useResolvedTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { fragment, type SceneId } from "./scenes";

type V3 = [number, number, number];
const rgb = (hex: string): V3 => { const n = parseInt(hex.trim().slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const vertex = "#version 300 es\nvoid main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }";

/** Paints one scene on a canvas. Exists only near the viewport, and rests when paused or off screen. */
export function Flow({ scene, cloth = "madras", className, active = true, detail = 0.8 }: { scene: SceneId; cloth?: ClothId; className?: string; active?: boolean; detail?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "400px");
  const seen = useInView(ref);
  const paused = usePaused();
  const still = useReducedMotion();
  return <div ref={ref} aria-hidden className={cn("pointer-events-none overflow-hidden", className)}>{near && <Surface key={scene} scene={scene} cloth={cloth} detail={detail} play={seen && active && !paused && !still} />}</div>;
}

function Surface({ scene, cloth, detail, play }: { scene: SceneId; cloth: ClothId; detail: number; play: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ play: (on: boolean) => void; colour: () => void; weave: (id: ClothId) => void } | null>(null);
  const [ready, setReady] = useState(false);
  const theme = useResolvedTheme();

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(`Scene ${scene}: ${gl.getShaderInfoLog(s)}`); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, vertex)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, fragment(scene))); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog); gl.bindVertexArray(gl.createVertexArray());
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const at = { res: u("uRes"), t: u("T"), m: u("M") };
    let time = 11, last = 0, raf = 0, running = false;
    const m = { x: 0, y: 0, tx: 0, ty: 0 };

    const draw = () => { gl.uniform2f(at.res, el.width, el.height); gl.uniform1f(at.t, time); gl.uniform2f(at.m, m.x, m.y); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05); last = now; time += dt;
      const k = 1 - Math.exp(-4 * dt); m.x += (m.tx - m.x) * k; m.y += (m.ty - m.y) * k;
      draw();
    };
    const size = () => { const s = Math.min(devicePixelRatio, 1.5) * detail; const w = Math.max(1, Math.round(el.clientWidth * s)), h = Math.max(1, Math.round(el.clientHeight * s)); if (w !== el.width || h !== el.height) { el.width = w; el.height = h; gl.viewport(0, 0, w, h); } draw(); };
    const move = (e: PointerEvent) => { if (!running || e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(); const x = (e.clientX - r.left - r.width / 2) / r.height, y = -(e.clientY - r.top - r.height / 2) / r.height; if (Math.abs(y) < 0.75) { m.tx = x; m.ty = y; } };
    api.current = {
      play: (on) => { if (on === running) return; running = on; if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); },
      colour: () => { const s = getComputedStyle(el); ([["BG", "--background"], ["FG", "--foreground"], ["BRAND", "--brand"], ["LIME", "--accent"]] as const).forEach(([n, v]) => gl.uniform3fv(u(n), rgb(s.getPropertyValue(v)))); gl.uniform1f(u("DARK"), s.colorScheme === "dark" ? 1 : 0); draw(); },
      weave: (id) => { const c: Cloth = cloths[id]; const a = new Float32Array(24); c.bands.forEach(([h, w], i) => a.set([...rgb(h), w], i * 4)); gl.uniform4fv(u("BANDS"), a); gl.uniform1f(u("SIZE"), c.bands.reduce((n, [, w]) => n + w, 0)); gl.uniform1f(u("WEFT"), c.weft === false ? 0 : 1); draw(); },
    };
    const ro = new ResizeObserver(size); ro.observe(el);
    addEventListener("pointermove", move, { passive: true });
    size(); setReady(true);
    // Contexts are limited per page. Releasing waits a tick so a development double-mount can reuse the canvas.
    return () => { cancelAnimationFrame(raf); running = false; ro.disconnect(); removeEventListener("pointermove", move); api.current = null; setTimeout(() => { if (!el.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext(); }); };
  }, [scene, detail]);
  useEffect(() => { api.current?.colour(); }, [theme, ready]);
  useEffect(() => { api.current?.weave(cloth); }, [cloth, ready]);
  useEffect(() => { api.current?.play(play); }, [play, ready]);
  return <canvas ref={canvas} className={cn("block h-full w-full transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")} />;
}
