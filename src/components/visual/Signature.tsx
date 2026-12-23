import type { Signature as SignatureKind } from "@/content/profile";

const W = 400;
const H = 260;
const AMBER = "#67e8f9";
const PAPER = "rgba(226,232,255,";

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s % 100000) / 100000;
  };
}

/** Codebook stack: residual vector-quantisation levels over time. */
function Codebook() {
  const r = rng(11);
  const cols = 22;
  const rows = 6;
  const cw = 15;
  const ch = 22;
  const ox = (W - cols * cw) / 2;
  const oy = (H - rows * ch) / 2;
  return (
    <g>
      {Array.from({ length: rows }).map((_, j) =>
        Array.from({ length: cols }).map((_, i) => {
          const lit = r() > 0.62 - j * 0.04;
          return (
            <rect
              key={`${i}-${j}`}
              x={ox + i * cw + 1}
              y={oy + j * ch + 1}
              width={cw - 3}
              height={ch - 4}
              rx={1.5}
              fill={lit ? AMBER : `${PAPER}0.07)`}
              opacity={lit ? 0.95 - j * 0.12 : 1}
            />
          );
        }),
      )}
      <text x={ox} y={oy - 12} fill={`${PAPER}0.45)`} fontSize="9" fontFamily="monospace" letterSpacing="1.5">
        RVQ · LEVEL 1 → 6
      </text>
    </g>
  );
}

/** Device mesh: TPU chips with sharded parameters. */
function Mesh() {
  const cols = 8;
  const rows = 4;
  const s = 30;
  const gap = 12;
  const ox = (W - (cols * s + (cols - 1) * gap)) / 2;
  const oy = (H - (rows * s + (rows - 1) * gap)) / 2;
  const cells = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = ox + i * (s + gap);
      const y = oy + j * (s + gap);
      const hot = (i + j * 3) % 5 === 0;
      cells.push(
        <g key={`${i}-${j}`}>
          {i < cols - 1 && <line x1={x + s} y1={y + s / 2} x2={x + s + gap} y2={y + s / 2} stroke={`${PAPER}0.2)`} />}
          {j < rows - 1 && <line x1={x + s / 2} y1={y + s} x2={x + s / 2} y2={y + s + gap} stroke={`${PAPER}0.2)`} />}
          <rect x={x} y={y} width={s} height={s} rx={3} fill="none" stroke={hot ? AMBER : `${PAPER}0.35)`} />
          <rect x={x + 8} y={y + 8} width={s - 16} height={s - 16} fill={hot ? AMBER : `${PAPER}0.12)`} />
        </g>,
      );
    }
  return <g>{cells}</g>;
}

/** Agent graph: typed state moving through tools, with a human approval node. */
function Graph() {
  const nodes = [
    { x: 60, y: 130, l: "RUN" },
    { x: 150, y: 70, l: "LOGS" },
    { x: 150, y: 190, l: "MLFLOW" },
    { x: 245, y: 130, l: "PLAN" },
    { x: 340, y: 130, l: "HUMAN" },
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
  ];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={`${PAPER}0.25)`} />
      ))}
      <path d="M 245 112 C 225 40, 165 40, 160 58" fill="none" stroke={AMBER} strokeDasharray="3 4" opacity={0.8} />
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={i === 4 ? 16 : 12} fill={i === 4 ? AMBER : "#111113"} stroke={i === 4 ? AMBER : `${PAPER}0.5)`} />
          <text x={n.x} y={n.y + 32} textAnchor="middle" fill={`${PAPER}0.5)`} fontSize="8.5" fontFamily="monospace" letterSpacing="1.2">
            {n.l}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Long context: growing context windows with a single evidence position. */
function Context() {
  const rows = [0.25, 0.42, 0.6, 0.8, 1];
  const r = rng(5);
  return (
    <g>
      {rows.map((len, j) => {
        const y = 52 + j * 36;
        const total = Math.round(len * 48);
        const needle = Math.floor(r() * total);
        return (
          <g key={j}>
            {Array.from({ length: total }).map((_, i) => (
              <rect
                key={i}
                x={30 + i * 7.2}
                y={y}
                width={5}
                height={14}
                fill={i === needle ? AMBER : `${PAPER}${(0.06 + ((i * 7) % 5) * 0.025).toFixed(3)})`}
              />
            ))}
          </g>
        );
      })}
      <text x={30} y={34} fill={`${PAPER}0.45)`} fontSize="9" fontFamily="monospace" letterSpacing="1.5">
        CONTEXT ↗ · EVIDENCE POSITION ●
      </text>
    </g>
  );
}

/** Quality gates: candidates flowing through successive checks. */
function Gate() {
  const gates = [110, 190, 270];
  const r = rng(9);
  const dots = Array.from({ length: 26 }).map(() => ({ x: 30 + r() * 340, y: 60 + r() * 140 }));
  return (
    <g>
      {gates.map((x, i) => (
        <g key={i}>
          <line x1={x} y1={50} x2={x} y2={210} stroke={`${PAPER}0.3)`} strokeDasharray="2 5" />
          <text x={x} y={232} textAnchor="middle" fill={`${PAPER}0.45)`} fontSize="8.5" fontFamily="monospace" letterSpacing="1.2">
            {["HUMAN", "JUDGE", "BIAS"][i]}
          </text>
        </g>
      ))}
      {dots.map((d, i) => {
        const passed = gates.filter((g) => d.x > g).length;
        const fail = passed < 3 && (i % 4 === 0);
        return <circle key={i} cx={d.x} cy={d.y} r={3.2} fill={d.x > 270 ? AMBER : fail ? "transparent" : `${PAPER}0.45)`} stroke={fail ? `${PAPER}0.35)` : "none"} />;
      })}
    </g>
  );
}

