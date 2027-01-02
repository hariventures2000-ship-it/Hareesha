"use client";
/** A floor of points with a slow swell, lit along one moving streak. */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const COLS = 170, ROWS = 64;
const vertex = /* glsl */ `
  uniform float uTime; uniform vec2 uPointer; uniform float uDpr;
  varying float vLit; varying float vFade;
  void main() {
    vec3 p = position;
    float swell = sin(p.x * .42 + uTime * .5) * .34 + sin(p.z * .7 - uTime * .38 + p.x * .18) * .3;
    float near = exp(-pow(distance(p.xz, uPointer), 2.) * .22);
    p.y += swell + near * .75;
    float path = p.z - sin(p.x * .34 + uTime * .22) * 2.1;
    float run = .55 + .45 * sin(p.x * .5 - uTime * 1.5);
    vLit = exp(-path * path * 1.9) * run + near * .55;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    vFade = smoothstep(17., 5., -mv.z) * smoothstep(14., 8., abs(p.x));
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.5 + vLit * 3.2) * uDpr * (8. / -mv.z);
  }`;
const fragment = /* glsl */ `
  uniform float uDark; varying float vLit; varying float vFade;
  void main() {
    float d = length(gl_PointCoord - .5);
    float a = smoothstep(.5, .12, d);
    vec3 c = mix(mix(vec3(.45, .60, .54), vec3(.27, .46, .40), uDark), mix(vec3(.05, .42, .36), vec3(.847, .929, .502), uDark), clamp(vLit * 1.3, 0., 1.));
    gl_FragColor = vec4(c, a * vFade * (.34 + vLit * .8));
  }`;

function Floor({ still, dark }: { still: boolean; dark: boolean }) {
  const { viewport, invalidate } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useMemo(() => {
    const a = new Float32Array(COLS * ROWS * 3);
    for (let r = 0, i = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++, i += 3) { a[i] = (c / (COLS - 1) - 0.5) * 28; a[i + 2] = (r / (ROWS - 1) - 0.5) * 13; }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(a, 3));
  }, []);
  const uniforms = useMemo(() => ({ uTime: { value: 6 }, uPointer: { value: new THREE.Vector2(50, 50) }, uDpr: { value: 1 }, uDark: { value: 1 } }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  useEffect(() => { if (mat.current) mat.current.uniforms.uDark.value = dark ? 1 : 0; invalidate(); }, [dark, invalidate]);
  useFrame((s, dt) => {
    const u = mat.current?.uniforms; if (!u) return;
    u.uDpr.value = viewport.dpr;
    if (still) return;
    u.uTime.value += Math.min(dt, 0.05);
    const k = 1 - Math.exp(-4 * dt);
    if (s.pointer.x || s.pointer.y) { u.uPointer.value.x += (s.pointer.x * 9 - u.uPointer.value.x) * k; u.uPointer.value.y += (-s.pointer.y * 6 - u.uPointer.value.y) * k; }
  });
  return <points geometry={geo} frustumCulled={false}><shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending} /></points>;
}

export default function LightField({ still, active, dark }: { still: boolean; active: boolean; dark: boolean }) {
  return (
    <Canvas aria-hidden flat dpr={[1, 1.5]} gl={{ antialias: false, alpha: true }} camera={{ position: [0, 3.5, 9], fov: 46, rotation: [-0.3, 0, 0] }}
      frameloop={still ? "demand" : active ? "always" : "never"} style={{ pointerEvents: "none" }} eventSource={typeof document === "undefined" ? undefined : document.body} eventPrefix="client">
      <Floor still={still} dark={dark} />
    </Canvas>
  );
}
