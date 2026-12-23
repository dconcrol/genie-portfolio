"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scene, updateSignal, type SceneSection } from "@/lib/signal";
import { edgeFragment, edgeVertex, nodeFragment, nodeVertex } from "./shaders";

type Target = { x: number; y: number; z: number; s: number; spread: number; tint: number };

/** Where the network sits for each kind of page on wide screens. */
const TARGETS: Record<SceneSection, Target> = {
  top: { x: 2.5, y: 0.3, z: 0, s: 1, spread: 1, tint: 0 },
  project: { x: 5.6, y: 3, z: -4, s: 1, spread: 1.2, tint: 0.35 },
  notes: { x: 5.6, y: -3, z: -4, s: 1, spread: 1.55, tint: 0.55 },
  career: { x: 5.6, y: 3, z: -4, s: 0.9, spread: 0.85, tint: 0.2 },
  research: { x: -5.6, y: -3, z: -4, s: 1, spread: 1.4, tint: 0.65 },
  education: { x: 5.6, y: 3, z: -4, s: 0.9, spread: 0.9, tint: 0.75 },
  contact: { x: 0, y: -2.9, z: -1, s: 1.2, spread: 1.15, tint: 0.9 },
};

/** Mobile keeps the network centred: above the copy on the prologue, a distant glow elsewhere. */
const MOBILE_Y: Record<SceneSection, number> = {
  top: 1.45, project: 0, notes: 0, career: 0, research: 0, education: 0, contact: -2.6,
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

/** Layer sizes of the network: a small input, wider hidden layers, a small output. */
const LAYERS = [5, 8, 10, 10, 8, 4];
const WIDTH = 4.4;

function buildNetwork() {
  const rand = seeded(7);
  const L = LAYERS.length;
  const nodes: { p: [number, number, number]; layer: number; i: number }[][] = [];
  LAYERS.forEach((n, l) => {
    const lf = l / (L - 1);
    const radius = 0.5 + 0.8 * Math.sin(Math.PI * (0.12 + lf * 0.76));
    const row: (typeof nodes)[number] = [];
    for (let i = 0; i < n; i++) {
      const r = radius * Math.sqrt((i + 0.5) / n) * (0.9 + rand() * 0.2);
      const th = i * 2.399 + l * 0.9;
      row.push({ p: [(lf - 0.5) * WIDTH, Math.cos(th) * r, Math.sin(th) * r], layer: lf, i });
    }
    nodes.push(row);
  });

  const nodeCount = LAYERS.reduce((a, b) => a + b, 0);
  const nPos = new Float32Array(nodeCount * 3);
  const nLayer = new Float32Array(nodeCount);
  const nSeed = new Float32Array(nodeCount);
  const nBand = new Float32Array(nodeCount);
  let k = 0;
  nodes.flat().forEach((n) => {
    nPos.set(n.p, k * 3);
    nLayer[k] = n.layer;
    nSeed[k] = rand();
    nBand[k] = n.i % 8;
    k++;
  });

  const edges: { a: (typeof nodes)[number][number]; b: (typeof nodes)[number][number] }[] = [];
  for (let l = 0; l < L - 1; l++) {
    nodes[l].forEach((a) => {
      // Connect to the nearest nodes in the next layer so the structure reads as layers, not noise.
      const next = nodes[l + 1];
      const dist = (n: (typeof next)[number]) => Math.hypot(n.p[1] - a.p[1], n.p[2] - a.p[2]);
      const targets = new Set<number>(
        next
          .map((n, idx) => ({ idx, d: dist(n) + rand() * 0.25 }))
          .sort((u, v) => u.d - v.d)
          .slice(0, Math.min(3, next.length))
          .map((e) => e.idx),
      );
      targets.forEach((t) => edges.push({ a, b: nodes[l + 1][t] }));
    });
  }
  const ePos = new Float32Array(edges.length * 6);
  const eT = new Float32Array(edges.length * 2);
  const ePhase = new Float32Array(edges.length * 2);
  const eSpan = new Float32Array(edges.length * 4);
  const eBand = new Float32Array(edges.length * 2);
  edges.forEach((e, j) => {
    ePos.set(e.a.p, j * 6);
    ePos.set(e.b.p, j * 6 + 3);
    eT[j * 2 + 1] = 1;
    const ph = rand();
    const band = Math.floor(rand() * 8);
    ePhase[j * 2] = ePhase[j * 2 + 1] = ph;
    eBand[j * 2] = eBand[j * 2 + 1] = band;
    eSpan.set([e.a.layer, e.b.layer, e.a.layer, e.b.layer], j * 4);
  });
  return { nPos, nLayer, nSeed, nBand, ePos, eT, ePhase, eSpan, eBand };
}

/** Mutable values the rig pushes into the network every frame (kept outside React to avoid renders). */
const drive = { tint: 0, spread: 1 };

function Network({ pixel }: { pixel: number }) {
  const net = useMemo(() => buildNetwork(), []);
  const edgeMat = useRef<THREE.ShaderMaterial>(null);
  const nodeMat = useRef<THREE.ShaderMaterial>(null);
  const edgeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(net.ePos, 3));
    g.setAttribute("aT", new THREE.BufferAttribute(net.eT, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(net.ePhase, 1));
    g.setAttribute("aSpan", new THREE.BufferAttribute(net.eSpan, 2));
    g.setAttribute("aBand", new THREE.BufferAttribute(net.eBand, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
    return g;
  }, [net]);
  const nodeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(net.nPos, 3));
    g.setAttribute("aLayer", new THREE.BufferAttribute(net.nLayer, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(net.nSeed, 1));
    g.setAttribute("aBand", new THREE.BufferAttribute(net.nBand, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
    return g;
  }, [net]);
  const shared = useMemo(
    () => ({
      uTime: { value: 0 },
      uLevel: { value: 0 },
      uTint: { value: 0 },
      uSpread: { value: 1 },
      uBands: { value: new Array(8).fill(0) },
    }),
    [],
  );
  const nodeUniforms = useMemo(() => ({ ...shared, uPixel: { value: pixel } }), [shared, pixel]);

  useFrame((state) => {
    for (const m of [edgeMat.current, nodeMat.current]) {
      if (!m) continue;
      const u = m.uniforms;
      u.uTime.value = state.clock.elapsedTime;
      u.uLevel.value = scene.level;
      u.uTint.value = drive.tint;
      u.uSpread.value = drive.spread;
      for (let b = 0; b < 8; b++) u.uBands.value[b] = scene.bands[b] * (1 + scene.level * 0.8);
    }
  });

  return (
    <group>
      <lineSegments geometry={edgeGeo}>
        <shaderMaterial
          ref={edgeMat}
          vertexShader={edgeVertex}
          fragmentShader={edgeFragment}
          uniforms={shared}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <points geometry={nodeGeo}>
        <shaderMaterial
          ref={nodeMat}
          vertexShader={nodeVertex}
          fragmentShader={nodeFragment}
          uniforms={nodeUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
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
  const { size } = useThree();

  useFrame((state, dt) => {
    const t = reduce ? 0 : state.clock.elapsedTime;
    updateSignal(t);
    const g = group.current;
    if (!g) return;

    const mobile = size.width < 768;
    const base = explore
      ? { x: 0, y: 0, z: 0, s: 0.62, spread: 1, tint: 0.5 }
      : TARGETS[scene.section];
    const x = mobile ? 0 : base.x;
    const y = mobile && !explore ? MOBILE_Y[scene.section] : base.y;
    const s = (mobile ? 0.5 : 0.88) * base.s * (1 + scene.level * 0.05);
    const k = 1 - Math.exp(-dt * 2.2);

    g.position.x += (x - g.position.x) * k;
    g.position.y += (y - g.position.y) * k;
    const recede = mobile && !explore && scene.section !== "top" && scene.section !== "contact";
    const z = recede ? -9 : base.z;
    g.position.z += (z - g.position.z) * k;
    const sc = g.scale.x + (s - g.scale.x) * k;
    g.scale.setScalar(sc);
    // Sway instead of spinning so the input-to-output direction always stays readable.
    g.rotation.y = reduce ? -0.2 : Math.sin(t * 0.14) * 0.2 - 0.18;
    g.rotation.x = 0.12;

    drive.spread += (1 + (base.spread - 1) * 0.35 - drive.spread) * k;
    drive.tint += (base.tint - drive.tint) * k * 0.5;

    const camera = state.camera;
    const camZ = explore ? (mobile ? 7.2 : 5.4) : mobile ? 7.4 : 6.5;
    camera.position.x += (scene.pointer.x * 0.45 - camera.position.x) * k;
    camera.position.y += (scene.pointer.y * 0.3 + (explore ? 1.1 : 0) - camera.position.y) * k;
    camera.position.z += (camZ - camera.position.z) * k;
    camera.lookAt(explore ? 0 : g.position.x * 0.25, 0, 0);
  });

  return (
    <group ref={group}>
      <Network pixel={Math.min(pixelRatio(), 2)} />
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
