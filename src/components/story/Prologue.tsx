"use client";

import { motion, useReducedMotion } from "motion/react";
import { chapters, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { pulse } from "@/lib/signal";
import { stops, summaryStop } from "@/lib/story";
import { MicButton } from "@/components/ui/MicButton";
import { Reveal } from "@/components/ui/Reveal";
import { StoryLink } from "./StoryLink";

const ease = [0.16, 1, 0.3, 1] as const;

export function Prologue() {
  const reduce = useReducedMotion();
  const enter = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.3, ease, delay: d },
  });

  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 pb-28 pt-28 text-center" aria-label="Prologue">
        <motion.p {...enter(0.2)} className="eyebrow">
          A story in {chapters.length} chapters
        </motion.p>
        <h1 className="mt-6">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="display block text-[clamp(3.6rem,min(12vw,19vh),11.5rem)]"
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.4, ease, delay: 0.3 }}
            >
              Chris Chiu
            </motion.span>
          </span>
          <motion.span {...enter(0.5)} className="mt-3 block text-lg font-medium text-paper md:text-2xl">
            {person.role} <span className="text-paper-dim">· {person.credential}</span>
          </motion.span>
        </h1>
        <motion.p {...enter(0.65)} className="mt-6 max-w-xl text-lg leading-relaxed text-paper-dim md:text-xl">
          Seventeen years teaching machines to <span className="text-spectral font-medium">listen, speak and reason</span> — from a
          research lab in Taipei to foundation models at Apple.
        </motion.p>
        <motion.div {...enter(0.8)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <StoryLink
            href={stops[1].href}
            onMouseEnter={() => pulse(0.5)}
            data-cursor="Begin"
            className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgba(103,232,249,0.6)] transition-transform duration-500 hover:scale-[1.03]"
          >
            Begin the story
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </StoryLink>
          <StoryLink href={summaryStop.href} className="glass rounded-full px-6 py-4 text-sm font-medium transition-colors hover:!border-white/25">
            Résumé at a glance
          </StoryLink>
        </motion.div>
        <motion.div {...enter(0.95)} className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <MicButton />
          <a
            href={asset(person.resumePdf)}
            download
            className="text-sm text-paper-dim underline decoration-white/25 underline-offset-4 transition-colors hover:text-paper"
          >
            Download résumé (PDF)
          </a>
        </motion.div>
      </section>

      <section className="relative px-5 pb-40 md:px-10" aria-labelledby="contents-title">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 id="contents-title" className="eyebrow">
              Contents
            </h2>
          </Reveal>
          <ol className="mt-6">
            {chapters.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.04}>
                <StoryLink
                  href={`/chapter/${c.slug}/`}
                  className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-line py-6 md:grid-cols-[3rem_1fr_auto] md:gap-x-8"
                >
                  <span className="font-mono text-xs text-muted transition-colors group-hover:text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-[clamp(1.8rem,4vw,3.2rem)] text-paper/80 transition-colors duration-300 group-hover:text-paper">
                    {c.title}
                  </span>
                  <span className="col-start-2 font-mono text-xs text-muted md:col-start-3">
                    {c.place} · {c.years}
                  </span>
                </StoryLink>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
