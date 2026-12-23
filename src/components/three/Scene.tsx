"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scene, updateSignal, type SceneSection } from "@/lib/signal";
import { orbFragment, orbVertex, particlesFragment, particlesVertex } from "./shaders";

type Target = { x: number; y: number; z: number; s: number; spread: number; tint: number };

/** Where the orb sits for each section on wide screens. */
const TARGETS: Record<SceneSection, Target> = {
  top: { x: 1.75, y: 0.05, z: 0, s: 1.15, spread: 1, tint: 0 },
  about: { x: 3.6, y: 1.3, z: -3, s: 0.85, spread: 0.9, tint: 0.15 },
  experience: { x: -3.9, y: 0.5, z: -3.5, s: 0.8, spread: 0.85, tint: 0.3 },
  work: { x: 0, y: 0, z: -7, s: 1.4, spread: 1.4, tint: 0.45 },
  expertise: { x: 3.5, y: -1, z: -3, s: 0.9, spread: 1.55, tint: 0.6 },
  education: { x: -3.5, y: 1, z: -3, s: 0.75, spread: 0.9, tint: 0.75 },
  contact: { x: 0, y: -2.9, z: -1, s: 1.2, spread: 1.15, tint: 0.9 },
};

/** Mobile keeps the orb centred: above the copy in the hero, a glow behind it elsewhere. */
const MOBILE_Y: Record<SceneSection, number> = {
  top: 1.35, about: 0, experience: 0, work: 0, expertise: 0, education: 0, contact: -2.6,
};

export type ExploreNode = { id: string; label: string };

