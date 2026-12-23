"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { pulse } from "@/lib/signal";
import { MicButton } from "@/components/ui/MicButton";

export type ExploreSpot = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  facts: string[];
  target: string;
};

export const SPOTS: ExploreSpot[] = [
  {
    id: "about",
    label: "About",
    eyebrow: "Who",
    title: "Machines that listen and speak",
    body: "A Principal AI/ML Engineer and Ph.D. computer scientist who has spent seventeen years turning raw signal into meaning — and building the systems that make it reliable.",
    facts: ["Ph.D. Computer Science, USC", "17+ years in applied ML", "Palo Alto, California"],
    target: "about",
  },
  {
    id: "experience",
    label: "Experience",
    eyebrow: "Where",
    title: "Taipei → Los Angeles → Silicon Valley",
    body: "Research at Academia Sinica, a Ph.D. at USC, nine years at Google, Google DeepMind, and now Apple.",
    facts: ["Apple · 2024 – Present", "Google DeepMind · 2023 – 2024", "Google · 2014 – 2023"],
    target: "experience",
  },
  {
    id: "work",
    label: "Work",
    eyebrow: "What",
    title: "Selected case files",
    body: "From the streaming synthesis behind Siri Expressive Voices to Gemini 1.5 long-context benchmarks and BEST-RQ pretraining for the Universal Speech Model.",
    facts: ["16× real-time speech generation", "Gemini evaluation & quality gates", "On-device ASR"],
    target: "work",
  },
  {
    id: "expertise",
    label: "Expertise",
    eyebrow: "How",
    title: "The full signal chain",
    body: "Data pipelines, distributed training on TPUs and GPUs, evaluation, serving and agents — the full path from raw data to a shipped model.",
    facts: ["JAX · AXLearn · XLA", "Beam · Dataflow · BigQuery", "vLLM · Triton · MLflow"],
    target: "expertise",
  },
  {
    id: "education",
    label: "Education",
    eyebrow: "Training",
    title: "Three degrees in computer science",
    body: "A Ph.D. from the University of Southern California, an M.S. from National Tsing Hua University and a B.S. from National Cheng Kung University.",
    facts: ["Ph.D. · USC", "M.S. · NTHU", "B.S. · NCKU"],
    target: "education",
  },
  {
    id: "contact",
    label: "Contact",
    eyebrow: "Next",
    title: "Let’s talk",
    body: `${person.availability}. Email is the fastest way to reach Chris — or download the résumé.`,
    facts: [person.email, person.phone],
    target: "contact",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

/** UI chrome for Explore mode; the 3D nodes themselves live in the Stage. */
export function Explore({
  open,
  selected,
  onSelect,
  onClose,
}: {
  open: boolean;
  selected: number | null;
  onSelect: (i: number | null) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const spot = selected === null ? null : SPOTS[selected];

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    const id = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      cancelAnimationFrame(id);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selected !== null) onSelect(null);
        else onClose();
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const d = e.key === "ArrowRight" ? 1 : -1;
        onSelect(((selected ?? (d > 0 ? -1 : 0)) + d + SPOTS.length) % SPOTS.length);
        pulse(0.4);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, selected, onSelect, onClose]);

  useEffect(() => {
    if (spot) panelRef.current?.focus();
  }, [spot]);

  const goTo = (target: string) => {
    onClose();
    setTimeout(() => scrollToId(target, { immediate: true }), 60);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="explore"
          role="dialog"
          aria-modal="true"
          aria-label="Explore Chris Chiu’s portfolio in 3D"
          className="pointer-events-none fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="pointer-events-auto absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 md:p-6">
            <p className="glass hidden rounded-full px-4 py-2 text-sm text-paper-dim sm:block">
              <span className="pointer-coarse:hidden">Pick a node · ← → to cycle · Esc to leave</span>
              <span className="hidden pointer-coarse:inline">Tap a node to explore</span>
            </p>
            <div className="ml-auto flex items-center gap-2">
              <MicButton compact />
              <button
                ref={closeRef}
                onClick={onClose}
                className="glass flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium hover:!border-white/25"
              >
                Classic view
                <svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" aria-hidden>
                  <path d="M1 1l10 10M11 1L1 11" />
                </svg>
              </button>
            </div>
          </div>

          <nav aria-label="Explore sections" className="pointer-events-auto absolute inset-x-0 bottom-0 flex justify-center p-4 md:p-6">
            <ol className="glass flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
              {SPOTS.map((s, i) => (
                <li key={s.id}>
                  <button
                    onClick={() => {
                      onSelect(i);
                      pulse(0.4);
                    }}
                    aria-pressed={selected === i}
                    className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors md:px-4 ${
                      selected === i ? "bg-paper text-ink" : "text-paper-dim hover:text-paper"
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <AnimatePresence mode="wait">
            {spot && (
              <motion.div
                key={spot.id}
                ref={panelRef}
                tabIndex={-1}
                aria-live="polite"
                className="glass pointer-events-auto absolute inset-x-3 bottom-24 rounded-3xl !bg-ink-2 p-6 outline-none md:inset-x-auto md:bottom-auto md:right-6 md:top-1/2 md:w-[24rem] md:-translate-y-1/2 md:p-8"
                initial={{ opacity: 0, x: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 20, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease }}
              >
                <div className="flex items-center justify-between">
                  <p className="eyebrow !text-signal">{spot.eyebrow}</p>
                  <button onClick={() => onSelect(null)} aria-label="Close details" className="text-muted hover:text-paper">
                    <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" aria-hidden>
                      <path d="M1 1l10 10M11 1L1 11" />
                    </svg>
                  </button>
                </div>
                <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl">{spot.title}</h2>
                <p className="mt-4 leading-relaxed text-paper-dim">{spot.body}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {spot.facts.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 rounded-full bg-signal" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  <button
                    onClick={() => goTo(spot.target)}
                    className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
                  >
                    Read the full section →
                  </button>
                  {spot.id === "contact" && (
                    <a href={asset(person.resumePdf)} download className="glass rounded-full px-5 py-3 text-sm font-medium">
                      Résumé ↓
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
