import { education } from "@/content/profile";
import { Reveal, SplitLines } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" className="relative bg-paper px-5 py-28 text-ink md:px-10 md:py-40" aria-labelledby="education-title">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="eyebrow flex items-center gap-3 !text-ink/60">
            <span className="text-amber-dim">06</span>
            <span className="h-px w-8 bg-ink/25" />
            <span>Education</span>
          </div>
        </div>
        <div className="md:col-span-9">
          <h2 id="education-title" className="display text-[clamp(3rem,7.5vw,7.5rem)]">
            <SplitLines lines={["Trained in", <em key="e">computer science.</em>]} />
          </h2>
        </div>
      </div>

      <ol className="mt-20 md:mt-28">
        {education.map((e, i) => (
          <Reveal as="li" key={e.school} delay={i * 0.06}>
            <div className="group grid gap-3 border-t border-ink/15 py-10 md:grid-cols-12 md:items-baseline md:gap-10">
              <span className="font-mono text-sm tabular-nums text-ink/60 md:col-span-3">{e.years}</span>
              <div className="md:col-span-6">
                <h3 className="display text-[clamp(2.2rem,4.5vw,4.2rem)] transition-[font-style] group-hover:italic">{e.degree}</h3>
                <p className="mt-1 text-lg text-ink/70">{e.field}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p className="text-lg">{e.school}</p>
                <p className="text-sm text-ink/55">{e.place}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
      <p className="border-t border-ink/15 pt-6 text-ink/60">
        Doctoral research was carried out at the USC Institute for Creative Technologies, on generative models of human motion and behaviour.
      </p>
    </section>
  );
}
