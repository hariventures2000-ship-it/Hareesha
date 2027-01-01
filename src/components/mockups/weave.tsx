"use client";
import { useId } from "react";
/** Cloth drawn from thread counts: [colour, width] bands repeated in warp and weft. */
export type Cloth = { bands: [string, number][]; ground: string; weft?: boolean };
export const cloths = {
  madras: { ground: "#8e2f2a", bands: [["#8e2f2a", 26], ["#e0a63c", 4], ["#1f3350", 16], ["#f1e6d2", 3], ["#8e2f2a", 8], ["#1f3350", 5]] },
  indigo: { ground: "#223a5a", bands: [["#223a5a", 20], ["#e9e4d6", 2], ["#223a5a", 6], ["#e9e4d6", 2], ["#3c5f86", 12]] },
  turmeric: { ground: "#dd9f33", weft: false, bands: [["#dd9f33", 22], ["#f6ead0", 5], ["#dd9f33", 5], ["#8e2f2a", 3]] },
  leaf: { ground: "#5d7350", bands: [["#5d7350", 18], ["#e8e6cf", 12], ["#5d7350", 4], ["#2c3d2b", 6]] },
  chalk: { ground: "#efe9dc", bands: [["#efe9dc", 24], ["#2a2c2b", 2], ["#efe9dc", 5], ["#2a2c2b", 2]] },
  brick: { ground: "#b9573a", weft: false, bands: [["#b9573a", 14], ["#efd9c2", 2], ["#b9573a", 3], ["#efd9c2", 7], ["#5c2a22", 4]] },
} satisfies Record<string, Cloth>;
export type ClothId = keyof typeof cloths;

export function Weave({ cloth, className, zoom = 2 }: { cloth: ClothId; className?: string; zoom?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c: Cloth = cloths[cloth];
  const size = c.bands.reduce((n, [, w]) => n + w, 0);
  const starts = c.bands.map((_, i) => c.bands.slice(0, i).reduce((n, [, w]) => n + w, 0));
  return (
    <svg className={className} width="100%" height="100%" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`t${id}`} width="2" height="2" patternUnits="userSpaceOnUse" patternTransform={`scale(${zoom * 0.9})`}><path d="M0 0h1v1H0zM1 1h1v1H1z" fill="#000" opacity=".13" /><path d="M1 0h1v1H1z" fill="#fff" opacity=".1" /></pattern>
        <pattern id={`p${id}`} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform={`scale(${zoom})`}>
          <rect width={size} height={size} fill={c.ground} />
          {c.bands.map(([f, w], i) => <rect key={i} x={starts[i]} width={w} height={size} fill={f} />)}
          {c.weft !== false && c.bands.map(([f, w], i) => <rect key={`w${i}`} y={starts[i]} height={w} width={size} fill={f} opacity=".5" />)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#p${id})`} /><rect width="100%" height="100%" fill={`url(#t${id})`} />
    </svg>
  );
}
