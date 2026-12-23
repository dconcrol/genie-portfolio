import type { Featured } from "@/content/profile";
import { Diagram } from "./Diagrams";
import { Reveal, RiseText } from "./Motion";

export function ExternalLink({ href, children, className = "link" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function FeaturedProject({ project, index }: { project: Featured; index?: number }) {
  const p = project;
  return (
    <article id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-24 border-t-2 border-ink pt-8 md:pt-10">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="eyebrow">
            {index !== undefined && <span className="font-semibold text-accent">Project {String(index + 1).padStart(2, "0")} · </span>}
            {p.org}
          </p>
          <h3 id={`${p.id}-title`} className="mega mt-3 max-w-4xl text-4xl md:text-6xl">
            <RiseText text={p.title} />
          </h3>
        </div>
        {index !== undefined && (
          <span aria-hidden className="mega outline-text hidden shrink-0 text-8xl md:block lg:text-9xl">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <Reveal>
        <p className="mt-6 flex max-w-3xl gap-3 text-xl font-medium md:text-2xl">
          <span className="font-mono text-accent" aria-hidden>
            Q.
          </span>
          <span>{p.question}</span>
        </p>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <Reveal className="min-w-0">
          <p className="eyebrow">What I did</p>
          <p className="mt-3 text-lg leading-relaxed text-ink-2">{p.contribution}</p>

          <div className="mt-8 border-t border-line pt-6">
            <p className="eyebrow">{p.result.label}</p>
            {p.result.value && <p className="mega mt-2 text-6xl text-accent md:text-7xl">{p.result.value}</p>}
            <p className="mt-3 text-lg font-medium">{p.result.text}</p>
            {p.result.note && <p className="mt-2 text-sm text-muted">{p.result.note}</p>}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <figure className="rounded-2xl bg-card p-5 md:p-7">
            <Diagram kind={p.diagram} />
            <figcaption className="mt-4 border-t border-line pt-3 text-sm text-muted">{p.diagramNote}</figcaption>
          </figure>
        </Reveal>
      </div>

      <details className="group mt-10 border-y border-line">
        <summary className="flex items-center justify-between gap-4 py-5 text-lg font-semibold transition-colors hover:text-accent">
          How it works, tools & sources
          <span className="chev inline-block text-3xl font-light leading-none transition-transform duration-300" aria-hidden>
            +
          </span>
        </summary>
        <div className="grid gap-8 pb-8 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed text-ink-2">
            {p.details.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Tools</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border-2 border-ink px-3 py-0.5 text-sm font-medium">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Sources</p>
              <ul className="mt-3 space-y-3">
                {p.sources.map((s) => (
                  <li key={s.href}>
                    <ExternalLink href={s.href}>{s.label}</ExternalLink>
                    {s.note && <span className="text-sm text-muted"> · {s.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </details>
    </article>
  );
}
