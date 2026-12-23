"use client";

import { about, milestones, person } from "@/content/profile";
import { SectionHead } from "@/components/ui/Reveal";
import { Tile } from "@/components/ui/Tile";

const [realtime, years, gemini, usm, accuracy] = milestones;
const chapters = ["Now", "Before", "Origins"];

function Metric({ m, big = false }: { m: (typeof milestones)[number]; big?: boolean }) {
  return (
    <>
      <p className={`display text-spectral ${big ? "text-[clamp(4.5rem,9vw,8rem)]" : "text-[clamp(3rem,5vw,4.5rem)]"}`}>{m.value}</p>
      <p className="mt-3 text-lg font-medium text-paper">{m.label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-paper-dim">{m.context}</p>
    </>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="about-title">
      <div id="about-title">
        <SectionHead
          index="01"
          label="About"
          title="Where raw signal"
          accent="becomes meaning."
          intro={person.summary}
        />
      </div>

      <div className="mt-16 grid gap-3 md:mt-20 md:grid-cols-12 md:gap-4">
        <Tile className="flex flex-col justify-between md:col-span-7 md:row-span-2">
          <p className="eyebrow">In one sentence</p>
          <p className="mt-10 text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.025em] text-paper">
            {about.statement}
          </p>
          <div className="mt-10 flex flex-wrap gap-2">
            {person.focus.map((f) => (
              <span key={f} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-paper-dim">
                {f}
              </span>
            ))}
          </div>
        </Tile>
        <Tile className="md:col-span-5" delay={0.08}>
          <Metric m={realtime} big />
        </Tile>
        <Tile className="md:col-span-5" delay={0.12}>
          <Metric m={years} big />
        </Tile>

        {about.paragraphs.map((p, i) => (
          <Tile key={i} className="md:col-span-4" delay={i * 0.06}>
            <p className="font-mono text-[11px] text-signal">
              0{i + 1} · {chapters[i]}
            </p>
            <p className="mt-5 leading-relaxed text-paper-dim">{p}</p>
          </Tile>
        ))}

        {[gemini, usm, accuracy].map((m, i) => (
          <Tile key={m.label} className="md:col-span-4" delay={i * 0.06}>
            <Metric m={m} />
          </Tile>
        ))}

        <Tile className="md:col-span-12 !p-0">
          <ol className="grid md:grid-cols-3">
            {about.principles.map((p, i) => (
              <li key={p.title} className={`p-6 md:p-8 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}>
                <p className="font-mono text-[11px] text-muted">Principle {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-paper-dim">{p.body}</p>
              </li>
            ))}
          </ol>
        </Tile>
      </div>
      <p className="mt-5 font-mono text-[11px] text-muted">Every figure on this page is taken from my résumé.</p>
    </section>
  );
}
