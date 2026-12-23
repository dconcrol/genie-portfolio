"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { chapters } from "@/content/profile";
import { chapterHref } from "@/lib/chapters";
import { lockScroll } from "@/lib/scroll";
import { pulse } from "@/lib/signal";
import { MicButton } from "@/components/ui/MicButton";

const ease = [0.16, 1, 0.3, 1] as const;

/** UI chrome for Explore mode; the orbiting chapter nodes live in the 3D Stage. */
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
  const chapter = selected === null ? null : chapters[selected];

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
        onSelect(((selected ?? (d > 0 ? -1 : 0)) + d + chapters.length) % chapters.length);
        pulse(0.4);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, selected, onSelect, onClose]);

  useEffect(() => {
    if (chapter) panelRef.current?.focus();
  }, [chapter]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="explore"
          role="dialog"
          aria-modal="true"
          aria-label="Explore the chapters in 3D"
          className="pointer-events-none fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="pointer-events-auto absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 md:p-6">
            <p className="glass hidden rounded-full px-4 py-2 text-sm text-paper-dim sm:block">
              <span className="pointer-coarse:hidden">Pick a chapter · ← → to cycle · Esc to leave</span>
              <span className="hidden pointer-coarse:inline">Tap a chapter to explore</span>
            </p>
            <div className="ml-auto flex items-center gap-2">
              <MicButton compact />
              <button
                ref={closeRef}
                onClick={onClose}
                className="glass flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium hover:!border-white/25"
              >
                Back to reading
                <svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" aria-hidden>
                  <path d="M1 1l10 10M11 1L1 11" />
                </svg>
              </button>
            </div>
          </div>

          <nav aria-label="Chapters" className="pointer-events-auto absolute inset-x-0 bottom-0 flex justify-center p-4 md:p-6">
            <ol className="glass flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
              {chapters.map((c, i) => (
                <li key={c.slug}>
                  <button
                    onClick={() => {
                      onSelect(i);
                      pulse(0.4);
                    }}
                    aria-pressed={selected === i}
                    aria-label={`Chapter ${c.number}: ${c.title}`}
                    className={`whitespace-nowrap rounded-full px-3 py-2 font-mono text-xs transition-colors md:px-3.5 ${
                      selected === i ? "bg-paper text-ink" : "text-paper-dim hover:text-paper"
                    }`}
                  >
                    {c.number}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <AnimatePresence mode="wait">
            {chapter && (
              <motion.div
                key={chapter.slug}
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
                  <p className="eyebrow !text-signal">
                    Chapter {chapter.number} · {chapter.kicker}
                  </p>
                  <button onClick={() => onSelect(null)} aria-label="Close details" className="text-muted hover:text-paper">
                    <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" aria-hidden>
                      <path d="M1 1l10 10M11 1L1 11" />
                    </svg>
                  </button>
                </div>
                <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl">{chapter.title}</h2>
                <p className="mt-4 leading-relaxed text-paper-dim">{chapter.summary}</p>
                <Link
                  href={chapterHref(chapter.slug)}
                  onClick={onClose}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
                >
                  Read the chapter →
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
