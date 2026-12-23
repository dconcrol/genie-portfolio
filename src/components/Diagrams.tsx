"use client";

import { useId, useState } from "react";
import type { Diagram as Kind } from "@/content/profile";

const INK = "#0f1b2d";
const MUTED = "#5b6678";
const TEAL = "#0f766e";
const SOFT = "#e5f1ee";
const CARD = "#fffdf9";

function Arrow({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={INK} />
      </marker>
      <marker id={`${id}-t`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={TEAL} />
      </marker>
    </defs>
  );
}

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent = false,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
  dashed?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={accent ? SOFT : CARD}
        stroke={accent ? TEAL : INK}
        strokeWidth={accent ? 1.6 : 1.1}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize="14" fontWeight="600" fill={INK}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontSize="12" fill={MUTED}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Svg({ title, desc, viewBox, children }: { title: string; desc: string; viewBox: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <div tabIndex={0} aria-label={`${title} (scrolls sideways on small screens)`} className="-mx-1 overflow-x-auto px-1 sm:overflow-visible">
      <svg
        viewBox={viewBox}
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
        className="h-auto w-full min-w-[540px] sm:min-w-0"
        fontFamily="system-ui, sans-serif"
      >
        <title id={`${id}-t`}>{title}</title>
        <desc id={`${id}-d`}>{desc}</desc>
        {children}
      </svg>
    </div>
  );
}

function TrainingDiagram() {
  const a = useId();
  return (
    <Svg
      viewBox="0 0 640 330"
      title="Shared training interface with checkpoint restore"
      desc="Three dataset adapters feed one shared training interface built on Python, JAX and AXLearn. The interface drives a training run that saves checkpoints, and a restore path loops from the checkpoint back into training under compatibility rules."
    >
      <Arrow id={a} />
      {["A", "B", "C"].map((l, i) => (
        <g key={l}>
          <Box x={16} y={40 + i * 80} w={150} h={48} title={`Dataset adapter ${l}`} />
          <path d={`M166 ${64 + i * 80} C 200 ${64 + i * 80}, 200 150, 232 150`} fill="none" stroke={INK} strokeWidth={1.1} markerEnd={`url(#${a})`} />
        </g>
      ))}
      <text x={91} y={28} textAnchor="middle" fontSize="12" fill={MUTED}>
        dataset contracts
      </text>
      <Box x={234} y={104} w={180} h={92} title="Shared training interface" sub="Python · JAX · AXLearn" accent />
      <path d="M414 136 L470 84" fill="none" stroke={INK} strokeWidth={1.1} markerEnd={`url(#${a})`} />
      <Box x={472} y={56} w={150} h={48} title="Training run" />
      <path d="M547 104 L547 204" fill="none" stroke={INK} strokeWidth={1.1} markerEnd={`url(#${a})`} />
      <text x={556} y={158} fontSize="12" fill={MUTED}>
        save
      </text>
      <Box x={472} y={206} w={150} h={48} title="Checkpoint" sub="sharded" />
      <path
        d="M472 240 C 400 300, 330 280, 324 200"
        fill="none"
        stroke={TEAL}
        strokeWidth={1.8}
        strokeDasharray="6 5"
        markerEnd={`url(#${a}-t)`}
      />
      <text x={370} y={298} textAnchor="middle" fontSize="12" fontWeight="600" fill={TEAL}>
        restore (compatibility rules)
      </text>
    </Svg>
  );
}

function BestRqDiagram() {
  const a = useId();
  return (
    <Svg
      viewBox="0 0 680 330"
      title="BEST-RQ: fixed targets and masked prediction"
      desc="Speech features split into two branches. The top branch is frozen: a random projection and a random codebook assign a target ID to each frame. The bottom branch masks frames and a Conformer encoder, which is trained, predicts the target IDs at the masked frames. The loss compares the two at masked frames."
    >
      <Arrow id={a} />
      <Box x={10} y={140} w={130} h={50} title="Speech features" />
      <path d="M140 155 C 160 155, 150 64, 168 64" fill="none" stroke={TEAL} strokeWidth={1.4} markerEnd={`url(#${a}-t)`} />
      <path d="M140 175 C 160 175, 150 264, 168 264" fill="none" stroke={INK} strokeWidth={1.1} markerEnd={`url(#${a})`} />

      <text x={170} y={24} fontSize="12" fontWeight="600" fill={TEAL}>
        GENERATE TARGETS · FIXED, NOT TRAINED
      </text>
      <Box x={170} y={40} w={150} h={48} title="Random projection" sub="frozen" accent dashed />
      <path d="M320 64 L346 64" stroke={TEAL} strokeWidth={1.4} markerEnd={`url(#${a}-t)`} />
      <Box x={348} y={40} w={150} h={48} title="Random codebook" sub="nearest entry · frozen" accent dashed />
      <path d="M498 64 L524 64" stroke={TEAL} strokeWidth={1.4} markerEnd={`url(#${a}-t)`} />
      <Box x={526} y={40} w={140} h={48} title="Target IDs" accent />

      <text x={170} y={316} fontSize="12" fontWeight="600" fill={INK}>
        PREDICT FROM MASKED INPUT · TRAINED
      </text>
      <Box x={170} y={240} w={150} h={48} title="Mask frames" />
      <path d="M320 264 L346 264" stroke={INK} strokeWidth={1.1} markerEnd={`url(#${a})`} />
      <Box x={348} y={240} w={150} h={48} title="Conformer encoder" sub="multilingual" />
      <path d="M498 264 L524 264" stroke={INK} strokeWidth={1.1} markerEnd={`url(#${a})`} />
      <Box x={526} y={240} w={140} h={48} title="Predicted IDs" />

      <path d="M596 90 L596 236" stroke={INK} strokeWidth={1.1} strokeDasharray="3 4" />
      <rect x={530} y={146} width={132} height={34} rx={17} fill={CARD} stroke={INK} />
      <text x={596} y={160} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>
        loss at
      </text>
      <text x={596} y={173} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>
        masked frames
      </text>
    </Svg>
  );
}

function KvCacheDiagram() {
  const cells = 22;
  const win = 7;
  const cw = 24;
  const gap = 3;
  const x0 = 20;
  const start = cells - win;
  const wx = x0 + start * (cw + gap) - 5;
  const ww = win * (cw + gap) + 7;
  return (
    <Svg
      viewBox="0 0 640 300"
      title="Fixed-window KV cache"
      desc="A row of generated audio steps. Only the most recent seven sit inside a fixed attention window; older steps have left the cache. Below, a conceptual chart: memory for an unbounded cache grows with audio length, while a fixed window keeps memory flat."
    >
      <text x={x0} y={30} fontSize="12" fill={MUTED}>
        generated steps →
      </text>
      {Array.from({ length: cells }).map((_, i) => {
        const inside = i >= start;
        return (
          <rect
            key={i}
            x={x0 + i * (cw + gap)}
            y={44}
            width={cw}
            height={34}
            rx={4}
            fill={inside ? SOFT : CARD}
            stroke={inside ? TEAL : "#c9c1b3"}
            strokeDasharray={inside ? undefined : "3 3"}
          />
        );
      })}
      <rect x={wx} y={38} width={ww} height={46} rx={8} fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={wx + ww / 2} y={104} textAnchor="middle" fontSize="12" fontWeight="600" fill={TEAL}>
        fixed window → bounded memory
      </text>
      <text x={x0 + (start * (cw + gap)) / 2} y={104} textAnchor="middle" fontSize="12" fill={MUTED}>
        older steps leave the cache
      </text>

      <g transform="translate(60 130)">
        <line x1={0} y1={140} x2={540} y2={140} stroke={INK} />
        <line x1={0} y1={140} x2={0} y2={0} stroke={INK} />
        <text x={540} y={160} textAnchor="end" fontSize="12" fill={MUTED}>
          audio length →
        </text>
        <text x={-10} y={-6} fontSize="12" fill={MUTED}>
          memory
        </text>
        <path d="M0 130 L540 14" stroke={MUTED} strokeWidth={1.5} strokeDasharray="6 5" fill="none" />
        <text x={396} y={36} fontSize="12" fill={MUTED}>
          unbounded cache
        </text>
        <path d="M0 130 C 40 90, 70 86, 110 86 L540 86" stroke={TEAL} strokeWidth={2.2} fill="none" />
        <text x={430} y={78} fontSize="12" fontWeight="600" fill={TEAL}>
          fixed window
        </text>
      </g>
    </Svg>
  );
}

const SEGMENTS = 24;
const DISTRACTORS = [3, 8, 13, 17, 21];

/** Interactive, illustrative only: move the evidence through a long input. No scores are shown. */
function EvidenceSlider() {
  const [pos, setPos] = useState(9);
  const id = useId();
  const pct = Math.round(((pos + 0.5) / SEGMENTS) * 100);
  const minutes = Math.round(((pos + 0.5) / SEGMENTS) * 60);
  const cw = 23;
  const x0 = 20;
  return (
    <div>
      <Svg
        viewBox="0 0 600 150"
        title="Evidence position in a long input"
        desc={`A long media input split into ${SEGMENTS} segments, with distractor segments mixed in. The timestamped evidence currently sits at about ${pct}% of the input. Moving it through the input tests whether the model still finds and uses it.`}
      >
        <text x={x0} y={22} fontSize="12" fill={MUTED}>
          long input (illustrative 60-minute recording) →
        </text>
        {Array.from({ length: SEGMENTS }).map((_, i) => {
          const isEv = i === pos;
          const isD = DISTRACTORS.includes(i) && !isEv;
          return (
            <g key={i}>
              <rect
                x={x0 + i * cw}
                y={44}
                width={cw - 3}
                height={44}
                rx={4}
                fill={isEv ? TEAL : isD ? "#efe7da" : CARD}
                stroke={isEv ? TEAL : isD ? "#b8ab95" : "#d6cebf"}
              />
              {isD && (
                <text x={x0 + i * cw + (cw - 3) / 2} y={71} textAnchor="middle" fontSize="12" fontWeight="600" fill="#7a6a52">
                  D
                </text>
              )}
            </g>
          );
        })}
        <g style={{ transition: "transform .25s" }} transform={`translate(${x0 + pos * cw + (cw - 3) / 2} 0)`}>
          <path d="M0 40 L-6 32 L6 32 Z" fill={TEAL} />
          <text y={110} textAnchor="middle" fontSize="12" fontWeight="600" fill={TEAL}>
            evidence @ {minutes} min
          </text>
        </g>
        <text x={x0} y={140} fontSize="12" fill={MUTED}>
          D = distractor segment
        </text>
      </Svg>
      <label htmlFor={id} className="mt-3 block text-sm font-medium text-ink">
        Move the evidence: <span className="font-mono text-teal">{pct}%</span> into the input
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={SEGMENTS - 1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`Evidence at ${pct}% of the input, about minute ${minutes}`}
        className="mt-2 w-full accent-teal"
      />
      <p className="mt-2 text-sm text-muted">
        Each position is a separate run. Running the same question on the media and on its transcript shows whether a failure
        came from perception or from reasoning.
      </p>
    </div>
  );
}

export function Diagram({ kind }: { kind: Kind }) {
  switch (kind) {
    case "training":
      return <TrainingDiagram />;
    case "evidence":
      return <EvidenceSlider />;
    case "bestrq":
      return <BestRqDiagram />;
    case "kvcache":
      return <KvCacheDiagram />;
  }
}
