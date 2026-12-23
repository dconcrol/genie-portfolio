"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useId, useState } from "react";
import type { Diagram as Kind } from "@/content/profile";

const INK = "#0a0a0a";
const MUTED = "#6b6b6b";
const ACCENT = "#2b3bff";
const SOFT = "#eceeff";
const CARD = "#ffffff";
const FAINT = "#d4d4d0";

const fade: Variants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };
const draw: Variants = { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.7, ease: "easeInOut" } } };
const appear: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } };

function Markers({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={INK} />
      </marker>
      <marker id={`${id}-a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={ACCENT} />
      </marker>
    </defs>
  );
}

function Line({ d, marker, accent, dashed, width }: { d: string; marker?: string; accent?: boolean; dashed?: boolean; width?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={accent ? ACCENT : INK}
      strokeWidth={width ?? (accent ? 1.8 : 1.3)}
      strokeDasharray={dashed ? "6 5" : undefined}
      markerEnd={marker ? `url(#${marker})` : undefined}
      variants={dashed ? appear : draw}
    />
  );
}

function Label({ x, y, children, accent, bold, anchor = "start" }: { x: number; y: number; children: string; accent?: boolean; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <motion.text x={x} y={y} textAnchor={anchor} fontSize="12" fontWeight={bold ? 600 : 400} fill={accent ? ACCENT : MUTED} variants={appear}>
      {children}
    </motion.text>
  );
}

function Box({ x, y, w, h, title, sub, accent = false, dashed = false }: { x: number; y: number; w: number; h: number; title: string; sub?: string; accent?: boolean; dashed?: boolean }) {
  return (
    <motion.g variants={fade}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={accent ? SOFT : CARD}
        stroke={accent ? ACCENT : INK}
        strokeWidth={accent ? 1.8 : 1.3}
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
    </motion.g>
  );
}

function Svg({ title, desc, viewBox, children }: { title: string; desc: string; viewBox: string; children: React.ReactNode }) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div tabIndex={0} aria-label={`${title} (scrolls sideways on small screens)`} className="-mx-1 overflow-x-auto px-1 sm:overflow-visible">
      <motion.svg
        viewBox={viewBox}
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
        className="h-auto w-full min-w-[540px] sm:min-w-0"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
      >
        <title id={`${id}-t`}>{title}</title>
        <desc id={`${id}-d`}>{desc}</desc>
        {children}
      </motion.svg>
    </div>
  );
}

function TrainingDiagram() {
  const m = useId();
  return (
    <Svg
      viewBox="0 0 640 330"
      title="Shared training interface with checkpoint restore"
      desc="Three dataset adapters feed one shared training interface built on Python, JAX and AXLearn. The interface drives a training run that saves checkpoints, and a restore path loops from the checkpoint back into training under compatibility rules."
    >
      <Markers id={m} />
      <Label x={91} y={28} anchor="middle">
        dataset contracts
      </Label>
      {["A", "B", "C"].map((l, i) => (
        <Box key={l} x={16} y={40 + i * 80} w={150} h={48} title={`Dataset adapter ${l}`} />
      ))}
      {[0, 1, 2].map((i) => (
        <Line key={i} d={`M166 ${64 + i * 80} C 200 ${64 + i * 80}, 200 150, 232 150`} marker={m} />
      ))}
      <Box x={234} y={104} w={180} h={92} title="Shared training interface" sub="Python · JAX · AXLearn" accent />
      <Line d="M414 136 L470 84" marker={m} />
      <Box x={472} y={56} w={150} h={48} title="Training run" />
      <Line d="M547 104 L547 204" marker={m} />
      <Label x={556} y={158}>
        save
      </Label>
      <Box x={472} y={206} w={150} h={48} title="Checkpoint" sub="sharded" />
      <Line d="M472 240 C 400 300, 330 280, 324 200" marker={`${m}-a`} accent dashed />
      <Label x={370} y={298} anchor="middle" accent bold>
        restore (compatibility rules)
      </Label>
    </Svg>
  );
}

