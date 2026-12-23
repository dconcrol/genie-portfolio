"use client";

import { useId, useState } from "react";
import type { Diagram as Kind } from "@/content/profile";

const C = "#67e8f9";
const V = "#a78bfa";
const P = "#f0abfc";
const LINE = "rgba(237,240,247,0.22)";
const TEXT = "#edf0f7";
const DIM = "#a3abbd";
const BOX = "rgba(255,255,255,0.035)";

function Box({ x, y, w, h, label, sub, stroke = LINE, color = TEXT }: { x: number; y: number; w: number; h: number; label: string; sub?: string; stroke?: string; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={BOX} stroke={stroke} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -3 : 4)} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontSize={10.5} fill={DIM} fontFamily="var(--font-geist-mono)">
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ d, color = C, dashed = true }: { d: string; color?: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeDasharray={dashed ? "5 6" : undefined}
      markerEnd="url(#arrow)"
      style={dashed ? { animation: "flow 1.6s linear infinite" } : undefined}
    />
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={C} />
      </marker>
    </defs>
  );
}

function Frame({ title, desc, children, viewBox }: { title: string; desc: string; children: React.ReactNode; viewBox: string }) {
  const id = useId();
  return (
    <svg viewBox={viewBox} role="img" aria-labelledby={`${id}-t ${id}-d`} className="h-auto w-full" fontFamily="var(--font-geist)">
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{desc}</desc>
      <Defs />
      {children}
    </svg>
  );
}

function Training() {
  return (
    <Frame
      viewBox="0 0 560 330"
      title="Conceptual illustration: shared training interface"
      desc="Three dataset adapters feed a shared training interface through a dataset contract. Training writes checkpoints, and a restore path governed by compatibility rules loops back into training."
    >
      {["Dataset A", "Dataset B", "Dataset C"].map((d, i) => (
        <g key={d}>
          <Box x={16} y={30 + i * 78} w={128} h={52} label={d} sub="adapter" />
          <Flow d={`M144 ${56 + i * 78} C 180 ${56 + i * 78}, 180 134, 212 134`} />
        </g>
      ))}
      <text x={178} y={22} textAnchor="middle" fontSize={10.5} fill={C} fontFamily="var(--font-geist-mono)">
        dataset contract
      </text>
      <Box x={214} y={100} w={150} h={68} label="Shared training" sub="interface" stroke={C} />
      <Flow d="M364 134 L 412 134" />
      <Box x={414} y={108} w={130} h={52} label="Training run" />
      <Flow d="M479 160 L 479 222" color={V} dashed={false} />
      <Box x={414} y={224} w={130} h={52} label="Checkpoint" stroke={V} />
      <path
        d="M414 250 C 330 250, 289 250, 289 172"
        fill="none"
        stroke={P}
        strokeWidth={1.6}
        strokeDasharray="5 6"
        markerEnd="url(#arrow)"
        style={{ animation: "flow 1.6s linear infinite reverse" }}
      />
      <text x={300} y={300} textAnchor="middle" fontSize={10.5} fill={P} fontFamily="var(--font-geist-mono)">
        restore · compatibility rules
      </text>
    </Frame>
  );
}

