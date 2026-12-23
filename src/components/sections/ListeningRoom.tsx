"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { RoomTone } from "@/lib/roomTone";
import { lockScroll, scrollToId } from "@/lib/scroll";

type Spot = {
  id: string;
  label: string;
  x: number;
  y: number;
  eyebrow: string;
  title: string;
  body: string;
  facts: string[];
  target: string;
};

/** Hotspot positions are percentages of the 16:9 room image. */
const SPOTS: Spot[] = [
  {
    id: "mic",
    label: "About",
    x: 47,
    y: 52,
    eyebrow: "The microphone",
    title: "Machines that listen and speak",
    body: "A Principal AI/ML Engineer and Ph.D. computer scientist who has spent seventeen years turning raw signal into meaning — and building the systems that make it reliable.",
    facts: ["Ph.D. Computer Science, USC", "17+ years in applied ML", "Palo Alto, California"],
    target: "about",
  },
  {
    id: "screens",
    label: "Work",
    x: 28,
    y: 56,
    eyebrow: "The spectrograms",
    title: "Selected case files",
    body: "From the streaming synthesis behind Siri Expressive Voices to Gemini 1.5 long-context benchmarks and BEST-RQ pretraining for the Universal Speech Model.",
    facts: ["16× real-time speech generation", "Gemini evaluation & quality gates", "On-device ASR"],
    target: "work",
  },
  {
    id: "window",
    label: "Experience",
    x: 62,
    y: 30,
    eyebrow: "The view",
    title: "Taipei → Los Angeles → Silicon Valley",
    body: "Research at Academia Sinica, a Ph.D. at USC, nine years at Google, Google DeepMind, and now Apple.",
    facts: ["Apple · 2024 – Present", "Google DeepMind · 2023 – 2024", "Google · 2014 – 2023"],
    target: "experience",
  },
  {
    id: "rack",
    label: "Systems",
    x: 81,
    y: 44,
    eyebrow: "The rack",
    title: "The signal chain",
    body: "Data pipelines, distributed training on TPUs and GPUs, evaluation, serving and agents — the full path from raw data to a shipped model.",
    facts: ["JAX · AXLearn · XLA", "Beam · Dataflow · BigQuery", "vLLM · Triton · MLflow"],
    target: "expertise",
  },
  {
    id: "shelf",
    label: "Education",
    x: 92,
    y: 24,
    eyebrow: "The bookshelf",
    title: "Three degrees in computer science",
    body: "A Ph.D. from the University of Southern California, an M.S. from National Tsing Hua University and a B.S. from National Cheng Kung University.",
    facts: ["Ph.D. · USC", "M.S. · NTHU", "B.S. · NCKU"],
    target: "education",
  },
  {
    id: "foam",
    label: "Milestones",
    x: 12,
    y: 30,
    eyebrow: "The quiet wall",
    title: "What’s on the record",
    body: "A published 16× real-time synthesis benchmark, long-context benchmarks for Gemini 1.5, and self-supervised pretraining for the Universal Speech Model.",
    facts: ["16× real time", "Gemini 1.5", "Universal Speech Model"],
    target: "milestones",
  },
  {
    id: "headphones",
    label: "Contact",
    x: 57,
    y: 72,
    eyebrow: "The headphones",
    title: "Let’s talk",
    body: `${person.availability}. Email is the fastest way to reach Chris — or download the résumé.`,
    facts: [person.email, person.phone],
    target: "contact",
  },
];

