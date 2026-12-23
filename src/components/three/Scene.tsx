"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scene, updateSignal } from "@/lib/signal";
import { glowFragment, haloFragment, haloVertex, ringFragment, ringVertex } from "./shaders";

/** Pose of the ring on each page. x/y/z position, s scale, rx/ry tilt (radians), tint shifts the colour. */
type Pose = { x: number; y: number; z: number; s: number; rx: number; ry: number; tint: number; my: number };

const POSES: Record<string, Pose> = {
  prologue: { x: 0, y: 0.05, z: 0, s: 1.25, rx: 0.12, ry: 0, tint: 0, my: 0.15 },
  origins: { x: 2.3, y: 0.1, z: -0.4, s: 0.95, rx: 0.45, ry: -0.75, tint: 0.12, my: 1.35 },
  motion: { x: 2.3, y: 0, z: -0.4, s: 0.95, rx: 1.05, ry: 0.35, tint: 0.26, my: 1.35 },
  listening: { x: 2.4, y: 0.1, z: -0.4, s: 1, rx: 0.2, ry: -1.05, tint: 0.4, my: 1.35 },
  measuring: { x: 2.3, y: 0, z: -0.4, s: 0.95, rx: 1.3, ry: -0.2, tint: 0.55, my: 1.35 },
  speaking: { x: 2.3, y: 0.05, z: -0.4, s: 1, rx: 0.35, ry: 0.8, tint: 0.7, my: 1.35 },
  craft: { x: 2.3, y: 0, z: -0.4, s: 0.95, rx: 0.9, ry: -0.9, tint: 0.85, my: 1.35 },
  next: { x: 0, y: 0.05, z: 0, s: 1.3, rx: 0.08, ry: 0, tint: 1, my: 0.2 },
  summary: { x: 0, y: 0, z: -5, s: 1.5, rx: 1.15, ry: 0, tint: 0.5, my: 0 },
};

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

const RADIUS = 1.5;

