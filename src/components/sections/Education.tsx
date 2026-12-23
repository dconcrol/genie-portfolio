import { education } from "@/content/profile";
import { SectionHead } from "@/components/ui/Reveal";
import { Tile } from "@/components/ui/Tile";

export function Education() {
  return (
    <section id="education" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="education-title">
      <div id="education-title">
        <SectionHead index="05" label="Education" title="Trained in" accent="computer science." />
      </div>

      <ol className="mt-16 grid gap-4 md:mt-20 md:grid-cols-3">
        {education.map((e, i) => (
          <Tile as="li" key={e.school} delay={i * 0.08} className="flex flex-col">
            <p className="font-mono text-xs tabular-nums text-signal">{e.years}</p>
            <h3 className="display mt-8 text-[clamp(2.4rem,4vw,3.6rem)]">{e.degree}</h3>
            <p className="mt-2 text-lg text-paper">{e.field}</p>
            <div className="mt-10 border-t border-line pt-5 md:mt-auto">
              <p className="text-paper">{e.school}</p>
              <p className="text-sm text-muted">{e.place}</p>
            </div>
          </Tile>
        ))}
      </ol>
      <p className="mt-6 max-w-2xl text-paper-dim">
        Doctoral research was carried out at the USC Institute for Creative Technologies, on generative models of human motion and behaviour.
      </p>
    </section>
  );
}
