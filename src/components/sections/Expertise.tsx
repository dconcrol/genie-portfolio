"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { skills } from "@/content/profile";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

function Marquee() {
  const items = ["JAX", "AXLearn", "TensorFlow", "PyTorch", "C++", "Cloud TPU", "Apache Beam", "BigQuery", "LangGraph", "MCP", "vLLM", "Triton", "MLflow", "Kubernetes", "Vertex AI"];
  const row = [...items, ...items];
  return (
    <div className="relative -mx-5 overflow-hidden border-y border-line py-5 md:-mx-10" aria-hidden>
      <div className="flex w-max gap-10" style={{ animation: "marquee 48s linear infinite" }}>
        {row.map((t, i) => (
          <span key={i} className="display flex items-center gap-10 whitespace-nowrap text-3xl text-paper/70 md:text-4xl">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Expertise() {
  const [active, setActive] = useState(0);
  const stage = skills[active];

  return (
    <section id="expertise" className="relative overflow-hidden bg-ink-2 px-5 py-28 md:px-10 md:py-40" aria-labelledby="expertise-title">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="04">Expertise</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <h2 id="expertise-title" className="display text-[clamp(3rem,7.5vw,7.5rem)]">
            <SplitLines lines={["The signal", <em key="e" className="text-amber">chain.</em>]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg text-paper-dim">
              Every model is a pipeline. These are the stages I work across — from collecting raw data to architecting the
              systems that serve it. Select a stage to see the tools.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-20">
        <Marquee />
      </div>

      {/* Chain */}
      <div className="relative mt-20">
        <div className="absolute left-0 right-0 top-[1.6rem] hidden h-px bg-line md:block" aria-hidden>
          <span className="absolute left-0 top-[-1px] h-[3px] w-[10%] bg-gradient-to-r from-transparent via-amber to-transparent" style={{ animation: "pulse-travel 6s linear infinite" }} />
        </div>
        <div className="absolute bottom-0 left-[0.55rem] top-0 w-px bg-line md:hidden" aria-hidden />
        <ol role="tablist" aria-label="Expertise stages" className="relative grid gap-2 md:grid-cols-7 md:gap-4">
          {skills.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.stage} role="presentation">
                <button
                  role="tab"
                  id={`tab-${s.stage}`}
                  aria-selected={on}
                  aria-controls="stage-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="group flex w-full items-center gap-5 py-2 text-left md:flex-col md:items-start md:gap-0 md:py-0"
                >
                  <span className="relative flex h-[1.1rem] w-[1.1rem] shrink-0 items-center justify-center md:mb-6 md:mt-[1.05rem]">
                    <span className={`absolute inset-0 rounded-full border transition-colors duration-300 ${on ? "border-amber bg-amber" : "border-paper/30 bg-ink-2 group-hover:border-paper"}`} />
                  </span>
                  <span>
                    <span className={`block font-mono text-[11px] ${on ? "text-amber" : "text-muted"}`}>{s.stage}</span>
                    <span className={`display block text-3xl transition-all duration-300 md:mt-1 md:text-[clamp(1.6rem,2.3vw,2.4rem)] ${on ? "italic text-paper" : "text-paper/45 group-hover:text-paper/80"}`}>
                      {s.verb}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div id="stage-panel" role="tabpanel" aria-labelledby={`tab-${stage.stage}`} className="mt-16 min-h-[14rem] border-t border-line pt-10 md:mt-20 md:min-h-[11rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.stage}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease }}
            className="grid gap-8 md:grid-cols-12"
          >
            <div className="md:col-span-3">
              <p className="eyebrow">Stage {stage.stage} / 07</p>
              <h3 className="mt-3 text-xl text-paper">{stage.title}</h3>
            </div>
            <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2 md:col-span-9">
              {stage.items.map((item, i) => (
                <motion.li
                  key={item}
                  className="display text-[clamp(1.7rem,3.2vw,3rem)] leading-tight text-paper"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: i * 0.025 }}
                >
                  {item}
                  {i < stage.items.length - 1 && <span className="ml-4 text-amber/70">/</span>}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