/** Deterministic PRNG (mulberry32) so particle layouts stay stable across renders. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Orb({ detail }: { detail: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uLevel: { value: 0 }, uTint: { value: 0 } }), []);
  useFrame((state) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value = state.clock.elapsedTime;
    mat.current.uniforms.uLevel.value = scene.level;
  });
  return (
    <mesh name="orb" rotation={[0.3, 0, 0]}>
      <icosahedronGeometry args={[1, detail]} />
      <shaderMaterial ref={mat} vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
    </mesh>
  );
}

function Spectrum({ count, pixel }: { count: number; pixel: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const band = new Float32Array(count);
    const angle = new Float32Array(count);
    const jitter = new Float32Array(count);
    const pos = new Float32Array(count * 3);
    const rand = seeded(11);
    for (let i = 0; i < count; i++) {
      band[i] = i % 8;
      angle[i] = rand() * Math.PI * 2;
      jitter[i] = rand() * 2 - 1;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aBand", new THREE.BufferAttribute(band, 1));
    g.setAttribute("aAngle", new THREE.BufferAttribute(angle, 1));
    g.setAttribute("aJitter", new THREE.BufferAttribute(jitter, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
    return g;
  }, [count]);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uBands: { value: new Array(8).fill(0) }, uSpread: { value: 1 }, uPixel: { value: pixel } }),
    [pixel],
  );
  useFrame((state) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    for (let b = 0; b < 8; b++) u.uBands.value[b] = scene.bands[b] * (1 + scene.level * 0.8);
  });
  return (
    <points name="spectrum" geometry={geometry} rotation={[0.42, 0, -0.12]}>
      <shaderMaterial
        ref={mat}
        vertexShader={particlesVertex}
        fragmentShader={particlesFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    const rand = seeded(29);
    for (let i = 0; i < count; i++) {
      const r = 7 + rand() * 14;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(rand() * 2 - 1);
      p.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th) - 6], i * 3);
    }
    return p;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.008;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#9fb3d9" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Nodes({ nodes, onSelect }: { nodes: ExploreNode[]; onSelect: (i: number) => void }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.06;
  });
  return (
    <group ref={ref}>
      {nodes.map((n, i) => {
        const a = (i / nodes.length) * Math.PI * 2;
        const y = Math.sin(i * 1.9) * 0.7;
        return (
          <group key={n.id} position={[Math.cos(a) * 2.6, y, Math.sin(a) * 2.6]}>
            <mesh>
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshBasicMaterial color="#c7f6ff" />
            </mesh>
            <Html center zIndexRange={[70, 60]}>
              <button
                onClick={() => onSelect(i)}
                onMouseEnter={() => (scene.boost = Math.min(1.5, scene.boost + 0.4))}
                className="pointer-events-auto whitespace-nowrap rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm text-paper backdrop-blur-md transition-colors hover:border-signal hover:text-signal"
                style={{ transform: "translateY(-26px)" }}
              >
                <span className="mr-2 font-mono text-[10px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

function Rig({ explore, reduce }: { explore: boolean; reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spectrumScale = useRef(1);
  const { size, scene: three } = useThree();
  const tint = useRef(0);

  useFrame((state, dt) => {
    const t = reduce ? 0 : state.clock.elapsedTime;
    updateSignal(t);
    const g = group.current;
    if (!g) return;

    const mobile = size.width < 768;
    const base = explore
      ? { x: 0, y: 0, z: 0, s: 1, spread: 1.05, tint: 0.5 }
      : TARGETS[scene.section];
    const x = mobile ? 0 : base.x;
    const y = mobile && !explore ? MOBILE_Y[scene.section] : base.y;
    const s = (mobile ? 0.72 : 1) * base.s * (1 + scene.level * 0.06);
    const k = 1 - Math.exp(-dt * 2.2);

    g.position.x += (x - g.position.x) * k;
    g.position.y += (y - g.position.y) * k;
    const recede = mobile && !explore && scene.section !== "top" && scene.section !== "contact";
    const z = recede ? -9 : base.z;
    g.position.z += (z - g.position.z) * k;
    const sc = g.scale.x + (s - g.scale.x) * k;
    g.scale.setScalar(sc);
    if (!reduce) g.rotation.y += dt * 0.12;

    spectrumScale.current += (base.spread - spectrumScale.current) * k;
    tint.current += (base.tint - tint.current) * k * 0.5;

    const spectrum = three.getObjectByName("spectrum") as THREE.Points | undefined;
    const sm = spectrum?.material as THREE.ShaderMaterial | undefined;
    if (sm) sm.uniforms.uSpread.value = spectrumScale.current;
    const orb = three.getObjectByName("orb") as THREE.Mesh | undefined;
    const om = orb?.material as THREE.ShaderMaterial | undefined;
    if (om) om.uniforms.uTint.value = tint.current;

    const camera = state.camera;
    const camZ = explore ? (mobile ? 7.2 : 5.4) : mobile ? 7.4 : 6.5;
    camera.position.x += (scene.pointer.x * 0.45 - camera.position.x) * k;
    camera.position.y += (scene.pointer.y * 0.3 + (explore ? 1.1 : 0) - camera.position.y) * k;
    camera.position.z += (camZ - camera.position.z) * k;
    camera.lookAt(explore ? 0 : g.position.x * 0.25, 0, 0);
  });

  return (
    <group ref={group}>
      <Orb detail={size.width < 768 ? 32 : 80} />
      <Spectrum count={size.width < 768 ? 2400 : 6400} pixel={Math.min(pixelRatio(), 2)} />
    </group>
  );
}

function pixelRatio() {
  return typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
}

export default function Scene({
  explore,
  nodes,
  onSelect,
  reduce,
}: {
  explore: boolean;
  nodes: ExploreNode[];
  onSelect: (i: number) => void;
  reduce: boolean;
}) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      dpr={[1, mobile ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 6.5], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
      frameloop={reduce ? "demand" : "always"}
    >
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 8, 26]} />
      <Dust count={mobile ? 500 : 1200} />
      <Rig explore={explore} reduce={reduce} />
      {explore && <Nodes nodes={nodes} onSelect={onSelect} />}
      {!mobile && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.18} luminanceSmoothing={0.35} radius={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
