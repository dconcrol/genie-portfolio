"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { experience, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { scrollToId } from "@/lib/scroll";
import { VoiceWave } from "@/components/visual/VoiceWave";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ onEnterRoom }: { onEnterRoom: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -14;
      const y = (e.clientY / window.innerHeight - 0.5) * -10;
      if (bg.current) bg.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  const current = experience[0];
  const facts = [
    { k: "Currently", v: `${current.title}, ${current.company}` },
    { k: "Previously", v: "Google DeepMind · Google Brain" },
    { k: "Focus", v: "Foundation models · Speech & audio AI" },
    { k: "Based in", v: person.location },
  ];

  const enter = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease, delay: d },
  });

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden" aria-label="Introduction">
      <div className="absolute inset-0">
        <div ref={bg} className="absolute -inset-6 transition-transform duration-[1.2s] ease-out will-change-transform" style={{ transform: "scale(1.06)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/listening-room.jpg")}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      <motion.div style={{ opacity: fade, y: lift }} className="relative z-10 flex flex-1 flex-col px-5 pt-28 md:px-10 md:pt-32">
        <motion.div {...enter(0.1)} className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border border-line bg-ink/40 px-3 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          Apple · previously Google DeepMind &amp; Google Brain
        </motion.div>

        <h1 className="mt-6 md:mt-8">
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="display block text-[clamp(4.2rem,min(12vw,19vh),12rem)]"
              initial={reduce ? false : { y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.4, ease, delay: 0.15 }}
            >
              Chris <em className="text-amber">Chiu</em>
            </motion.span>
          </span>
          <motion.span {...enter(0.35)} className="mt-4 block text-lg font-medium text-paper md:text-2xl">
            {person.role} <span className="text-muted">— {person.credential}</span>
          </motion.span>
        </h1>

        <motion.p {...enter(0.5)} className="mt-6 max-w-xl text-lg leading-relaxed text-paper-dim md:text-xl">
          {person.headline}
        </motion.p>

        <motion.div {...enter(0.65)} className="mt-10 flex flex-wrap items-center gap-3">
          <button
            onClick={onEnterRoom}
            data-cursor="Enter"
            className="group inline-flex items-center gap-3 rounded-full bg-amber px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-transform duration-500 hover:scale-[1.03]"
          >
            Enter the Listening Room
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </button>
          <button
            onClick={() => scrollToId("about")}
            className="rounded-full border border-paper/25 bg-ink/40 px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] backdrop-blur transition-colors hover:border-paper"
          >
            Skip the experience
          </button>
          <a href={asset(person.resumePdf)} download className="ml-1 text-sm text-paper-dim underline decoration-paper/30 underline-offset-4 hover:text-paper">
            Download résumé (PDF)
          </a>
        </motion.div>

        <div className="pointer-events-none relative mt-auto h-[16vh] min-h-[110px] md:h-[20vh]">
          <VoiceWave className="absolute inset-0 h-full w-full" gain={1.5} />
        </div>
      </motion.div>

      <motion.dl
        {...enter(0.9)}
        className="relative z-10 grid grid-cols-2 border-t border-line md:grid-cols-4"
        aria-label="At a glance"
      >
        {facts.map((f, i) => (
          <div key={f.k} className={`px-5 py-5 md:px-10 ${i > 0 ? "md:border-l md:border-line" : ""} ${i % 2 ? "border-l border-line md:border-l" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
            <dt className="eyebrow !text-[0.64rem]">{f.k}</dt>
            <dd className="mt-1.5 text-sm text-paper md:text-[0.95rem]">{f.v}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
