"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects, type Project } from "@/content/profile";
import { Signature } from "@/components/visual/Signature";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Floating preview that trails the pointer while hovering a row (desktop only). */
function HoverPreview({ project }: { project: Project | null }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pos = { x: 0, y: 0, lx: 0, ly: 0 };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };
    const tick = () => {
      pos.lx += (pos.x - pos.lx) * 0.12;
      pos.ly += (pos.y - pos.ly) * 0.12;
      if (ref.current) ref.current.style.transform = `translate3d(${pos.lx + 28}px, ${pos.ly - 130}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" aria-hidden>
      <AnimatePresence mode="wait">
        {project && (
          <motion.div
            key={project.id}
            className="w-[360px] overflow-hidden rounded-xl border border-paper/10 shadow-2xl shadow-black/60"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease }}
          >
            <Signature kind={project.signature} className="block h-auto w-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectRow({
  project,
  index,
  open,
  onToggle,
  onHover,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
  onHover: (p: Project | null) => void;
}) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease }}
      className="border-b border-line"
    >
      <button
        onClick={onToggle}
        onMouseEnter={() => !open && onHover(project)}
        onMouseLeave={() => onHover(null)}
        aria-expanded={open}
        aria-controls={`case-${project.id}`}
        data-cursor={open ? "Close" : "Open"}
        className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-7 text-left md:grid-cols-[4rem_1fr_14rem_3rem] md:py-9"
      >
        <span className="font-mono text-xs text-muted transition-colors group-hover:text-amber">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span>
          <span className="display block text-[clamp(1.75rem,3.4vw,3.2rem)] leading-[1] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
            {project.title}
          </span>
          <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-paper-dim md:hidden">
            {project.org} · {project.period}
          </span>
        </span>
        <span className="hidden text-sm text-paper-dim md:block">
          {project.org}
          <span className="block font-mono text-[11px] text-muted">{project.kind}</span>
        </span>
        <span
          className={`flex h-9 w-9 items-center justify-center justify-self-end rounded-full border border-line text-paper transition-all duration-500 group-hover:border-amber ${
            open ? "rotate-45 bg-amber !text-ink" : ""
          }`}
          aria-hidden
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`case-${project.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-12 md:grid-cols-[4rem_1fr_1fr] md:gap-10">
              <div className="hidden md:block" />
              <div className="overflow-hidden rounded-xl border border-line">
                <Signature kind={project.signature} className="block h-auto w-full" />
              </div>
              <div className="flex flex-col">
                <p className="text-lg leading-relaxed text-paper">{project.summary}</p>
                <p className="mt-5 text-paper-dim">
                  <span className="eyebrow mr-2 !text-amber">Challenge</span>
                  {project.challenge}
                </p>
                {project.metric && (
                  <p className="mt-8 flex items-baseline gap-4 border-t border-line pt-6">
                    <span className="display text-6xl text-amber">{project.metric.value}</span>
                    <span className="text-sm text-paper-dim">{project.metric.label}</span>
                  </p>
                )}
                <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Technologies">
                  {project.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function Work() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string | null>(projects[0].id);
  const [hovered, setHovered] = useState<Project | null>(null);

  const areas = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.areas.forEach((a) => counts.set(a, (counts.get(a) ?? 0) + 1)));
    return [["All", projects.length] as const, ...[...counts.entries()].sort((a, b) => b[1] - a[1])];
  }, []);

  const list = filter === "All" ? projects : projects.filter((p) => p.areas.includes(filter));

  return (
    <section id="work" className="relative px-5 py-28 md:px-10 md:py-44" aria-labelledby="work-title">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="03">Selected work</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <h2 id="work-title" className="display text-[clamp(3rem,7.5vw,7.5rem)]">
            <SplitLines lines={["Case files from", <em key="e" className="text-amber">the lab.</em>]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg text-paper-dim">
              Nine pieces of work from my roles at Apple, Google DeepMind, Google and USC. Filter by area, then open a file for
              the problem, the approach and the stack.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-16 md:mt-20">
        <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
          {areas.map(([a, n]) => (
            <button
              key={a}
              onClick={() => setFilter(a)}
              aria-pressed={filter === a}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                filter === a ? "border-amber bg-amber text-ink" : "border-line text-paper-dim hover:border-paper/40 hover:text-paper"
              }`}
            >
              {a}
              <sup className="ml-1 font-mono text-[10px] opacity-70">{n}</sup>
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="mt-10 border-t border-line" onMouseLeave={() => setHovered(null)}>
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <ProjectRow
              key={p.id}
              project={p}
              index={projects.indexOf(p)}
              open={open === p.id}
              onToggle={() => {
                setOpen((o) => (o === p.id ? null : p.id));
                setHovered(null);
              }}
              onHover={setHovered}
            />
          ))}
        </AnimatePresence>
      </ul>

      <HoverPreview project={hovered} />
    </section>
  );
}
