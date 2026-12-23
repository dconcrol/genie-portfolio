"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades, lifts and un-blurs content the first time it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/** Masked line-by-line headline reveal. Pass each visual line as an array item. */
export function SplitLines({
  lines,
  className,
  delay = 0,
  onMount = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  /** Animate immediately instead of on scroll; use for page titles. */
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "110%" }}
            {...(onMount
              ? { animate: { y: "0%" } }
              : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
            transition={{ duration: 1.2, ease, delay: delay + i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Section label pill: index + name, used consistently across sections. */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_12px_var(--color-signal)]" />
      <span className="font-mono text-[11px] text-signal">{index}</span>
      <span className="eyebrow !text-[0.68rem] !text-paper">{children}</span>
    </div>
  );
}

/** Standard section heading block. */
export function SectionHead({
  index,
  label,
  title,
  accent,
  intro,
  center = false,
}: {
  index: string;
  label: string;
  title: string;
  accent: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      <Reveal>
        <SectionLabel index={index}>{label}</SectionLabel>
      </Reveal>
      <h2 className="display mt-7 text-[clamp(2.8rem,7vw,6.5rem)]">
        <SplitLines lines={[title, <span key="a" className="text-spectral">{accent}</span>]} />
      </h2>
      {intro && (
        <Reveal delay={0.15}>
          <p className={`mt-7 max-w-2xl text-lg leading-relaxed text-paper-dim ${center ? "mx-auto" : ""}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
