import Link from "next/link";
import { chapters, featured, person } from "@/content/profile";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Contact, Notes, SectionHeading } from "@/components/Sections";
import { asset } from "@/lib/asset";
import { chapterHref } from "@/lib/story";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <section aria-labelledby="intro-title" className="pb-10 pt-10 md:pb-12 md:pt-14">
        <h1 id="intro-title" className="display text-4xl md:text-[3.25rem]">
          {person.fullName}
        </h1>
        <p className="mt-3 text-lg font-medium text-teal-dark md:text-xl">{person.positioning}</p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">{person.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#work" className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper hover:bg-teal-dark">
            Explore my work
          </a>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-ink/25 px-5 py-2.5 font-medium hover:border-teal hover:text-teal"
          >
            Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={asset(person.resumePdf)} download className="link ml-1 font-medium">
            Download résumé (PDF)
          </a>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line pt-6">
          <h2 id="work-title" className="display text-2xl md:text-3xl">
            Selected work
          </h2>
          <p className="text-sm text-muted">The question, my contribution and the result for each</p>
        </div>
        <div className="mt-6 space-y-8">
          {featured.map((p, i) => (
            <FeaturedProject key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      <section aria-labelledby="notes-title" className="mt-20">
        <SectionHeading eyebrow="Engineering notes" title="Two smaller problems worth writing down" id="notes-title" />
        <div className="mt-8">
          <Notes />
        </div>
      </section>

      <section aria-labelledby="story-title" className="mt-20">
        <SectionHeading eyebrow="The full story" title="Seven chapters, 2001 to now" id="story-title">
          <p>
            How a thesis on hierarchical reinforcement learning led to gesture generation, speech recognition, Gemini evaluation
            and foundation-model infrastructure. Or skip to the{" "}
            <Link href="/career/" className="link">
              compact career, research and education summary
            </Link>
            .
          </p>
        </SectionHeading>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={chapterHref(c.slug)}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-teal"
              >
                <span className="eyebrow">
                  Chapter {i + 1} · {c.years}
                </span>
                <span className="mt-1.5 text-lg font-semibold group-hover:text-teal">{c.title}</span>
                <span className="mt-0.5 text-sm text-muted">{c.place}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-20">
        <Contact />
      </div>
    </div>
  );
}
