"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { skills } from "@/content/profile";
import { pulse } from "@/lib/signal";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

function Marquee() {
  const items = ["JAX", "AXLearn", "TensorFlow", "PyTorch", "C++", "Cloud TPU", "Apache Beam", "BigQuery", "LangGraph", "MCP", "vLLM", "Triton", "MLflow", "Kubernetes", "Vertex AI"];
  const row = [...items, ...items];
  return (
    <div
      className="relative -mx-5 overflow-hidden py-6 md:-mx-10"
      style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}
      aria-hidden
    >
      <div className="flex w-max gap-3" style={{ animation: "marquee 52s linear infinite" }}>
        {row.map((t, i) => (
          <span key={i} className="glass whitespace-nowrap rounded-full px-6 py-3 text-xl font-medium tracking-tight text-paper/80 md:text-2xl">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40" aria-labelledby="expertise-title">
      <div id="expertise-title">
        <SectionHead
          index="04"
          label="Expertise"
          title="The full"
          accent="signal chain."
          intro="Every model is a pipeline. These are the seven stages I work across — from collecting raw data to architecting the systems that serve it. Select a stage to see the tools."
        />
      </div>
      <SignalChain />
    </section>
  );
}

/** Tool marquee plus the seven-stage tab set. */
export function SignalChain() {
  const [active, setActive] = useState(0);
  const stage = skills[active];
  const select = (i: number) => {
    if (i !== active) pulse(0.35);
    setActive(i);
  };

  return (
    <>
      <div className="mt-14">
        <Marquee />
      </div>

      <Reveal className="mt-10">
        <div className="glass rounded-[2rem] p-2 md:p-3">
          <ol role="tablist" aria-label="Expertise stages" className="relative grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-7">
            {skills.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.stage} role="presentation" className={i === skills.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
                  <button
                    role="tab"
                    id={`tab-${s.stage}`}
                    aria-selected={on}
                    aria-controls="stage-panel"
                    onClick={() => select(i)}
                    onMouseEnter={() => select(i)}
                    className="relative w-full rounded-[1.4rem] px-4 py-4 text-left md:px-5 md:py-5"
                  >
                    {on && (
                      <motion.span
                        layoutId="stage-pill"
                        className="absolute inset-0 rounded-[1.4rem] border border-white/15 bg-gradient-to-br from-signal/20 via-pulse/15 to-glow/10"
                        transition={{ duration: 0.5, ease }}
                      />
                    )}
                    <span className="relative block font-mono text-[11px] text-muted">{s.stage}</span>
                    <span
                      className={`relative mt-1 block text-lg font-semibold tracking-tight transition-colors md:text-xl ${
                        on ? "text-paper" : "text-paper/45 hover:text-paper/80"
                      }`}
                    >
                      {s.verb}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div id="stage-panel" role="tabpanel" aria-labelledby={`tab-${stage.stage}`} className="min-h-[15rem] px-4 pb-6 pt-8 md:min-h-[12rem] md:px-6 md:pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease }}
                className="grid gap-6 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <p className="eyebrow">Stage {stage.stage} / 07</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{stage.title}</h3>
                </div>
                <ul className="flex flex-wrap content-start gap-2 md:col-span-8">
                  {stage.items.map((item, i) => (
                    <motion.li
                      key={item}
                      className="rounded-full border border-line bg-white/[0.04] px-4 py-2 text-base text-paper md:text-lg"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease, delay: i * 0.025 }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </>
  );
}
