import Link from "next/link";
import type { ReactNode } from "react";
import { chapters, type Chapter } from "@/content/profile";
import { chapterHref, neighbours } from "@/lib/chapters";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";

/** Shared page frame for every chapter: running head, progress, title and page-turn footer. */
export function ChapterFrame({
  chapter,
  index,
  title,
  lede,
  children,
}: {
  chapter: Chapter;
  index: number;
  title?: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
}) {
  const { prev, next } = neighbours(index);

  return (
    <article className="px-5 pb-16 pt-28 md:px-10 md:pt-36" aria-labelledby="chapter-title">
      <nav aria-label="Reading progress" className="mx-auto max-w-6xl">
        <ol className="flex gap-1.5">
          {chapters.map((c, i) => (
            <li key={c.slug} className="flex-1">
              <Link
                href={chapterHref(c.slug)}
                aria-label={`Chapter ${c.number}: ${c.title}`}
                aria-current={i === index ? "page" : undefined}
                className={`block h-1 rounded-full transition-colors duration-500 hover:bg-paper/60 ${
                  i < index ? "bg-signal/60" : i === index ? "bg-gradient-to-r from-signal to-pulse shadow-[0_0_10px_var(--color-signal)]" : "bg-white/10"
                }`}
              />
            </li>
          ))}
        </ol>
      </nav>

      <header className="mx-auto mt-12 max-w-6xl md:mt-16">
        <SectionLabel index={`Chapter ${chapter.number}`}>{chapter.kicker}</SectionLabel>
        <h1 id="chapter-title" className="display mt-7 max-w-4xl text-[clamp(2.6rem,6.4vw,5.8rem)]">
          <SplitLines lines={[title ?? chapter.title]} onMount />
        </h1>
        {lede && (
          <Reveal delay={0.15} className="mt-7 max-w-2xl text-lg leading-relaxed text-paper-dim md:text-xl">
            {lede}
          </Reveal>
        )}
      </header>

      <div className="mx-auto mt-14 max-w-6xl md:mt-20">{children}</div>

      <footer className="mx-auto mt-24 grid max-w-6xl gap-3 border-t border-line pt-8 md:mt-32 md:grid-cols-2">
        {prev ? (
          <Link href={prev.href} rel="prev" className="glass group rounded-3xl p-6 transition-colors hover:!border-white/25 md:p-8">
            <span className="font-mono text-xs text-muted">← {prev.kicker}</span>
            <span className="mt-2 block text-xl font-semibold tracking-tight group-hover:text-signal md:text-2xl">{prev.label}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={next.href} rel="next" className="glass group rounded-3xl p-6 text-right transition-colors hover:!border-white/25 md:p-8">
            <span className="font-mono text-xs text-signal">{next.kicker} →</span>
            <span className="mt-2 block text-xl font-semibold tracking-tight group-hover:text-signal md:text-2xl">{next.label}</span>
          </Link>
        )}
        <p className="font-mono text-[11px] text-muted md:col-span-2">
          Tip: use ← and → to turn the page.
        </p>
      </footer>
    </article>
  );
}

export function Deeper({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="glass group rounded-3xl">
      <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-3xl p-6 text-lg font-semibold tracking-tight md:p-7">
        <span>
          <span className="mr-3 font-mono text-xs font-normal text-signal">Go deeper</span>
          {title}
        </span>
        <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="space-y-4 px-6 pb-7 leading-relaxed text-paper-dim md:px-7">{children}</div>
    </details>
  );
}

export function SourceLinks({ sources, note }: { sources: { label: string; href: string }[]; note?: string }) {
  return (
    <div>
      <p className="eyebrow">Read more</p>
      <ul className="mt-3 space-y-2">
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer" className="text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal">
              {s.label} ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 text-sm text-muted">{note}</p>}
    </div>
  );
}
