"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { chapters, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { getLenis, lockScroll } from "@/lib/scroll";
import { scene } from "@/lib/signal";
import { locate, stops, summaryStop } from "@/lib/story";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Stage } from "@/components/three/Stage";
import { Cursor } from "@/components/ui/Cursor";
import { Loader } from "@/components/sections/Loader";
import { StoryLink, useStoryNav } from "./StoryLink";

const ease = [0.16, 1, 0.3, 1] as const;

function Menu({ open, onClose, current }: { open: boolean; onClose: () => void; current: string }) {
  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="story-menu"
          aria-label="Chapters"
          className="fixed inset-0 z-40 overflow-y-auto bg-ink/85 px-5 pb-10 pt-28 backdrop-blur-2xl md:px-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          data-lenis-prevent
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_auto]">
            <ol className="space-y-1">
              {[...stops, summaryStop].map((s, i) => {
                const on = s.key === current;
                const c = chapters.find((ch) => ch.slug === s.key);
                return (
                  <motion.li
                    key={s.key}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.05 + i * 0.04 }}
                  >
                    <StoryLink
                      href={s.href}
                      onClick={onClose}
                      aria-current={on ? "page" : undefined}
                      className="group flex items-baseline gap-4 border-b border-line py-3 md:gap-8"
                    >
                      <span className={`w-8 font-mono text-xs ${on ? "text-signal" : "text-muted"}`}>{s.number}</span>
                      <span
                        className={`display text-[clamp(1.8rem,4.6vw,3.6rem)] transition-colors duration-300 group-hover:text-signal ${
                          on ? "text-paper" : "text-paper/60"
                        }`}
                      >
                        {s.title}
                      </span>
                      {c && <span className="ml-auto hidden font-mono text-xs text-muted sm:inline">{c.years}</span>}
                    </StoryLink>
                  </motion.li>
                );
              })}
            </ol>
            <div className="space-y-2 text-paper-dim md:pt-4 md:text-right">
              <p className="eyebrow mb-4">Get in touch</p>
              <a href={`mailto:${person.email}`} className="block hover:text-paper">
                {person.email}
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="block hover:text-paper">
                LinkedIn ↗
              </a>
              <a href={asset(person.resumePdf)} download className="block hover:text-paper">
                Download résumé ↓
              </a>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

function TopBar({ current, label }: { current: string; label: string | null }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink via-ink/70 to-transparent" />
        <div className="relative flex items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-5">
          <StoryLink href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
            <span className="h-3 w-3 rounded-full border-2 border-signal shadow-[0_0_12px_var(--color-signal)]" />
            {person.name}
          </StoryLink>
          {label && (
            <p className="glass absolute left-1/2 hidden -translate-x-1/2 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-dim lg:block">
              {label}
            </p>
          )}
          <div className="flex items-center gap-2">
            {current !== "summary" && (
              <StoryLink
                href={summaryStop.href}
                className="glass hidden rounded-full px-4 py-2 text-sm font-medium transition-colors hover:!border-white/25 sm:block"
              >
                Résumé at a glance
              </StoryLink>
            )}
            <a
              href={asset(person.resumePdf)}
              download
              className="glass hidden rounded-full px-4 py-2 text-sm font-medium transition-colors hover:!border-white/25 md:block"
            >
              PDF ↓
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="story-menu"
              aria-label={open ? "Close chapters" : "Open chapters"}
              className="glass relative flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:!border-white/25"
            >
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} current={current} />
    </>
  );
}

function Dock({ pathname }: { pathname: string }) {
  const { stop, index, prev, next } = locate(pathname);
  if (index === -1) {
    return (
      <nav aria-label="Story" className="fixed inset-x-0 bottom-0 z-30 flex justify-center p-4 md:p-6">
        <StoryLink href="/chapter/origins/" className="glass rounded-full px-5 py-3 text-sm font-medium hover:!border-white/25">
          Read it as a story →
        </StoryLink>
      </nav>
    );
  }
  return (
    <nav aria-label="Chapter navigation" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center p-3 md:p-6">
      <div className="glass pointer-events-auto flex items-center gap-1 rounded-full p-1.5">
        {prev ? (
          <StoryLink
            href={prev.href}
            aria-label={`Previous: ${prev.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-paper-dim transition-colors hover:bg-white/10 hover:text-paper"
          >
            ←
          </StoryLink>
        ) : (
          <span className="h-10 w-10" />
        )}
        <ol className="flex items-center gap-1 px-1" aria-label="Progress">
          {stops.map((s, i) => (
            <li key={s.key}>
              <StoryLink
                href={s.href}
                title={`${s.number} · ${s.title}`}
                aria-label={`${s.number}: ${s.title}`}
                aria-current={i === index ? "step" : undefined}
                className="group flex h-10 items-center px-[3px]"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${
                    i === index
                      ? "w-8 bg-gradient-to-r from-signal via-pulse to-glow shadow-[0_0_10px_var(--color-signal)]"
                      : i < index
                        ? "w-3 bg-paper/60 group-hover:bg-paper"
                        : "w-3 bg-paper/20 group-hover:bg-paper/60"
                  }`}
                />
              </StoryLink>
            </li>
          ))}
        </ol>
        <span className="hidden px-2 font-mono text-[11px] text-paper-dim sm:inline">
          {stop.number} / {String(stops.length - 1).padStart(2, "0")}
        </span>
        {next ? (
          <StoryLink
            href={next.href}
            aria-label={`Next: ${next.title}`}
            className="flex h-10 items-center gap-2 rounded-full bg-paper px-4 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            <span className="hidden sm:inline">{index === 0 ? "Begin" : "Next"}</span> →
          </StoryLink>
        ) : (
          <StoryLink
            href="/"
            aria-label="Back to the prologue"
            className="flex h-10 items-center rounded-full bg-paper px-4 text-sm font-semibold text-ink"
          >
            ↺
          </StoryLink>
        )}
      </div>
    </nav>
  );
}

export function StoryShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { stop, index, prev, next } = locate(pathname);
  const go = useStoryNav();
  const label = index > 0 ? `Chapter ${stop.number} — ${stop.title}` : null;

  useEffect(() => {
    delete document.documentElement.dataset.leaving;
    scene.warp = 0;
    lockScroll(false);
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [role=tablist], [role=dialog], [contenteditable]")) return;
      if (document.querySelector("[aria-modal=true], #story-menu")) return;
      if (e.key === "ArrowRight" && next) go(next.href);
      else if (e.key === "ArrowLeft" && prev) go(prev.href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go]);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Stage page={stop.key} />
      <Cursor />
      <Loader />
      <TopBar current={stop.key} label={label} />
      <div id="page" className="relative z-10">
        <motion.main
          id="content"
          key={pathname}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        >
          {children}
        </motion.main>
      </div>
      <Dock pathname={pathname} />
    </>
  );
}
