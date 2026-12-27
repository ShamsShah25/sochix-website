"use client";

import { Environment, Lightformer, MeshTransmissionMaterial, PerformanceMonitor, Sparkles, useTexture } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState } from "react";
import { MathUtils, MeshPhysicalMaterial, NeutralToneMapping, SRGBColorSpace, type Group, type PerspectiveCamera, type Texture } from "three";
import { markGeometry } from "./mark-geometry";

/** The cameras used in Blender for the two still images. The live scene is framed exactly like `object-fit: cover` does. */
const SHOTS = {
  wide: { ratio: 2200 / 1375, target: [-2.45, 2.35], distance: 17, fov: 2 * Math.atan((18 / 55) * (1375 / 2200)) },
  tall: { ratio: 0.8, target: [0, 1.35], distance: 20, fov: 2 * Math.atan(18 / 55) },
};
export type Shot = keyof typeof SHOTS;

/** Fades the mirrored copy with depth, which gives a soft reflection without drawing the scene again. */
function reflected(m: MeshPhysicalMaterial, strength: number) {
  const copy = m.clone();
  copy.transparent = true; copy.transmission = 0; copy.opacity = strength;
  copy.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("void main() {", "varying float vDrop;\nvoid main() {\n  vDrop = (modelMatrix * vec4(position, 1.0)).y;");
    shader.fragmentShader = shader.fragmentShader.replace("void main() {", "varying float vDrop;\nvoid main() {").replace("#include <dithering_fragment>", "#include <dithering_fragment>\n  gl_FragColor.a *= smoothstep(-2.6, 0.1, vDrop);");
  };
  return copy;
}