function BestRqDiagram() {
  const m = useId();
  return (
    <Svg
      viewBox="0 0 680 330"
      title="BEST-RQ: fixed targets and masked prediction"
      desc="Speech features split into two branches. The top branch is frozen: a random projection and a random codebook assign a target ID to each frame. The bottom branch masks frames and a Conformer encoder, which is trained, predicts the target IDs at the masked frames. The loss compares the two at masked frames."
    >
      <Markers id={m} />
      <Box x={10} y={140} w={130} h={50} title="Speech features" />
      <Line d="M140 155 C 160 155, 150 64, 168 64" marker={`${m}-a`} accent />
      <Line d="M140 175 C 160 175, 150 264, 168 264" marker={m} />

      <Label x={170} y={24} accent bold>
        GENERATE TARGETS · FIXED, NOT TRAINED
      </Label>
      <Box x={170} y={40} w={150} h={48} title="Random projection" sub="frozen" accent dashed />
      <Line d="M320 64 L346 64" marker={`${m}-a`} accent />
      <Box x={348} y={40} w={150} h={48} title="Random codebook" sub="nearest entry · frozen" accent dashed />
      <Line d="M498 64 L524 64" marker={`${m}-a`} accent />
      <Box x={526} y={40} w={140} h={48} title="Target IDs" accent />

      <Box x={170} y={240} w={150} h={48} title="Mask frames" />
      <Line d="M320 264 L346 264" marker={m} />
      <Box x={348} y={240} w={150} h={48} title="Conformer encoder" sub="multilingual" />
      <Line d="M498 264 L524 264" marker={m} />
      <Box x={526} y={240} w={140} h={48} title="Predicted IDs" />
      <motion.text x={170} y={316} fontSize="12" fontWeight="600" fill={INK} variants={appear}>
        PREDICT FROM MASKED INPUT · TRAINED
      </motion.text>

      <Line d="M596 90 L596 236" dashed />
      <motion.g variants={fade}>
        <rect x={530} y={146} width={132} height={34} rx={17} fill={INK} />
        <text x={596} y={160} textAnchor="middle" fontSize="11" fontWeight="600" fill={CARD}>
          loss at
        </text>
        <text x={596} y={173} textAnchor="middle" fontSize="11" fontWeight="600" fill={CARD}>
          masked frames
        </text>
      </motion.g>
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
      <Label x={x0} y={30}>
        generated steps →
      </Label>
      <motion.g variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}>
        {Array.from({ length: cells }).map((_, i) => {
          const inside = i >= start;
          return (
            <motion.rect
              key={i}
              x={x0 + i * (cw + gap)}
              y={44}
              width={cw}
              height={34}
              rx={4}
              fill={inside ? SOFT : CARD}
              stroke={inside ? ACCENT : FAINT}
              strokeDasharray={inside ? undefined : "3 3"}
              variants={appear}
            />
          );
        })}
      </motion.g>
      <motion.rect
        x={wx}
        y={38}
        width={ww}
        height={46}
        rx={8}
        fill="none"
        stroke={ACCENT}
        strokeWidth={2.4}
        variants={{ hidden: { x: -(wx - x0 + 5), opacity: 0 }, show: { x: 0, opacity: 1, transition: { duration: 1.6, ease: [0.65, 0, 0.35, 1] } } }}
      />
      <Label x={wx + ww / 2} y={104} anchor="middle" accent bold>
        fixed window → bounded memory
      </Label>
      <Label x={x0 + (start * (cw + gap)) / 2} y={104} anchor="middle">
        older steps leave the cache
      </Label>

      <g transform="translate(60 130)">
        <Line d="M0 140 L540 140" width={1.3} />
        <Line d="M0 140 L0 0" width={1.3} />
        <Label x={540} y={160} anchor="end">
          audio length →
        </Label>
        <Label x={-10} y={-6}>
          memory
        </Label>
        <Line d="M0 130 L540 14" dashed width={1.5} />
        <Label x={420} y={62}>
          unbounded cache
        </Label>
        <Line d="M0 130 C 40 90, 70 86, 110 86 L540 86" accent width={2.6} />
        <Label x={430} y={78} accent bold>
          fixed window
        </Label>
      </g>
    </Svg>
  );
}

const SEGMENTS = 24;
const DISTRACTORS = [3, 8, 13, 17, 21];

/** Interactive, illustrative only: move the evidence through a long input. No scores are shown. */
function EvidenceSlider() {
  const [pos, setPos] = useState(9);
  const [playing, setPlaying] = useState(false);
  const id = useId();
  const pct = Math.round(((pos + 0.5) / SEGMENTS) * 100);
  const minutes = Math.round(((pos + 0.5) / SEGMENTS) * 60);
  const cw = 23;
  const x0 = 20;

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setPos((p) => {
        if (p >= SEGMENTS - 1) {
          setPlaying(false);
          return p;
        }
        return p + 1;
      });
    }, 180);
    return () => window.clearInterval(t);
  }, [playing]);

  return (
    <div>
      <Svg
        viewBox="0 0 600 150"
        title="Evidence position in a long input"
        desc={`A long media input split into ${SEGMENTS} segments, with distractor segments mixed in. The timestamped evidence currently sits at about ${pct}% of the input. Moving it through the input tests whether the model still finds and uses it.`}
      >
        <Label x={x0} y={22}>
          long input (illustrative 60-minute recording) →
        </Label>
        {Array.from({ length: SEGMENTS }).map((_, i) => {
          const isEv = i === pos;
          const isD = DISTRACTORS.includes(i) && !isEv;
          return (
            <motion.g key={i} variants={appear}>
              <rect
                x={x0 + i * cw}
                y={44}
                width={cw - 3}
                height={44}
                rx={3}
                fill={isEv ? ACCENT : isD ? INK : CARD}
                stroke={isEv ? ACCENT : isD ? INK : FAINT}
                style={{ transition: "fill .2s, stroke .2s" }}
              />
              {isD && (
                <text x={x0 + i * cw + (cw - 3) / 2} y={71} textAnchor="middle" fontSize="11" fontWeight="700" fill={CARD}>
                  D
                </text>
              )}
            </motion.g>
          );
        })}
        <g style={{ transition: "transform .2s" }} transform={`translate(${x0 + pos * cw + (cw - 3) / 2} 0)`}>
          <path d="M0 40 L-6 32 L6 32 Z" fill={ACCENT} />
          <text y={110} textAnchor="middle" fontSize="12" fontWeight="700" fill={ACCENT}>
            evidence @ {minutes} min
          </text>
        </g>
        <Label x={x0} y={140}>
          D = distractor segment
        </Label>
      </Svg>
      <div className="mt-4 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          Move the evidence: <span className="font-mono text-accent">{pct}%</span> into the input
        </label>
        <button
          type="button"
          onClick={() => {
            if (!playing && pos >= SEGMENTS - 1) setPos(0);
            setPlaying((p) => !p);
          }}
          className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-paper transition-colors hover:bg-accent"
        >
          {playing ? "Pause" : "Play sweep"}
        </button>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={SEGMENTS - 1}
        value={pos}
        onChange={(e) => {
          setPlaying(false);
          setPos(Number(e.target.value));
        }}
        aria-valuetext={`Evidence at ${pct}% of the input, about minute ${minutes}`}
        className="mt-2 w-full accent-accent"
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
