"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, className, y = 48 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Each word rises out of a mask. `onMount` animates immediately instead of on scroll. */
export function RiseText({ text, className, onMount = false, delay = 0 }: { text: string; className?: string; onMount?: boolean; delay?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  if (reduce) return <span className={className}>{text}</span>;
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-top">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** An endless horizontal band of words. Decorative, so hidden from assistive technology. */
export function Marquee({ items }: { items: string[] }) {
  const row = items.map((t) => (
    <span key={t} className="flex items-center gap-8 pr-8">
      <span>{t}</span>
      <span className="h-3 w-3 rounded-full bg-accent" />
    </span>
  ));
  return (
    <div aria-hidden className="overflow-hidden border-y-2 border-ink py-5">
      <div className="marquee flex w-max whitespace-nowrap text-3xl font-semibold tracking-tight md:text-5xl">
        {row}
        {row}
      </div>
    </div>
  );
}

function SlideWord({ progress, from, children, accent }: { progress: MotionValue<number>; from: number; children: string; accent?: boolean }) {
  const x = useTransform(progress, [0, 1], [`${from}%`, "0%"]);
  return (
    <motion.span style={{ x }} className={`block ${accent ? "text-accent" : ""}`}>
      {children}
    </motion.span>
  );
}

/** Giant words that slide into alignment as the section scrolls through the viewport. */
export function ScrollStatement({ lead, words }: { lead: string; words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  return (
    <div ref={ref} className="overflow-hidden py-16 md:py-28">
      <p className="mx-auto max-w-6xl px-5 md:px-8">
        <span className="block max-w-xl text-xl text-ink-2 md:text-2xl">{lead}</span>
        <span className="mega mt-4 block text-[17vw] md:text-[12vw] xl:text-[10.5rem]">
          {words.map((w, i) =>
            reduce ? (
              <span key={w} className={`block ${i === words.length - 1 ? "text-accent" : ""}`}>
                {w}
              </span>
            ) : (
              <SlideWord key={w} progress={scrollYProgress} from={i % 2 ? -45 : 45} accent={i === words.length - 1}>
                {w}
              </SlideWord>
            ),
          )}
        </span>
      </p>
    </div>
  );
}
