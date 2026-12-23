"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { experience, type Role } from "@/content/profile";
import { SectionHead } from "@/components/ui/Reveal";
import { Tile } from "@/components/ui/Tile";

const FROM = 2008;
const TO = 2027;
const span = TO - FROM;
const ease = [0.16, 1, 0.3, 1] as const;

/** Career bands on a shared time axis. */
function Bands({ hover, setHover }: { hover: number | null; setHover: (i: number | null) => void }) {
  const years = Array.from({ length: span + 1 }, (_, i) => FROM + i);
  return (
    <Tile className="mt-16 md:mt-20">
      <div className="flex items-center justify-between">
        <p className="eyebrow">Career timeline</p>
        <p className="font-mono text-[11px] text-muted">2008 → today</p>
      </div>
      <div className="mt-8 space-y-2" aria-hidden>
        {experience.map((r, i) => {
          const left = ((r.startYear - FROM) / span) * 100;
          const width = Math.max(1.2, ((r.endYear - r.startYear) / span) * 100);
          const on = hover === null || hover === i;
          return (
            <div key={i} className="relative h-7 rounded-full bg-white/[0.025]">
              <motion.button
                tabIndex={-1}
                className="absolute inset-y-0 origin-left rounded-full"
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  background: "linear-gradient(90deg, var(--color-signal), var(--color-pulse) 70%, var(--color-glow))",
                  opacity: on ? 1 : 0.2,
                  boxShadow: on && hover === i ? "0 0 24px -2px rgba(103,232,249,0.7)" : "none",
                  transition: "opacity .3s, box-shadow .3s",
                }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onClick={() => document.getElementById(`role-${i}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease, delay: 0.1 + i * 0.08 }}
              />
              <span
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-medium transition-colors ${
                  on ? "text-paper" : "text-muted"
                }`}
                style={left > 55 ? { right: `${100 - left + 1.5}%` } : { left: `calc(${left + width}% + 10px)` }}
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
    </Tile>
  );
}

function RoleCard({ role, index, setHover }: { role: Role; index: number; setHover: (i: number | null) => void }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? role.highlights : role.highlights.slice(0, 3);
  const more = role.highlights.length - 3;

  return (
    <li
      id={`role-${index}`}
      className="relative pl-10 md:pl-16"
      onMouseEnter={() => setHover(index)}
      onMouseLeave={() => setHover(null)}
    >
      <span className="absolute left-[7px] top-9 h-3 w-3 rounded-full border-2 border-signal bg-ink shadow-[0_0_16px_var(--color-signal)] md:left-[23px]" />
      <Tile as="article" className="!p-0">
        <div className="grid gap-6 p-6 md:grid-cols-12 md:gap-10 md:p-10">
          <header className="md:col-span-4">
            <p className="font-mono text-xs text-signal">
              {role.start} — {role.end}
            </p>
            <h3 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">{role.company}</h3>
            <p className="mt-2 text-lg text-paper">{role.title}</p>
            <p className="mt-1 text-sm text-muted">
              {role.location} · {role.mode}
              {role.team ? ` · ${role.team}` : ""}
            </p>
          </header>
          <div className="md:col-span-8">
            <p className="text-lg leading-relaxed text-paper md:text-xl">{role.summary}</p>
            <ul className="mt-6 space-y-3.5">
              <AnimatePresence initial={false}>
                {visible.map((h) => (
                  <motion.li
                    key={h}
                    className="grid grid-cols-[auto_1fr] gap-3 text-paper-dim"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <span className="mt-[0.6em] h-1.5 w-1.5 rounded-full bg-gradient-to-br from-signal to-pulse" aria-hidden />
                    <span className="leading-relaxed">{h}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {more > 0 && (
                <button
                  onClick={() => setExpanded((e) => !e)}
                  aria-expanded={expanded}
                  className="mr-2 rounded-full bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-white/[0.12]"
                >
                  {expanded ? "Show less" : `+ ${more} more`}
                </button>
              )}
              <ul className="flex flex-wrap gap-2" aria-label="Key technologies">
                {role.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Tile>
    </li>
  );
}

export function Experience() {
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.5"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="experience-title">
      <div id="experience-title">
        <SectionHead
          index="02"
          label="Experience"
          title="Seventeen years,"
          accent="one signal."
          intro="From research labs in Taipei and Los Angeles to Google Brain, Google DeepMind and Apple. Select a band to jump to that chapter."
        />
      </div>
      <Bands hover={hover} setHover={setHover} />

      <ol ref={listRef} className="relative mt-10 space-y-4 md:mt-14">
        <span className="absolute bottom-0 left-[12px] top-0 w-px bg-line md:left-[28px]" aria-hidden />
        <motion.span
          aria-hidden
          className="absolute bottom-0 left-[12px] top-0 w-px origin-top bg-gradient-to-b from-signal via-pulse to-glow md:left-[28px]"
          style={{ scaleY: progress }}
        />
        {experience.map((r, i) => (
          <RoleCard key={`${r.company}-${r.start}`} role={r} index={i} setHover={setHover} />
        ))}
      </ol>
    </section>
  );
}