function Hint({ hidden }: { hidden: boolean }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 5200);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.p
          className="eyebrow pointer-events-none absolute left-1/2 top-24 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/60 px-4 py-2 !text-paper backdrop-blur"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 1.6 } }}
          exit={{ opacity: 0 }}
        >
          <span className="pointer-coarse:hidden">Explore the room · pick an object</span>
          <span className="hidden pointer-coarse:inline">Drag to look around · tap an object</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ListeningRoom({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState<Spot | null>(null);
  const [sound, setSound] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const tone = useRef<RoomTone | null>(null);
  const pan = useRef({ x: 0, y: 0, tx: 0, ty: 0, dragging: false, sx: 0, ox: 0 });

  const close = useCallback(() => {
    setSelected(null);
    tone.current?.stop();
    setSound(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    onClose();
  }, [onClose]);

  const goTo = (target: string) => {
    close();
    setTimeout(() => scrollToId(target, { immediate: true }), 50);
  };

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    return () => {
      lockScroll(false);
      prev?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selected) setSelected(null);
        else close();
      }
      if (e.key === "Tab" && root.current) {
        const f = root.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, selected, close]);

  // Pointer parallax on desktop, drag-to-pan on touch.
  useEffect(() => {
    if (!open) return;
    const p = pan.current;
    let raf = 0;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const maxPan = () => {
      const el = stage.current;
      if (!el) return 0;
      return Math.max(0, (el.offsetWidth - window.innerWidth) / 2);
    };
    const onMove = (e: PointerEvent) => {
      if (fine) {
        p.tx = (e.clientX / window.innerWidth - 0.5) * -(36 + maxPan() * 2);
        p.ty = (e.clientY / window.innerHeight - 0.5) * -24;
      } else if (p.dragging) {
        p.tx = Math.max(-maxPan(), Math.min(maxPan(), p.ox + (e.clientX - p.sx)));
      }
    };
    const onDown = (e: PointerEvent) => {
      if (fine) return;
      p.dragging = true;
      p.sx = e.clientX;
      p.ox = p.tx;
    };
    const onUp = () => (p.dragging = false);
    const tick = () => {
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;
      if (stage.current) stage.current.style.transform = `translate(-50%, -50%) translate3d(${p.x}px, ${p.y}px, 0) scale(1.04)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [open]);

  useEffect(() => () => tone.current?.dispose(), []);

  const toggleSound = () => {
    if (!tone.current) tone.current = new RoomTone();
    if (sound) tone.current.stop();
    else tone.current.start();
    setSound((s) => !s);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else root.current?.requestFullscreen?.().catch(() => {});
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={root}
          role="dialog"
          aria-modal="true"
          aria-label="The Listening Room — an interactive tour"
          className="fixed inset-0 z-[60] overflow-hidden bg-ink"
          initial={{ clipPath: "circle(0% at 50% 60%)" }}
          animate={{ clipPath: "circle(150% at 50% 60%)" }}
          exit={{ clipPath: "circle(0% at 50% 60%)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            ref={stage}
            className="absolute left-1/2 top-1/2"
            style={{ width: "max(100vw, 177.78svh)", height: "max(100svh, 56.25vw)", transform: "translate(-50%, -50%) scale(1.04)" }}
          >
            <motion.img
              src={asset("/images/listening-room.jpg")}
              alt="A night-time speech and audio research lab: acoustic foam, monitors showing spectrograms, a studio microphone, headphones, a server rack and a bookshelf, with city lights beyond the window."
              className="h-full w-full select-none object-cover"
              draggable={false}
              initial={{ scale: 1.25, filter: "brightness(0.2)" }}
              animate={{ scale: 1, filter: "brightness(1)" }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,11,0.75)_100%)]" />

            {SPOTS.map((s, i) => (
              <motion.button
                key={s.id}
                className={`group absolute -translate-y-1/2 ${s.x > 85 ? "-translate-x-[calc(100%-14px)]" : "-translate-x-[14px]"}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.08, duration: 0.6 }}
                onClick={() => setSelected(s)}
                onMouseEnter={() => tone.current?.blip()}
                aria-label={`${s.label}: ${s.title}`}
              >
                <span className={`relative flex items-center gap-2 rounded-full border border-paper/20 bg-ink/55 py-1.5 backdrop-blur-md transition-colors duration-300 group-hover:border-amber group-hover:bg-ink/80 ${s.x > 85 ? "flex-row-reverse pl-3.5 pr-2" : "pl-2 pr-3.5"}`}>
                  <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                    <span className="absolute inset-0 rounded-full bg-amber" style={{ animation: "ping-soft 2.4s ease-out infinite", animationDelay: `${i * 0.3}s` }} />
                    <span className="relative h-2 w-2 rounded-full bg-amber" />
                  </span>
                  <span className="text-sm text-paper">{s.label}</span>
                </span>
              </motion.button>
            ))}
          </div>

          {/* Top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-b from-ink/80 to-transparent px-5 py-4 md:px-8 md:py-6">
            <p className="eyebrow whitespace-nowrap !text-paper">
              <span className="hidden sm:inline">{person.name} </span>
              <span className="sm:text-muted"><span className="hidden sm:inline">· </span>Listening Room</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleSound}
                aria-pressed={sound}
                aria-label={sound ? "Mute room tone" : "Play room tone"}
                className="flex h-11 min-w-11 items-center justify-center gap-2.5 rounded-full border border-paper/20 bg-ink/50 px-3.5 backdrop-blur transition-colors hover:border-amber"
              >
                <span className="eyebrow hidden !text-paper md:inline">{sound ? "Sound on" : "Sound off"}</span>
                <span className="flex h-4 items-end gap-[3px]" aria-hidden>
                  {[0, 1, 2, 3].map((b) => (
                    <span
                      key={b}
                      className="w-[2px] origin-bottom rounded-full bg-paper transition-all"
                      style={{
                        height: sound ? `${[60, 100, 45, 80][b]}%` : `${[30, 45, 25, 35][b]}%`,
                        opacity: sound ? 1 : 0.55,
                        animation: sound ? `eq 0.${7 + b}s ease-in-out ${b * 0.1}s infinite alternate` : "none",
                      }}
                    />
                  ))}
                </span>
              </button>
              <button
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-paper/20 bg-ink/50 backdrop-blur transition-colors hover:border-amber sm:flex"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" aria-hidden>
                  <path d="M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1V9" />
                </svg>
              </button>
              <button
                onClick={close}
                className="eyebrow hidden h-11 items-center rounded-full border border-paper/20 bg-ink/50 px-4 !text-paper backdrop-blur transition-colors hover:border-amber md:flex"
              >
                Classic portfolio
              </button>
              <button
                ref={closeBtn}
                onClick={close}
                aria-label="Leave the Listening Room"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 bg-ink/50 backdrop-blur transition-colors hover:border-amber"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" aria-hidden>
                  <path d="M1 1l10 10M11 1L1 11" />
                </svg>
              </button>
            </div>
          </div>

          <Hint hidden={!!selected} />

          {/* Dock */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/90 to-transparent px-4 pb-5 pt-16 md:pb-8">
            <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
              {SPOTS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => setSelected(s)}
                    className={`rounded-full border px-4 py-2 text-sm backdrop-blur-md transition-colors ${
                      selected?.id === s.id ? "border-amber bg-amber text-ink" : "border-paper/15 bg-ink/55 text-paper hover:border-amber"
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Detail panel */}
          <AnimatePresence>
            {selected && (
              <motion.aside
                key={selected.id}
                className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-paper/10 bg-ink/85 p-6 backdrop-blur-xl md:inset-x-auto md:bottom-auto md:right-6 md:top-24 md:w-[400px] md:p-8"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                aria-live="polite"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow !text-amber">{selected.eyebrow}</p>
                  <button onClick={() => setSelected(null)} aria-label="Close details" className="-mr-2 -mt-2 p-2 text-paper-dim hover:text-paper">
                    <svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" aria-hidden><path d="M1 1l10 10M11 1L1 11" /></svg>
                  </button>
                </div>
                <h2 className="display mt-4 text-4xl">{selected.title}</h2>
                <p className="mt-4 leading-relaxed text-paper-dim">{selected.body}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {selected.facts.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-mono text-xs text-paper">
                      <span className="h-1 w-1 rounded-full bg-amber" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => goTo(selected.target)}
                  className="mt-8 inline-flex w-full items-center justify-between rounded-full bg-paper px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:bg-amber"
                >
                  Open {selected.label}
                  <span>→</span>
                </button>
              </motion.aside>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
