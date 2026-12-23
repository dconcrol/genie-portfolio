"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { chapters, person } from "@/content/profile";
import { chapterHref } from "@/lib/chapters";
import { lockScroll } from "@/lib/scroll";

const ease = [0.76, 0, 0.24, 1] as const;

export function Nav({ current, onExplore }: { current: number; onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const chapter = current >= 0 ? chapters[current] : null;
  const entries = [{ slug: "", number: "00", kicker: "Prologue", title: person.name }, ...chapters];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 px-5 py-4 transition-colors duration-500 md:px-10 md:py-5 ${
            scrolled && !open ? "bg-ink/50 backdrop-blur-xl" : ""
          }`}
        >
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-signal via-pulse to-glow shadow-[0_0_12px_var(--color-signal)]" />
            {person.shortName}
          </Link>

          <div className="flex items-center gap-2 md:gap-3">
            <p className="glass hidden rounded-full px-4 py-2 font-mono text-[11px] text-paper-dim md:block">
              {chapter ? (
                <>
                  Chapter <span className="text-signal">{chapter.number}</span> / {String(chapters.length).padStart(2, "0")} ·{" "}
                  {chapter.kicker}
                </>
              ) : (
                "Prologue"
              )}
            </p>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass hidden rounded-full px-4 py-2 text-sm font-medium transition-colors hover:!border-white/25 sm:block"
            >
              LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="glass flex h-11 items-center gap-3 rounded-full pl-4 pr-3 text-sm font-medium transition-colors hover:!border-white/25"
            >
              {open ? "Close" : "Contents"}
              <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden>
                <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
                <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Chapters"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/85 px-5 pb-10 pt-24 backdrop-blur-2xl md:px-10 md:pt-28"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
            data-lenis-prevent
          >
            <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_16rem]">
              <ol className="border-t border-line">
                {entries.map((c, i) => {
                  const active = i - 1 === current;
                  return (
                    <motion.li
                      key={c.slug || "prologue"}
                      className="border-b border-line"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.035 }}
                    >
                      <Link
                        href={c.slug ? chapterHref(c.slug) : "/"}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-4 md:grid-cols-[3.5rem_9rem_1fr] md:py-5"
                      >
                        <span className={`font-mono text-xs ${active ? "text-signal" : "text-muted"}`}>{c.number}</span>
                        <span className="hidden text-sm text-paper-dim md:block">{c.kicker}</span>
                        <span
                          className={`text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-signal md:text-3xl ${
                            active ? "text-signal" : ""
                          }`}
                        >
                          {c.title}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ol>
              <motion.div className="space-y-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <button
                  onClick={() => {
                    setOpen(false);
                    setTimeout(onExplore, 450);
                  }}
                  className="w-full rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgba(103,232,249,0.6)]"
                >
                  Explore in 3D
                </button>
                <p className="text-sm leading-relaxed text-paper-dim">
                  Read in order with the <kbd className="font-mono text-paper">←</kbd> and <kbd className="font-mono text-paper">→</kbd>{" "}
                  keys, or jump to any chapter.
                </p>
                <a href={person.linkedin} target="_blank" rel="noreferrer" className="block text-signal underline-offset-4 hover:underline">
                  {person.linkedinLabel} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