function useRingUniforms(extra: Record<string, { value: unknown }> = {}) {
  return useMemo(
    () => ({
      uTime: { value: 0 },
      uLevel: { value: 0 },
      uTint: { value: 0 },
      uBands: { value: new Array(8).fill(0) },
      ...extra,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
}

function Halo({ count, pixel }: { count: number; pixel: number }) {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const band = new Float32Array(count);
    const angle = new Float32Array(count);
    const jitter = new Float32Array(count);
    const rand = seeded(11);
    for (let i = 0; i < count; i++) {
      band[i] = i % 8;
      angle[i] = rand() * Math.PI * 2;
      jitter[i] = (rand() + rand() - 1) * 1.2;
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aBand", new THREE.BufferAttribute(band, 1));
    g.setAttribute("aAngle", new THREE.BufferAttribute(angle, 1));
    g.setAttribute("aJitter", new THREE.BufferAttribute(jitter, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    return g;
  }, [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBands: { value: new Array(8).fill(0) },
      uRadius: { value: RADIUS },
      uSpread: { value: 1 },
      uPixel: { value: pixel },
    }),
    [pixel],
  );
  return (
    <points name="halo" geometry={geometry}>
      <shaderMaterial
        vertexShader={haloVertex}
        fragmentShader={haloFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Ring({ mobile, reduce }: { mobile: boolean; reduce: boolean }) {
  const core = useRingUniforms();
  const glow = useRingUniforms({ uStrength: { value: mobile ? 0.36 : 0.16 } });
  const orbitA = useRef<THREE.Mesh>(null);
  const orbitB = useRef<THREE.Mesh>(null);
  const spin = useRef<THREE.Group>(null);
  const tint = useRef(0);

  useFrame((state, dt) => {
    const t = reduce ? 0 : state.clock.elapsedTime;
    const pose = POSES[scene.page] ?? POSES.prologue;
    tint.current += (pose.tint - tint.current) * (1 - Math.exp(-dt * 1.2));
    for (const u of [core, glow]) {
      u.uTime.value = t;
      u.uLevel.value = scene.level;
      u.uTint.value = tint.current;
      const bands = u.uBands.value as number[];
      for (let b = 0; b < 8; b++) bands[b] = scene.bands[b] * (1 + scene.level);
    }
    const halo = state.scene.getObjectByName("halo") as THREE.Points | undefined;
    const hm = halo?.material as THREE.ShaderMaterial | undefined;
    if (hm) {
      hm.uniforms.uTime.value = t;
      for (let b = 0; b < 8; b++) hm.uniforms.uBands.value[b] = scene.bands[b] * (1 + scene.level * 0.8);
    }
    if (reduce) return;
    if (spin.current) spin.current.rotation.z += dt * 0.05;
    if (orbitA.current) {
      orbitA.current.rotation.x += dt * 0.11;
      orbitA.current.rotation.y += dt * 0.07;
    }
    if (orbitB.current) {
      orbitB.current.rotation.y -= dt * 0.09;
      orbitB.current.rotation.z += dt * 0.05;
    }
  });

  const tubular = mobile ? 320 : 640;
  return (
    <group>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[RADIUS, 0.028, 20, tubular]} />
          <shaderMaterial vertexShader={ringVertex} fragmentShader={ringFragment} uniforms={core} />
        </mesh>
        <mesh>
          <torusGeometry args={[RADIUS, 0.2, 24, tubular]} />
          <shaderMaterial
            vertexShader={ringVertex}
            fragmentShader={glowFragment}
            uniforms={glow}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <Halo count={mobile ? 2200 : 5200} pixel={Math.min(pixelRatio(), 2)} />
      </group>
      <mesh ref={orbitA} rotation={[0.9, 0.2, 0]}>
        <torusGeometry args={[RADIUS * 1.22, 0.0045, 6, 256]} />
        <meshBasicMaterial color="#a5b4fc" transparent opacity={0.35} />
      </mesh>
      <mesh ref={orbitB} rotation={[-0.6, 0.8, 0]}>
        <torusGeometry args={[RADIUS * 1.42, 0.0035, 6, 256]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.22} />
      </mesh>
    </group>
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

function Rig({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const warp = useRef(0);
  const { size } = useThree();
  const mobile = size.width < 768;

  useFrame((state, dt) => {
    updateSignal(reduce ? 0 : state.clock.elapsedTime);
    const g = group.current;
    if (!g) return;

    const pose = POSES[scene.page] ?? POSES.prologue;
    const k = 1 - Math.exp(-dt * 2.4);
    warp.current += (scene.warp - warp.current) * (1 - Math.exp(-dt * (scene.warp > warp.current ? 3.2 : 2)));
    const w = reduce ? 0 : warp.current;

    const x = mobile ? 0 : pose.x;
    const y = mobile ? pose.my : pose.y;
    const z = pose.z - scene.depth * 3.2 + w * 3.5;
    const s = (mobile ? 0.62 : 1) * pose.s * (1 + scene.level * 0.05) * (1 + w * w * 4);

    g.position.x += (x - g.position.x) * k;
    g.position.y += (y - g.position.y) * k;
    g.position.z += (z - g.position.z) * k;
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);
    g.rotation.x += (pose.rx + scene.pointer.y * 0.15 - g.rotation.x) * k;
    g.rotation.y += (pose.ry + scene.pointer.x * 0.25 - g.rotation.y) * k;

    const cam = state.camera;
    cam.position.x += (scene.pointer.x * 0.4 - cam.position.x) * k;
    cam.position.y += (scene.pointer.y * 0.25 - cam.position.y) * k;
    cam.position.z += ((mobile ? 7.6 : 6.5) - cam.position.z) * k;
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <Ring mobile={mobile} reduce={reduce} />
    </group>
  );
}

function pixelRatio() {
  return typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
}

export default function Scene({ reduce }: { reduce: boolean }) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      dpr={[1, mobile ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 6.5], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: !mobile, powerPreference: "high-performance", alpha: false }}
    >
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 8, 26]} />
      <Dust count={mobile ? 500 : 1200} />
      <Rig reduce={reduce} />
      {!mobile && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={0.28} luminanceSmoothing={0.3} radius={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