function Sculpture({ shot, onReady }: { shot: Shot; onReady: () => void }) {
  const turn = useRef<Group>(null), front = useRef<Group>(null), back = useRef<Group>(null), mirrorFront = useRef<Group>(null), mirrorBack = useRef<Group>(null);
  const state = useRef({ x: 0, y: 0, scroll: 0, frames: 0 });
  const parts = useMemo(() => {
    const geometry = markGeometry();
    const bar = new MeshPhysicalMaterial({ color: "#4257ff", metalness: 1, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.1, emissive: "#4257ff", emissiveIntensity: 0.1 });
    const glass = new MeshPhysicalMaterial({ color: "#0d7f9c", roughness: 0.2 });
    return { geometry, bar, barMirror: reflected(bar, 0.2), glassMirror: reflected(glass, 0.2) };
  }, []);

  useFrame(({ pointer, clock, camera, size }, delta) => {
    const s = state.current, { ratio, target, distance, fov } = SHOTS[shot], cam = camera as PerspectiveCamera & { manual?: boolean };
    const damp = (from: number, to: number, speed: number) => MathUtils.damp(from, to, speed, Math.min(delta, 0.05));
    const start = Math.min(1, clock.elapsedTime / 2.5), t = clock.elapsedTime;
    s.x = damp(s.x, pointer.x, 2.6); s.y = damp(s.y, pointer.y, 2.6);
    s.scroll = damp(s.scroll, Math.min(1, window.scrollY / Math.max(1, window.innerHeight)), 6);

    // Turns slowly by itself, follows the pointer, and unwinds as the page scrolls.
    turn.current!.rotation.y = MathUtils.degToRad(-28) + s.x * 0.34 + Math.sin(t * 0.35) * 0.1 * start + s.scroll * 0.9;
    const part = s.scroll * 1.5 + (Math.sin(t * 0.6) * 0.03 + 0.03) * start;
    for (const g of [front, mirrorFront]) g.current!.position.set(part * 0.5, 0, part);
    for (const g of [back, mirrorBack]) g.current!.position.set(-part * 0.5, 0, -part);

    // Same crop as the still behind it: scale to cover, keep the object's side in view.
    const cover = Math.max(size.width / ratio, size.height), fullW = cover * ratio, focus = shot === "wide" ? 0.72 : 0.5;
    cam.manual = true; cam.fov = MathUtils.radToDeg(fov); cam.aspect = ratio; cam.near = 1; cam.far = 80;
    cam.setViewOffset(fullW, cover, (fullW - size.width) * focus, (cover - size.height) * 0.5, size.width, size.height);
    const el = MathUtils.degToRad(8 + s.y * -2.5 + s.scroll * 7), az = MathUtils.degToRad(s.x * -3), d = distance * (1 - s.scroll * 0.16);
    cam.position.set(target[0] + Math.sin(az) * Math.cos(el) * d, target[1] + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(target[0], target[1], 0);
    if (++s.frames === 3) onReady();
  });

  const { geometry, bar, barMirror, glassMirror } = parts;
  // Real refraction: the bar behind bends through the strands. The backdrop is what the empty parts look through to.
  const backdrop = useTexture(shot === "wide" ? "/plate.webp" : "/plate-tall.webp", (t: Texture) => { t.colorSpace = SRGBColorSpace; });
  const glass = (
    <MeshTransmissionMaterial background={backdrop} backside backsideThickness={0.5} samples={shot === "wide" ? 6 : 3} resolution={shot === "wide" ? 768 : 384} backsideResolution={512}
      thickness={0.55} ior={1.32} roughness={0.03} chromaticAberration={0.05} anisotropy={0} distortion={0} distortionScale={0} temporalDistortion={0} color="#8debff" attenuationColor="#18a6c9" attenuationDistance={0.9}
      emissive="#0f9cbd" emissiveIntensity={0.34} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={1.7} />
  );
  return (
    <group ref={turn}>
      <mesh geometry={geometry.bar} material={bar} />
      <group ref={front}><mesh geometry={geometry.front}>{glass}</mesh></group><group ref={back}><mesh geometry={geometry.back}>{glass}</mesh></group>
      <group scale={[1, -1, 1]}><mesh geometry={geometry.bar} material={barMirror} /><group ref={mirrorFront}><mesh geometry={geometry.front} material={glassMirror} /></group><group ref={mirrorBack}><mesh geometry={geometry.back} material={glassMirror} /></group></group>
    </group>
  );
}

/** Soft boxes in the same places as the Blender lights. They only appear in reflections, and are drawn once. */
function Studio() {
  return (
    <Environment resolution={512} frames={1}>
      <color attach="background" args={["#141d66"]} />
      <Lightformer position={[-6, 10, 8]} scale={5} intensity={7} target={[0, 2.5, 0]} />
      <Lightformer position={[10, 7, 2]} scale={[3, 10, 1]} intensity={7} color="#7e8cff" target={[0, 2.5, 0]} />
      <Lightformer position={[-10, 6, 1]} scale={[2.5, 10, 1]} intensity={6} color="#5fe0ff" target={[0, 2.5, 0]} />
      <Lightformer position={[2, 8, 13]} scale={[12, 3.5, 1]} intensity={2.6} color="#dfe5ff" target={[0, 2.5, 0]} />
      <Lightformer position={[-6.5, 4, 11]} scale={[1.2, 11, 1]} intensity={7} target={[0, 2.5, 0]} />
      <Lightformer position={[8, 3.5, 9]} scale={[1.1, 10, 1]} intensity={7} color="#cfd8ff" target={[0, 2.5, 0]} />
      {/* Wide, dimmer panels, so the metal keeps a gradient at every angle it turns to. */}
      <Lightformer position={[-9, 6, 10]} scale={[7, 11, 1]} intensity={2.6} color="#b4beff" target={[0, 2.5, 0]} />
      <Lightformer position={[3, 7, 14]} scale={[5, 9, 1]} intensity={3.2} color="#c9d1ff" target={[0, 2.5, 0]} />
      <Lightformer position={[13, 5, 7]} scale={[6, 11, 1]} intensity={2.4} color="#8f9dff" target={[0, 2.5, 0]} />
      <Lightformer position={[0, 3, -12]} scale={[16, 7, 1]} intensity={0.9} color="#3a4dff" target={[0, 2.5, 0]} />
    </Environment>
  );
}

export default function HeroScene({ shot, active, onReady, onSlow }: { shot: Shot; active: boolean; onReady: () => void; onSlow: () => void }) {
  const small = shot === "tall";
  const [dpr, setDpr] = useState(small ? 1.5 : 1.75);
  return (
    <Canvas dpr={[1, dpr]} frameloop={active ? "always" : "never"} flat={false} eventSource={document.body} eventPrefix="client" style={{ pointerEvents: "none" }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance", toneMapping: NeutralToneMapping }} camera={{ position: [0, 4, 18], fov: 25 }}>
      {/* Lowers the resolution first. If that isn't enough, the still image takes over for good. */}
      <PerformanceMonitor bounds={() => [32, 55]} flipflops={2} onDecline={() => { if (dpr > 1) setDpr(1); else onSlow(); }} />
      <Studio />
      <directionalLight position={[-6, 10, 8]} intensity={2.6} />
      <Suspense fallback={null}><Sculpture shot={shot} onReady={onReady} /></Suspense>
      <Sparkles count={small ? 18 : 46} scale={[13, 6, 6]} position={[0, 3.2, 0]} size={1.7} speed={0.18} opacity={0.5} color="#9fdcff" />
    </Canvas>
  );
}
