import { milestones } from "@/content/profile";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";

export function Milestones() {
  return (
    <section id="milestones" className="relative px-5 py-28 md:px-10 md:py-44" aria-labelledby="milestones-title">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="05">Milestones</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <h2 id="milestones-title" className="display text-[clamp(3rem,7.5vw,7.5rem)]">
            <SplitLines lines={["On the", <em key="e" className="text-amber">record.</em>]} />
          </h2>
        </div>
      </div>

      <ol className="mt-20 md:mt-28">
        {milestones.map((m, i) => (
          <Reveal as="li" key={m.label} delay={0.05}>
            <div className="group grid items-baseline gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
              <span className="font-mono text-xs text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span
                className={`display leading-none transition-colors duration-500 md:col-span-4 ${
                  i === 0 ? "text-[clamp(5rem,13vw,12rem)] text-amber" : "text-[clamp(3.5rem,8vw,7.5rem)] text-paper group-hover:text-amber"
                }`}
              >
                {m.value}
              </span>
              <span className="md:col-span-7">
                <span className="block text-2xl text-paper md:text-3xl">{m.label}</span>
                <span className="mt-2 block max-w-xl text-paper-dim">{m.context}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </ol>
      <p className="mt-6 border-t border-line pt-6 font-mono text-[11px] text-muted">
        Every figure on this page is taken from my résumé.
      </p>
    </section>
  );
}