/** Random-projection quantiser: features snapping to fixed codebook entries. */
function Quantizer() {
  const r = rng(3);
  const centers = Array.from({ length: 7 }).map((_, i) => ({ x: 70 + i * 44, y: 130 + Math.sin(i * 1.7) * 50 }));
  return (
    <g>
      {centers.map((c, i) =>
        Array.from({ length: 9 }).map((_, k) => {
          const x = c.x + (r() - 0.5) * 60;
          const y = c.y + (r() - 0.5) * 70;
          return <line key={`${i}-${k}`} x1={x} y1={y} x2={c.x} y2={c.y} stroke={`${PAPER}0.14)`} />;
        }),
      )}
      {centers.map((c, i) => (
        <rect key={i} x={c.x - 5} y={c.y - 5} width={10} height={10} fill={i % 3 === 1 ? AMBER : `${PAPER}0.7)`} transform={`rotate(45 ${c.x} ${c.y})`} />
      ))}
      <text x={30} y={34} fill={`${PAPER}0.45)`} fontSize="9" fontFamily="monospace" letterSpacing="1.5">
        MASKED FRAMES → FIXED CODEBOOK
      </text>
    </g>
  );
}

/** Beam search: hypotheses expanding then pruned. */
function Beam() {
  const levels = 6;
  const lines: React.ReactElement[] = [];
  let frontier = [{ x: 30, y: 130, best: true }];
  const r = rng(21);
  for (let l = 1; l <= levels; l++) {
    const next: { x: number; y: number; best: boolean }[] = [];
    frontier.forEach((p, pi) => {
      for (let k = 0; k < 2; k++) {
        const y = p.y + (k === 0 ? -1 : 1) * (60 / l) * (0.6 + r() * 0.6);
        const n = { x: 30 + l * 58, y, best: p.best && k === (l % 2) };
        lines.push(
          <line key={`${l}-${pi}-${k}`} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke={n.best ? AMBER : `${PAPER}0.22)`} strokeWidth={n.best ? 1.6 : 1} />,
        );
        next.push(n);
      }
    });
    frontier = next.sort((a, b) => Number(b.best) - Number(a.best)).slice(0, 4);
  }
  return <g>{lines}</g>;
}

/** Monotonic attention: a staircase alignment between source and target. */
function Monotonic() {
  const n = 14;
  const s = 13;
  const ox = (W - n * s) / 2;
  const oy = (H - n * s) / 2;
  const path: [number, number][] = [];
  let i = 0;
  for (let j = 0; j < n; j++) {
    if (j > 0 && i < n - 1 && (j % 3 !== 0)) i++;
    path.push([i, j]);
  }
  return (
    <g>
      {Array.from({ length: n }).map((_, a) =>
        Array.from({ length: n }).map((_, b) => (
          <rect key={`${a}-${b}`} x={ox + a * s} y={oy + b * s} width={s - 2} height={s - 2} fill={`${PAPER}0.05)`} />
        )),
      )}
      {path.map(([a, b], k) => (
        <rect key={k} x={ox + a * s} y={oy + b * s} width={s - 2} height={s - 2} fill={AMBER} opacity={0.35 + (k / n) * 0.65} />
      ))}
      <text x={ox} y={oy - 12} fill={`${PAPER}0.45)`} fontSize="9" fontFamily="monospace" letterSpacing="1.5">
        SOURCE → / ↓ TARGET
      </text>
    </g>
  );
}

/** Motion: joint trajectories traced over time. */
function Motion() {
  const curves = Array.from({ length: 7 }).map((_, k) => {
    let d = "";
    for (let x = 0; x <= 340; x += 6) {
      const y = 130 + Math.sin(x * 0.03 + k * 0.9) * (18 + k * 6) * Math.sin(x * 0.009 + k * 0.3) + (k - 3) * 10;
      d += `${x === 0 ? "M" : "L"} ${30 + x} ${y.toFixed(1)} `;
    }
    return d;
  });
  return (
    <g>
      {curves.map((d, k) => (
        <path key={k} d={d} fill="none" stroke={k === 3 ? AMBER : `${PAPER}${(0.12 + k * 0.03).toFixed(2)})`} strokeWidth={k === 3 ? 1.6 : 1} />
      ))}
    </g>
  );
}

const MAP: Record<SignatureKind, () => React.ReactElement> = {
  codebook: Codebook,
  mesh: Mesh,
  graph: Graph,
  context: Context,
  gate: Gate,
  quantizer: Quantizer,
  beam: Beam,
  monotonic: Monotonic,
  motion: Motion,
};

export function Signature({ kind, className }: { kind: SignatureKind; className?: string }) {
  const Comp = MAP[kind];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="sig-bg" cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#141a2b" />
          <stop offset="100%" stopColor="#07080d" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sig-bg)" />
      <g opacity={0.5}>
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={i} x1={0} y1={i * 26} x2={W} y2={i * 26} stroke={`${PAPER}0.035)`} />
        ))}
      </g>
      <Comp />
    </svg>
  );
}
