import Link from "next/link";
import { chapters, featured, person } from "@/content/profile";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Marquee, Reveal, RiseText, ScrollStatement } from "@/components/Motion";
import { Contact, Notes, SectionHeading } from "@/components/Sections";
import { asset } from "@/lib/asset";
import { chapterHref } from "@/lib/story";

export default function Home() {
  return (
    <>
      <section aria-labelledby="intro-title" className="mx-auto max-w-[90rem] px-5 pb-12 pt-10 md:px-8 md:pb-10 md:pt-10">
        <p className="eyebrow">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
          {person.availability} · {person.location}
        </p>
        <h1 id="intro-title" className="mega mt-4 text-[14vw] md:text-[7vw] 2xl:text-[7.5rem]">
          <RiseText text="Chung-Cheng" onMount className="block" />
          <RiseText text="(Chris) Chiu" onMount delay={0.12} className="block" />
        </h1>
        <div className="mt-7 grid gap-8 md:grid-cols-[1fr_1.8fr] md:items-end md:gap-14">
          <Reveal y={24}>
            <p className="text-xl font-semibold leading-snug md:text-2xl">
              Principal AI/ML Engineer
              <br />
              <span className="text-accent">Foundation Models & Distributed Systems</span>
            </p>
          </Reveal>
          <Reveal y={24} delay={0.1}>
            <p className="text-lg leading-relaxed text-ink-2 md:text-xl">{person.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#work" className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-accent">
                Explore my work ↓
              </a>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-ink px-6 py-[10px] font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                Connect on LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={asset(person.resumePdf)} download className="link ml-1 font-semibold">
                Résumé (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[90rem] scroll-mt-16 px-5 pt-4 md:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 id="work-title" className="eyebrow text-ink">
            Selected work · {featured.length} projects
          </h2>
          <p className="text-sm text-muted">The question, my contribution, the result</p>
        </div>
        <div className="space-y-24 md:space-y-32">
          {featured.map((p, i) => (
            <FeaturedProject key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      <div className="mt-28 md:mt-40">
        <Marquee items={person.focus} />
      </div>

      <ScrollStatement lead="I build the systems engineers use to" words={["Train.", "Evaluate.", "Serve."]} />

      <section aria-labelledby="notes-title" className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeading eyebrow="Engineering notes" title="Two smaller problems." id="notes-title" />
        <div className="mt-12">
          <Notes />
        </div>
      </section>

      <section aria-labelledby="story-title" className="mx-auto mt-28 max-w-[90rem] px-5 md:mt-40 md:px-8">
        <SectionHeading eyebrow="The full story" title="Seven chapters, 2001 to now." id="story-title">
          <p>
            From a thesis on hierarchical reinforcement learning to gesture generation, speech recognition, Gemini evaluation and
            foundation-model infrastructure. Or skip to the{" "}
            <Link href="/career/" className="link">
              career, research and education summary
            </Link>
            .
          </p>
        </SectionHeading>
        <ol className="mt-12 border-t-2 border-ink">
          {chapters.map((c, i) => (
            <li key={c.slug} className="border-b border-line">
              <Link
                href={chapterHref(c.slug)}
                className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 transition-[padding,color] duration-300 hover:text-accent md:grid-cols-[5rem_1fr_14rem_auto] md:py-8 md:hover:pl-4"
              >
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-2xl md:text-5xl">{c.title}</span>
                <span className="hidden text-right text-sm text-muted md:block">
                  {c.place} · {c.years}
                </span>
                <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-28 md:mt-40">
        <Contact />
      </div>
    </>
  );
}
