"use client";
/**
 * One set of 22 blocks with three arrangements:
 *   0 idea      – tiles floating as a loose shell around a bright core
 *   1 structure – the same tiles packed into an ordered lattice
 *   2 product   – the same tiles laid out as a working interface
 * The homepage hero lets visitors move between them; the story scene uses arrangement 0
 * and scatters it with `burst`.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type V3 = [number, number, number];
type Pose = { p: THREE.Vector3; q: THREE.Quaternion; s: V3 };
type Tone = "plate" | "brand" | "panel" | "line" | "bar" | "accent";

const RADIUS = 0.055;
const UI: { p: V3; s: V3; tone: Tone }[] = [
  { p: [0, 0, -0.12], s: [6.3, 4.1, 0.14], tone: "plate" },
  { p: [-2.52, 0, 0.06], s: [1.02, 3.84, 0.2], tone: "brand" },
  ...[1.35, 0.95, 0.55, 0.15].map((y) => ({ p: [-2.52, y, 0.2] as V3, s: [0.66, 0.13, 0.12] as V3, tone: "line" as Tone })),
  { p: [0.56, 1.66, 0.04], s: [4.86, 0.5, 0.16], tone: "panel" },
  ...[-1.07, 0.56, 2.19].map((x) => ({ p: [x, 0.88, 0.06] as V3, s: [1.5, 0.8, 0.2] as V3, tone: "panel" as Tone })),
  { p: [-0.26, -0.78, 0.04], s: [3.12, 2.26, 0.16], tone: "panel" },
  ...[0.7, 1.15, 0.9, 1.5, 1.25, 1.75].map((h, i) => ({ p: [-1.46 + i * 0.48, -1.7 + h / 2, 0.24] as V3, s: [0.3, h, 0.26] as V3, tone: "bar" as Tone })),
  { p: [2.19, -0.78, 0.04], s: [1.5, 2.26, 0.16], tone: "panel" },
  ...[0.02, -0.34, -0.7].map((y) => ({ p: [2.19, y, 0.18] as V3, s: [1.12, 0.16, 0.12] as V3, tone: "bar" as Tone })),
  { p: [2.19, -1.46, 0.24], s: [1.12, 0.36, 0.24], tone: "accent" },
];
const N = UI.length;

function buildPoses(): Pose[][] {
  const idea: Pose[] = [], lattice: Pose[] = [], ui: Pose[] = [];
  const up = new THREE.Vector3(0, 0, 1);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const cells: V3[] = [];
  for (let y = 1; y >= -1; y--) for (let z = 1; z >= -1; z--) for (let x = -1; x <= 1; x++) cells.push([x, y, z]);
  const order = cells.filter(([x, y, z]) => !(x === 1 && y === 1) && !(x === 0 && y === 1 && z === 1) && !(x === 0 && y === 0 && z === 0));
  for (let i = 0; i < N; i++) {
    const core = UI[i].tone === "accent";
    if (core) idea.push({ p: new THREE.Vector3(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.6, 0.7, 0)), s: [1.15, 1.15, 1.15] });
    else {
      const t = (i + 0.5) / (N - 1), yy = 1 - 2 * t, r = Math.sqrt(1 - yy * yy), a = i * golden;
      const dir = new THREE.Vector3(Math.cos(a) * r, yy, Math.sin(a) * r);
      const q = new THREE.Quaternion().setFromUnitVectors(up, dir).multiply(new THREE.Quaternion().setFromAxisAngle(up, i * 0.9));
      idea.push({ p: dir.multiplyScalar(1.95 + (i % 3) * 0.16), q, s: [0.86 + (i % 4) * 0.12, 0.72 + (i % 3) * 0.14, 0.13] });
    }
    const c = order[i % order.length];
    lattice.push({ p: new THREE.Vector3(c[0] * 1.12, c[1] * 1.12, c[2] * 1.12), q: new THREE.Quaternion(), s: [0.96, 0.96, 0.96] });
    ui.push({ p: new THREE.Vector3(...UI[i].p), q: new THREE.Quaternion(), s: UI[i].s });
  }
  // The bright block takes the most visible lattice cell.
  const accent = UI.findIndex((b) => b.tone === "accent");
  const front = lattice.findIndex((l) => l.p.x > 1 && l.p.y === 0 && l.p.z > 1);
  if (front >= 0) { const p = lattice[accent].p; lattice[accent].p = lattice[front].p; lattice[front].p = p; }
  return [idea, lattice, ui];
}

const palette = (dark: boolean): Record<Tone, string> => dark
  ? { plate: "#1d332c", brand: "#17675d", panel: "#2c463d", line: "#75c9b1", bar: "#75c9b1", accent: "#d8ed80" }
  : { plate: "#dfe6dd", brand: "#17675d", panel: "#ffffff", line: "#8fd0bd", bar: "#2b8274", accent: "#d8ed80" };

const GROUP: { rx: number; ry: number; scale: number }[] = [
  { rx: 0.12, ry: 0, scale: 1.12 }, { rx: 0.5, ry: -0.66, scale: 1.02 }, { rx: 0.1, ry: -0.46, scale: 0.92 },
];
const smooth = (t: number) => t * t * (3 - 2 * t);

function Blocks({ stage, burst, dark, still }: { stage: number; burst?: RefObject<number>; dark: boolean; still: boolean }) {
  const { scene, gl, invalidate, viewport } = useThree();
  const group = useRef<THREE.Group>(null);
  const poses = useMemo(() => buildPoses(), []);
  const current = useRef(stage);
  const spin = useRef(0);
  const dims = useRef<string[]>([]);

  const base = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 3, RADIUS), []);
  const geos = useMemo(() => UI.map(() => base.clone()), [base]);
  const mats = useMemo(() => UI.map(() => new THREE.MeshStandardMaterial({ roughness: 0.34, metalness: 0.06 })), []);

  useEffect(() => {
    const p = palette(dark);
    UI.forEach((b, i) => {
      mats[i].color.set(p[b.tone]);
      mats[i].emissive.set(b.tone === "accent" ? "#d8ed80" : "#000000");
      mats[i].emissiveIntensity = dark ? 0.35 : 0.12;
    });
    invalidate();
  }, [dark, mats, invalidate]);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.05);
    // eslint-disable-next-line react-hooks/immutability -- three.js scenes are configured by mutation
    scene.environment = env.texture;
    scene.environmentIntensity = 0.42;
    invalidate();
    return () => { scene.environment = null; env.dispose(); pmrem.dispose(); room.dispose(); };
  }, [gl, scene, invalidate]);

  useEffect(() => () => { base.dispose(); geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); }, [base, geos, mats]);
  useEffect(() => { invalidate(); }, [stage, invalidate]);

  /* eslint-disable react-hooks/immutability -- per-frame mutation is how R3F animates */
  useFrame((state, rawDt) => {
    const g = group.current; if (!g) return;
    const dt = Math.min(rawDt, 0.05);
    current.current = still ? stage : THREE.MathUtils.damp(current.current, stage, 2.1, dt);
    const s = THREE.MathUtils.clamp(current.current, 0, 2);
    const from = Math.min(1, Math.floor(s)), local = s - from;
    const b = burst?.current ?? 0;
    if (!still) spin.current += dt * 0.16;

    for (let i = 0; i < N; i++) {
      const mesh = g.children[i] as THREE.Mesh;
      const delay = ((i * 7) % N) / N * 0.35;
      const t = smooth(THREE.MathUtils.clamp((local - delay) / 0.65, 0, 1));
      const A = poses[from][i], B = poses[from + 1][i];
      mesh.position.lerpVectors(A.p, B.p, t).multiplyScalar(1 + b * 2.4);
      mesh.quaternion.slerpQuaternions(A.q, B.q, t);
      mesh.scale.setScalar(Math.max(0.001, 1 - b * (UI[i].tone === "accent" ? 0.9 : 0.62)));
      const sx = A.s[0] + (B.s[0] - A.s[0]) * t, sy = A.s[1] + (B.s[1] - A.s[1]) * t, sz = A.s[2] + (B.s[2] - A.s[2]) * t;
      const key = `${sx.toFixed(3)},${sy.toFixed(3)},${sz.toFixed(3)}`;
      if (dims.current[i] !== key) {
        // Resize by moving the faces apart, so corner radii stay round.
        dims.current[i] = key;
        const src = base.attributes.position.array as Float32Array;
        const attr = geos[i].attributes.position as THREE.BufferAttribute;
        const dst = attr.array as Float32Array;
        const d = [(sx - 1) / 2, (sy - 1) / 2, (sz - 1) / 2];
        for (let v = 0; v < src.length; v++) dst[v] = src[v] + Math.sign(src[v]) * d[v % 3];
        attr.needsUpdate = true;
        geos[i].computeBoundingSphere();
      }
    }
    // Free spin belongs to the idea; it settles as the product takes shape.
    const G0 = GROUP[from], G1 = GROUP[from + 1], lt = smooth(local), free = Math.max(0, 1 - s);
    const settle = Math.round(spin.current / (Math.PI * 2)) * Math.PI * 2;
    if (!still && free < 1) spin.current = THREE.MathUtils.damp(spin.current, settle, (1 - free) * 2.5, dt);
    const px = still ? 0 : state.pointer.x, py = still ? 0 : state.pointer.y;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, THREE.MathUtils.lerp(G0.rx, G1.rx, lt) - py * 0.14, still ? 1e3 : 4, dt);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, THREE.MathUtils.lerp(G0.ry, G1.ry, lt) + spin.current + px * 0.2 + b * 1.2, still ? 1e3 : 6, dt);
    const fit = Math.min(1, viewport.width / 6.6);
    g.scale.setScalar(THREE.MathUtils.lerp(G0.scale, G1.scale, lt) * fit);
  });
  /* eslint-enable react-hooks/immutability */

  return (
    <group ref={group}>
      {UI.map((_, i) => <mesh key={i} geometry={geos[i]} material={mats[i]} castShadow receiveShadow frustumCulled={false} />)}
    </group>
  );
}

export default function MorphObject({ stage, burst, dark, still, active }: {
  stage: number; burst?: RefObject<number>; dark: boolean; still: boolean; active: boolean;
}) {
  return (
    <Canvas aria-hidden flat shadows="percentage" dpr={[1, 1.6]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 9.4], fov: 38 }} frameloop={still ? "demand" : active ? "always" : "never"}
      style={{ pointerEvents: "none" }} eventSource={typeof document === "undefined" ? undefined : document.body} eventPrefix="client">
      <ambientLight intensity={dark ? 0.25 : 0.55} />
      <directionalLight position={[4, 6.5, 7]} intensity={dark ? 1.9 : 1.75} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.03}
        shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <Blocks stage={stage} burst={burst} dark={dark} still={still} />
    </Canvas>
  );
}
