import Link from "next/link";
import { chapters, person, projects, showWorkstreamMetric } from "@/content/profile";
import { chapterHref } from "@/lib/chapters";
import { ProjectDiagram } from "@/components/story/Diagrams";
import { MicButton } from "@/components/ui/MicButton";
import { Reveal, SplitLines } from "@/components/ui/Reveal";

export default function Prologue() {
  const first = projects[0];
  const metric = showWorkstreamMetric ? first.result.metric : undefined;

  return (
    <>
      <section aria-labelledby="intro-title" className="relative px-5 pt-[44svh] md:px-10 md:pt-32">
        <div className="max-w-3xl">
          <p className="eyebrow">Prologue</p>
          <h1 id="intro-title" className="display mt-5 text-[clamp(2.9rem,6.2vw,5.6rem)]">
            <SplitLines lines={["Chung-Cheng", "(Chris) Chiu"]} onMount />
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-5 text-lg font-medium text-paper md:text-xl">{person.headline}</p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper-dim">{person.intro}</p>
          </Reveal>
          <Reveal delay={0.35} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={chapterHref(first.slug)}
              className="group inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgba(103,232,249,0.6)] transition-transform duration-500 hover:scale-[1.03]"
            >
              Explore my work <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass rounded-full px-6 py-3.5 text-sm font-medium transition-colors hover:!border-white/25"
            >
              {person.linkedinLabel} ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <MicButton compact />
          </Reveal>
        </div>

        <Reveal delay={0.45} className="mt-12 md:mt-10">
          <Link
            href={chapterHref(first.slug)}
            className="glass spotlight group grid items-center gap-6 rounded-3xl p-6 transition-colors hover:!border-white/25 md:grid-cols-12 md:gap-10 md:p-7"
          >
            <div className="md:col-span-5">
              <p className="font-mono text-xs text-signal">
                Chapter {first.number} · {first.org}
              </p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-[1.7rem]">{first.title}</h2>
              <p className="mt-2 text-paper-dim">{first.question}</p>
            </div>
            <div className="md:col-span-3">
              {metric && (
                <>
                  <p className="display text-spectral text-5xl">{metric.value}</p>
                  <p className="mt-1 text-sm text-paper-dim">{metric.scope}</p>
                </>
              )}
              <p className="mt-3 text-sm font-semibold text-paper transition-colors group-hover:text-signal">Read chapter {first.number} →</p>
            </div>
            <div className="hidden md:col-span-4 md:block" aria-hidden>
              <div className="max-h-36 overflow-hidden opacity-90">
                <ProjectDiagram kind={first.diagram} />
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="contents-title" className="px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Contents</p>
          <h2 id="contents-title" className="display mt-4 text-[clamp(2.4rem,5vw,4.4rem)]">
            Nine chapters, <span className="text-spectral">read in order.</span>
          </h2>
          <ol className="mt-12 border-t border-line">
            {chapters.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.03} className="border-b border-line">
                <Link
                  href={chapterHref(c.slug)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 transition-[padding] duration-300 md:grid-cols-[4rem_10rem_1fr_auto] md:py-7 md:hover:pl-3"
                >
                  <span className="font-mono text-xs text-muted">{c.number}</span>
                  <span className="hidden text-sm text-paper-dim md:block">{c.kicker}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight transition-colors group-hover:text-signal md:text-3xl">{c.title}</span>
                    <span className="mt-1 block text-sm text-paper-dim md:text-base">{c.summary}</span>
                  </span>
                  <span aria-hidden className="text-xl transition-transform duration-300 group-hover:translate-x-1.5 md:text-2xl">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
