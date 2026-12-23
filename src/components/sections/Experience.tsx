"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { experience, type Role } from "@/content/profile";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";

const FROM = 2008;
const TO = 2027;
const span = TO - FROM;

/** Career "spectrogram": each role is a band on a shared time axis. */
function Spectrogram({ hover, setHover }: { hover: number | null; setHover: (i: number | null) => void }) {
  const years = Array.from({ length: span + 1 }, (_, i) => FROM + i);
  return (
    <div className="relative mt-16 md:mt-20" aria-hidden>
      <div className="relative space-y-1.5">
        {experience.map((r, i) => {
          const left = ((r.startYear - FROM) / span) * 100;
          const width = Math.max(1.2, ((r.endYear - r.startYear) / span) * 100);
          const on = hover === null || hover === i;
          return (
            <div key={i} className="relative h-6 md:h-7">
              <div className="absolute inset-y-0 left-0 right-0 bg-paper/[0.025]" />
              <motion.div
                className="absolute inset-y-0 cursor-pointer overflow-hidden"
                style={{ left: `${left}%`, width: `${width}%` }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onClick={() => document.getElementById(`role-${i}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.08 }}
              >
                <div
                  className="h-full w-full origin-left transition-opacity duration-300"
                  style={{
                    opacity: on ? 1 : 0.25,
                    background:
                      "repeating-linear-gradient(90deg, rgba(255,157,77,0.95) 0 2px, rgba(255,157,77,0.35) 2px 5px)",
                  }}
                />
              </motion.div>
              <span
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  on ? "text-paper" : "text-muted"
                }`}
                style={
                  left > 55
                    ? { right: `${100 - left + 1}%` }
                    : { left: `calc(${left + width}% + 10px)` }
                }
              >
                {r.short ? (
                  <>
                    <span className="md:hidden">{r.short}</span>
                    <span className="hidden md:inline">{r.company}</span>
                  </>
                ) : (
                  r.company
                )}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-between font-mono text-[10px] text-muted">
        {years.map((y) => (
          <span key={y} className={y % 2 === 0 ? "" : "hidden md:inline"}>
            {String(y).slice(2)}
          </span>
        ))}
      </div>
    </div>
  );
}

function RoleEntry({ role, index, highlighted, setHover }: { role: Role; index: number; highlighted: boolean; setHover: (i: number | null) => void }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? role.highlights : role.highlights.slice(0, 3);
  const more = role.highlights.length - 3;

  return (
    <article
      id={`role-${index}`}
      className="group relative grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16"
      onMouseEnter={() => setHover(index)}
      onMouseLeave={() => setHover(null)}
    >
      <span
        className={`absolute left-0 top-0 h-px bg-amber transition-all duration-700 ease-[var(--ease-out-expo)] ${highlighted ? "w-full" : "w-0"}`}
      />
      <div className="md:col-span-4">
        <div className="md:sticky md:top-28">
          <p className="font-mono text-xs tabular-nums text-amber">
            {role.start} — {role.end}
          </p>
          <h3 className="display mt-4 text-[clamp(2.4rem,4.4vw,4rem)]">{role.company}</h3>
          <p className="mt-3 text-lg text-paper">{role.title}</p>
          <p className="mt-1 text-sm text-muted">
            {role.location} · {role.mode}
            {role.team ? ` · ${role.team}` : ""}
          </p>
        </div>
      </div>

      <div className="md:col-span-8">
        <p className="text-xl leading-relaxed text-paper md:text-2xl">{role.summary}</p>
        <ul className="mt-8 space-y-4">
          <AnimatePresence initial={false}>
            {visible.map((h) => (
              <motion.li
                key={h}
                className="grid grid-cols-[auto_1fr] gap-4 text-paper-dim"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="mt-[0.7em] h-px w-4 bg-amber/70" aria-hidden />
                <span className="leading-relaxed">{h}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {more > 0 && (
          <button
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className="eyebrow mt-6 inline-flex items-center gap-2 transition-colors hover:text-amber"
          >
            <span className={`inline-block transition-transform ${expanded ? "rotate-45" : ""}`}>+</span>
            {expanded ? "Show less" : `Show ${more} more`}
          </button>
        )}
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Key technologies">
          {role.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Experience() {
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.6", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative bg-ink-2 px-5 py-28 md:px-10 md:py-40" aria-labelledby="experience-title">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="02">Experience</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <h2 id="experience-title" className="display text-[clamp(3rem,7.5vw,7.5rem)]">
            <SplitLines lines={["Seventeen years,", <em key="e" className="text-amber">one signal.</em>]} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg text-paper-dim">
              From research labs in Taipei and Los Angeles to Google Brain, Google DeepMind and Apple — each band below is a
              chapter. Select one to jump to the details.
            </p>
          </Reveal>
          <Spectrogram hover={hover} setHover={setHover} />
        </div>
      </div>

      <div ref={listRef} className="relative mt-24 md:mt-32">
        <motion.div
          aria-hidden
          className="absolute -left-5 top-0 hidden h-full w-px origin-top bg-amber md:-left-10 md:block"
          style={{ scaleY: progress }}
        />
        {experience.map((r, i) => (
          <RoleEntry key={`${r.company}-${r.start}`} role={r} index={i} highlighted={hover === i} setHover={setHover} />
        ))}
      </div>
    </section>
  );
}