function Bestrq() {
  const frames = 12;
  const masked = new Set([3, 4, 5, 8, 9]);
  return (
    <Frame
      viewBox="0 0 560 340"
      title="BEST-RQ: fixed targets and masked prediction"
      desc="Top branch: speech features pass through a frozen random projection and a frozen random codebook to produce discrete targets. Bottom branch: the same features with spans masked go through a Conformer encoder, which predicts the targets for the masked frames."
    >
      <text x={16} y={24} fontSize={11} fill={DIM} fontFamily="var(--font-geist-mono)">
        speech features
      </text>
      {Array.from({ length: frames }).map((_, i) => (
        <rect key={i} x={16 + i * 22} y={34} width={18} height={40} rx={3} fill={C} opacity={0.18 + ((i * 37) % 10) / 20} />
      ))}
      <Flow d="M290 54 L 318 54" />
      <Box x={320} y={30} w={104} h={48} label="Projection" sub="random · frozen" stroke={V} />
      <Flow d="M424 54 L 446 54" />
      <Box x={448} y={30} w={100} h={48} label="Codebook" sub="nearest entry" stroke={V} />
      <text x={498} y={104} textAnchor="middle" fontSize={11} fill={V} fontFamily="var(--font-geist-mono)">
        targets
      </text>
      <Flow d="M498 112 L 498 236" color={V} dashed={false} />

      <text x={16} y={186} fontSize={11} fill={DIM} fontFamily="var(--font-geist-mono)">
        same features, masked
      </text>
      {Array.from({ length: frames }).map((_, i) =>
        masked.has(i) ? (
          <rect key={i} x={16 + i * 22} y={196} width={18} height={40} rx={3} fill="none" stroke={P} strokeDasharray="3 3" />
        ) : (
          <rect key={i} x={16 + i * 22} y={196} width={18} height={40} rx={3} fill={C} opacity={0.18 + ((i * 37) % 10) / 20} />
        ),
      )}
      <Flow d="M290 216 L 318 216" />
      <Box x={320} y={192} w={120} h={48} label="Conformer" sub="encoder" stroke={C} />
      <Flow d="M440 216 L 446 216 L 446 260 L 452 260" />
      <Box x={448} y={238} w={100} h={48} label="Predict" sub="masked frames" stroke={P} />
      <text x={16} y={300} fontSize={12} fill={TEXT}>
        Loss is computed only where frames were masked.
      </text>
      <text x={16} y={320} fontSize={11} fill={DIM}>
        Projection and codebook are never trained.
      </text>
    </Frame>
  );
}

function KvCache() {
  const n = 18;
  const win = 6;
  return (
    <Frame
      viewBox="0 0 560 270"
      title="Fixed-window KV cache"
      desc="A row of generated audio steps. A window covering the six most recent steps slides to the right as new steps are generated; older steps fall out of the cache, so cache memory stays constant."
    >
      <text x={16} y={26} fontSize={11} fill={DIM} fontFamily="var(--font-geist-mono)">
        generated steps →
      </text>
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={16 + i * 29} y={40} width={24} height={44} rx={4} fill={C} opacity={0.12 + (i / n) * 0.5} />
      ))}
      <g style={{ animation: "slide-window 7.2s steps(12, end) infinite" }}>
        <rect x={12} y={34} width={win * 29 + 3} height={56} rx={8} fill="rgba(167,139,250,0.12)" stroke={V} strokeWidth={1.6} />
        <text x={12 + (win * 29) / 2} y={110} textAnchor="middle" fontSize={11} fill={V} fontFamily="var(--font-geist-mono)">
          KV cache window
        </text>
      </g>
      <text x={16} y={150} fontSize={11} fill={DIM} fontFamily="var(--font-geist-mono)">
        cache memory
      </text>
      <line x1={16} y1={226} x2={544} y2={226} stroke={LINE} />
      <path d="M16 226 L 190 200 L 544 200" fill="none" stroke={C} strokeWidth={2} />
      <path d="M190 200 L 544 150" fill="none" stroke={P} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.7} />
      <text x={540} y={142} textAnchor="end" fontSize={11} fill={P}>
        without a window: grows with length
      </text>
      <text x={540} y={216} textAnchor="end" fontSize={11} fill={C}>
        fixed window: flat
      </text>
      <text x={16} y={256} fontSize={11} fill={DIM}>
        Schematic, not measured data.
      </text>
    </Frame>
  );
}

type Outcome = "found" | "missed";

