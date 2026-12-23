"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { experience, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { scrollToId } from "@/lib/scroll";
import { pulse } from "@/lib/signal";
import { MicButton } from "@/components/ui/MicButton";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ onExplore }: { onExplore: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  const current = experience[0];
  const facts = [
    { k: "Currently", v: `${current.title}, ${current.company}` },
    { k: "Previously", v: "Google DeepMind · Google Brain" },
    { k: "Focus", v: "Foundation models · Speech & audio AI" },
    { k: "Based in", v: person.location },
  ];

  const enter = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.3, ease, delay: d },
  });

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col" aria-label="Introduction">
      {/* Soft vignette so copy stays readable over the scene. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_55%,rgba(5,6,10,0.85),transparent_60%)]" />

      <motion.div
        style={{ opacity: fade, y: lift }}
        className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-10 pt-[46svh] md:justify-center md:px-10 md:pb-16 md:pt-32"
      >
        <motion.div {...enter(0.1)} className="glass inline-flex w-fit items-center gap-2.5 rounded-full px-3.5 py-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-signal" style={{ animation: "ping-soft 2s ease-out infinite" }} />
            <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
          <span className="eyebrow !text-[0.66rem] !text-paper">{person.availability}</span>
        </motion.div>

        <h1 className="mt-7">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="display block text-[clamp(3.6rem,min(11.5vw,18vh),11rem)]"
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.4, ease, delay: 0.15 }}
            >
              Chris Chiu
            </motion.span>
          </span>
          <motion.span {...enter(0.35)} className="mt-4 block text-lg font-medium text-paper md:text-2xl">
            {person.role} <span className="text-paper-dim">· {person.credential}</span>
          </motion.span>
        </h1>

        <motion.p {...enter(0.5)} className="mt-5 max-w-xl text-lg leading-relaxed text-paper-dim md:text-xl">
          I build machines that <span className="text-spectral font-medium">listen, speak and reason</span> — and the
          systems that make them reliable at scale. Apple · previously Google DeepMind and Google Brain.
        </motion.p>

        <motion.div {...enter(0.65)} className="mt-9 flex flex-wrap items-center gap-3">
          <button
            onClick={onExplore}
            onMouseEnter={() => pulse(0.5)}
            data-cursor="Enter"
            className="group inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-all duration-500 hover:shadow-[0_0_40px_-4px_rgba(103,232,249,0.7)]"
          >
            Explore in 3D
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </button>
          <MicButton />
          <a
            href={asset(person.resumePdf)}
            download
            className="px-2 text-sm text-paper-dim underline decoration-white/25 underline-offset-4 transition-colors hover:text-paper"
          >
            Résumé (PDF)
          </a>
        </motion.div>
      </motion.div>

      <motion.dl
        {...enter(0.9)}
        className="glass relative z-10 mx-5 mb-5 grid grid-cols-2 overflow-hidden rounded-2xl md:mx-10 md:mb-8 md:grid-cols-4"
        aria-label="At a glance"
      >
        {facts.map((f, i) => (
          <div
            key={f.k}
            className={`px-5 py-4 md:px-6 md:py-5 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <dt className="eyebrow !text-[0.62rem]">{f.k}</dt>
            <dd className="mt-1.5 text-sm text-paper md:text-[0.95rem]">{f.v}</dd>
          </div>
        ))}
      </motion.dl>

      <button
        onClick={() => scrollToId("about")}
        className="eyebrow absolute bottom-32 right-10 z-10 hidden items-center gap-3 !text-[0.62rem] hover:!text-paper lg:flex"
        aria-label="Scroll to About"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-signal" style={{ animation: "drop 1.8s ease-in-out infinite" }} />
        </span>
      </button>
    </section>
  );
}
