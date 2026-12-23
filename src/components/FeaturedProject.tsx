import type { Featured } from "@/content/profile";
import { Diagram } from "./Diagrams";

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
    <article id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-24 rounded-2xl border border-line bg-card p-6 md:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div className="min-w-0">
          <p className="eyebrow">
            {index !== undefined && <span className="text-teal">{String(index + 1).padStart(2, "0")} · </span>}
            {p.org}
          </p>
          <h3 id={`${p.id}-title`} className="display mt-2 text-2xl md:text-[1.75rem]">
            {p.title}
          </h3>
          <p className="mt-4 border-l-2 border-teal pl-4 text-lg italic text-ink-2">{p.question}</p>
          <p className="mt-4 leading-relaxed text-ink-2">{p.contribution}</p>

          <div className="mt-5 rounded-xl bg-teal-soft p-4">
            <p className="eyebrow text-teal-dark">{p.result.label}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              {p.result.value && <span className="display text-3xl text-teal-dark">{p.result.value}</span>}
              <span className="text-ink">{p.result.text}</span>
            </p>
            {p.result.note && <p className="mt-2 text-sm text-ink-2">{p.result.note}</p>}
          </div>
        </div>

        <figure className="min-w-0 self-start rounded-xl border border-line bg-paper p-4">
          <Diagram kind={p.diagram} />
          <figcaption className="mt-3 text-sm text-muted">{p.diagramNote}</figcaption>
        </figure>
      </div>

      <details className="group mt-6 border-t border-line pt-4">
        <summary className="inline-flex cursor-pointer items-center gap-2 rounded font-medium text-teal hover:text-teal-dark">
          <span className="chev inline-block transition-transform" aria-hidden>
            ›
          </span>
          More on how it works
        </summary>
        <div className="mt-4 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-3 leading-relaxed text-ink-2">
            {p.details.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <p className="eyebrow">Tools</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-ink-2">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Sources</p>
              <ul className="mt-2 space-y-2">
                {p.sources.map((s) => (
                  <li key={s.href}>
                    <ExternalLink href={s.href}>{s.label}</ExternalLink>
                    {s.note && <span className="text-muted"> · {s.note}</span>}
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
