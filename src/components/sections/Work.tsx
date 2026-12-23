"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { projects, type Project } from "@/content/profile";
import { lockScroll } from "@/lib/scroll";
import { pulse } from "@/lib/signal";
import { Signature } from "@/components/visual/Signature";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export function Card({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease }}
    >
      <button
        ref={ref}
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={reset}
        onMouseEnter={() => pulse(0.25)}
        data-cursor="Open"
        aria-haspopup="dialog"
        className="glass spotlight group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left transition-[transform,border-color] duration-300 ease-out hover:!border-white/20"
      >
        <div className="relative overflow-hidden border-b border-line">
          <Signature kind={project.signature} className="block h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
          <span className="absolute left-5 top-5 font-mono text-[11px] text-paper-dim">{String(index + 1).padStart(2, "0")}</span>
          {project.metric && (
            <span className="glass absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-signal">
              {project.metric.value} {project.metric.label.split(" (")[0]}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {project.org} · {project.period}
          </p>
          <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-[1.7rem]">{project.title}</h3>
          <p className="mt-3 line-clamp-2 text-paper-dim">{project.summary}</p>
          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="flex flex-wrap gap-1.5">
              {project.areas.map((a) => (
                <span key={a} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-paper-dim">
                  {a}
                </span>
              ))}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
              ↗
            </span>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

export function CaseModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm md:items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        className="glass relative max-h-[90svh] w-full max-w-5xl overflow-y-auto rounded-3xl !bg-ink-2/90"
        initial={{ y: 40, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.6, ease }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close case study"
          className="glass absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full hover:!border-signal"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" aria-hidden>
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
        <div className="grid md:grid-cols-2">
          <Signature kind={project.signature} className="block h-full w-full" />
          <div className="p-7 md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
              {project.org} · {project.period}
            </p>
            <h3 id="case-title" className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted">{project.kind}</p>
            <p className="mt-6 text-lg leading-relaxed text-paper">{project.summary}</p>
            <div className="mt-6 rounded-2xl border border-line bg-white/[0.03] p-5">
              <p className="eyebrow !text-signal">The challenge</p>
              <p className="mt-2 leading-relaxed text-paper-dim">{project.challenge}</p>
            </div>
            {project.metric && (
              <p className="mt-6 flex items-baseline gap-4">
                <span className="display text-spectral text-6xl">{project.metric.value}</span>
                <span className="text-sm text-paper-dim">{project.metric.label}</span>
              </p>
            )}
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Work() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);

  const areas = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.areas.forEach((a) => counts.set(a, (counts.get(a) ?? 0) + 1)));
    return [["All", projects.length] as const, ...[...counts.entries()].sort((a, b) => b[1] - a[1])];
  }, []);

  const list = filter === "All" ? projects : projects.filter((p) => p.areas.includes(filter));

  return (
    <section id="work" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="work-title">
      <div id="work-title">
        <SectionHead
          index="03"
          label="Selected work"
          title="Case files"
          accent="from the lab."
          intro="Nine pieces of work from my roles at Apple, Google DeepMind, Google and USC. Filter by area, then open a card for the problem, the approach and the stack."
        />
      </div>

      <Reveal className="mt-12 md:mt-16">
        <div role="group" aria-label="Filter by area" className="glass inline-flex max-w-full flex-wrap gap-1 rounded-3xl p-1.5 md:rounded-full">
          {areas.map(([a, n]) => (
            <button
              key={a}
              onClick={() => setFilter(a)}
              aria-pressed={filter === a}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                filter === a ? "text-ink" : "text-paper-dim hover:text-paper"
              }`}
            >
              {filter === a && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.5, ease }} />
              )}
              <span className="relative">
                {a}
                <span className="ml-1.5 font-mono text-[10px] opacity-60">{n}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul layout className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <Card key={p.id} project={p} index={projects.indexOf(p)} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{open && <CaseModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
