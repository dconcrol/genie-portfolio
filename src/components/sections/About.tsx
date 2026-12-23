"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { about, person } from "@/content/profile";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="relative mr-[0.22em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

/** A statement whose words light up as you read down the page. */
function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="display text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.04]">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-5 py-28 md:px-10 md:py-44" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">About</h2>
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="md:sticky md:top-32">
            <SectionLabel index="01">About</SectionLabel>
          </div>
        </div>
        <div className="md:col-span-9">
          <ScrollStatement text={about.statement} />

          <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-9">
            <div className="space-y-6 text-lg leading-relaxed text-paper-dim md:col-span-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08} as="p">
                  {p}
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15} className="md:col-span-3 md:col-start-7">
              <dl className="divide-y divide-line border-y border-line">
                {[
                  ["Role", person.role],
                  ["Credential", person.credential],
                  ["Based in", person.location],
                  ["Status", person.availability],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="eyebrow !text-[0.64rem]">{k}</dt>
                    <dd className="text-right text-sm text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <ol className="mt-24 grid gap-px overflow-hidden border-y border-line md:grid-cols-3">
            {about.principles.map((p, i) => (
              <Reveal key={p.title} as="li" delay={i * 0.1} className="py-8 md:px-8 md:first:pl-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-line">
                <span className="font-mono text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-4 text-3xl italic">{p.title}</h3>
                <p className="mt-3 text-paper-dim">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