function Evidence() {
  const [pos, setPos] = useState(62);
  const [transcript, setTranscript] = useState<Outcome>("found");
  const [media, setMedia] = useState<Outcome>("missed");
  const cells = 40;
  const at = Math.min(cells - 1, Math.round((pos / 100) * (cells - 1)));
  const distractors = new Set([7, 19, 31].filter((d) => d !== at));
  const id = useId();

  const diagnosis =
    transcript === "found" && media === "missed"
      ? "The evidence was usable as text but not as media: most likely a perception error."
      : transcript === "missed" && media === "missed"
        ? "Both runs missed it, so the evidence was available but not used: a retrieval, grounding or reasoning failure."
        : transcript === "found" && media === "found"
          ? "Both runs found it: no failure at this position."
          : "Found in media but missed in the transcript: worth checking the reference transcript itself.";

  const track = (y: number, label: string) => (
    <g>
      <text x={16} y={y - 8} fontSize={11} fill={DIM} fontFamily="var(--font-geist-mono)">
        {label}
      </text>
      {Array.from({ length: cells }).map((_, i) => (
        <rect
          key={i}
          x={16 + i * 13.2}
          y={y}
          width={10}
          height={34}
          rx={2}
          fill={i === at ? C : distractors.has(i) ? V : "rgba(237,240,247,0.1)"}
          opacity={i === at ? 1 : distractors.has(i) ? 0.75 : 1}
        />
      ))}
    </g>
  );

  return (
    <div>
      <Frame
        viewBox="0 0 560 200"
        title="Illustrative evidence-position test"
        desc={`A long input shown twice, as media and as a reference transcript. The evidence sits at ${pos}% of the input, with three similar-looking distractors elsewhere. Illustrative only.`}
      >
        {track(36, "media run")}
        {track(112, "transcript run")}
        <text x={16 + at * 13.2 + 5} y={172} textAnchor="middle" fontSize={11} fill={C}>
          evidence
        </text>
        <g fontSize={10.5} fill={DIM}>
          <rect x={360} y={180} width={10} height={10} rx={2} fill={V} />
          <text x={376} y={189}>distractor</text>
          <rect x={450} y={180} width={10} height={10} rx={2} fill={C} />
          <text x={466} y={189}>evidence</text>
        </g>
      </Frame>

      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor={`${id}-pos`} className="flex justify-between text-sm text-paper-dim">
            <span>Evidence position in the input</span>
            <span className="font-mono text-signal">{pos}%</span>
          </label>
          <input
            id={`${id}-pos`}
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(+e.target.value)}
            className="range mt-2 w-full"
          />
        </div>
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-2 text-sm text-paper-dim">Try an outcome (hypothetical)</legend>
          {[
            { name: "Transcript run", value: transcript, set: setTranscript },
            { name: "Media run", value: media, set: setMedia },
          ].map((r) => (
            <div key={r.name} role="group" aria-label={r.name} className="flex items-center justify-between gap-2 rounded-2xl border border-line p-2 pl-4">
              <span className="text-sm">{r.name}</span>
              <span className="flex gap-1">
                {(["found", "missed"] as const).map((o) => (
                  <button
                    key={o}
                    type="button"
                    aria-pressed={r.value === o}
                    onClick={() => r.set(o)}
                    className={`rounded-full px-3 py-1.5 text-xs transition-colors ${r.value === o ? "bg-paper text-ink" : "text-paper-dim hover:text-paper"}`}
                  >
                    {o}
                  </button>
                ))}
              </span>
            </div>
          ))}
        </fieldset>
        <p aria-live="polite" className="rounded-2xl border border-signal/30 bg-signal/[0.06] p-4 text-sm leading-relaxed text-paper">
          {diagnosis}
        </p>
      </div>
    </div>
  );
}

export function ProjectDiagram({ kind }: { kind: Kind }) {
  if (kind === "training") return <Training />;
  if (kind === "bestrq") return <Bestrq />;
  if (kind === "kvcache") return <KvCache />;
  return <Evidence />;
}
