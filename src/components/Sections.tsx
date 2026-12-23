import { education, experience, notes, person, principles, research, skills, type Research, type Role } from "@/content/profile";
import { asset } from "@/lib/asset";
import { ExternalLink } from "./FeaturedProject";
import { Reveal, RiseText } from "./Motion";

export function SectionHeading({ eyebrow, title, id, children }: { eyebrow: string; title: string; id: string; children?: React.ReactNode }) {
  return (
    <header className="max-w-4xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mega mt-3 text-5xl md:text-7xl">
        <RiseText text={title} />
      </h2>
      {children && (
        <Reveal y={24}>
          <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{children}</div>
        </Reveal>
      )}
    </header>
  );
}

export function Notes() {
  return (
    <ul className="grid gap-10 md:grid-cols-2 md:gap-14">
      {notes.map((n, i) => (
        <li key={n.title}>
          <Reveal delay={i * 0.1}>
            <div className="border-t-2 border-ink pt-5">
              <p className="font-mono text-sm text-accent">N.{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-2 text-3xl">{n.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-2">{n.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Principles() {
  return (
    <ul className="grid gap-10 md:grid-cols-3">
      {principles.map((p, i) => (
        <li key={p.title}>
          <Reveal delay={i * 0.08}>
            <p className="mega outline-text text-7xl">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mt-4 text-2xl">{p.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-ink-2">{p.body}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  return (
    <dl className="border-t-2 border-ink">
      {skills.map((s) => (
        <div key={s.stage} className="group grid gap-2 border-b border-line py-6 transition-colors md:grid-cols-[minmax(0,22rem)_1fr] md:gap-10">
          <dt>
            <span className="font-mono text-sm text-accent">{s.stage}</span>
            <span className="mega block text-4xl transition-colors group-hover:text-accent md:text-5xl">{s.verb}</span>
            <span className="mt-1 block font-medium text-muted">{s.title}</span>
          </dt>
          <dd className="self-center text-lg leading-relaxed text-ink-2">{s.items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}

function RoleRow({ role, nested }: { role: Role; nested?: Role[] }) {
  return (
    <li className="grid gap-3 border-b border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10">
      <p className="font-mono text-sm text-muted md:pt-2">
        {role.start} – {role.end}
      </p>
      <div>
        <h3 className="display text-2xl md:text-3xl">
          {role.company}
          {role.team && <span className="text-muted"> · {role.team}</span>}
        </h3>
        <p className="mt-1 font-medium">{role.title}</p>
        <p className="text-sm text-muted">
          {role.location} · {role.mode}
        </p>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-2">{role.summary}</p>
        {nested && nested.length > 0 && (
          <ul className="mt-6 space-y-4 border-l-2 border-accent pl-5">
            {nested.map((n) => (
              <li key={n.title + n.start}>
                <p className="font-mono text-sm text-muted">
                  {n.start} – {n.end} · during the Ph.D.
                </p>
                <h4 className="mt-1 text-xl font-semibold">
                  {n.company} · {n.title}
                </h4>
                <p className="text-sm text-muted">
                  {n.location} · {n.mode}
                </p>
                <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">{n.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

/** Compact employment timeline; the 2013 internship sits inside the USC period. */
export function Timeline() {
  const [apple, deepmind, google, usc, intern, sinica] = experience;
  return (
    <ol className="border-t-2 border-ink">
      <RoleRow role={apple} />
      <RoleRow role={deepmind} />
      <RoleRow role={google} />
      <RoleRow role={usc} nested={[intern]} />
      <RoleRow role={sinica} />
    </ol>
  );
}

/** Story beats for a chapter: role summary plus résumé highlights, collapsed after the first few. */
export function RoleStory({ role }: { role: Role }) {
  const shown = role.highlights.slice(0, 3);
  const rest = role.highlights.slice(3);
  return (
    <section aria-label={`${role.title} at ${role.company}`} className="border-t-2 border-ink pt-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14">
        <Reveal>
          <p className="font-mono text-sm text-muted">
            {role.start} – {role.end}
          </p>
          <h3 className="mega mt-2 text-4xl md:text-5xl">{role.company}</h3>
          <p className="mt-2 text-lg font-medium">
            {role.title}
            {role.team && <span className="text-muted"> · {role.team}</span>}
          </p>
          <p className="text-sm text-muted">{role.location}</p>
          <p className="mt-5 text-sm text-muted">{role.stack.join(" · ")}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl leading-relaxed md:text-2xl">{role.summary}</p>
          <ol className="mt-6 space-y-4">
            {shown.map((h, i) => (
              <li key={h} className="grid grid-cols-[2rem_1fr] gap-2 text-lg leading-relaxed text-ink-2">
                <span className="font-mono text-sm leading-[1.9] text-accent">{String(i + 1).padStart(2, "0")}</span>
                {h}
              </li>
            ))}
          </ol>
          {rest.length > 0 && (
            <details className="mt-4 border-t border-line">
              <summary className="flex items-center justify-between py-4 font-semibold hover:text-accent">
                {rest.length} more from this role
                <span className="chev inline-block text-2xl font-light leading-none transition-transform duration-300" aria-hidden>
                  +
                </span>
              </summary>
              <ol className="space-y-4 pb-2" start={4}>
                {rest.map((h, i) => (
                  <li key={h} className="grid grid-cols-[2rem_1fr] gap-2 text-lg leading-relaxed text-ink-2">
                    <span className="font-mono text-sm leading-[1.9] text-muted">{String(i + 4).padStart(2, "0")}</span>
                    {h}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function ResearchList({ items = research }: { items?: Research[] }) {
  return (
    <ul className="border-t-2 border-ink">
      {items.map((r) => (
        <li key={r.href} className="border-b border-line">
          <a
            href={r.href}
            target="_blank"
            rel="noreferrer"
            className="group grid gap-1 py-5 transition-colors hover:bg-card md:grid-cols-[11rem_1fr_auto] md:items-center md:gap-6 md:px-3"
          >
            <span className="eyebrow">{r.kind}</span>
            <span>
              <span className="block text-lg font-semibold leading-snug transition-colors group-hover:text-accent md:text-xl">{r.title}</span>
              <span className="block text-sm text-muted">{r.where}</span>
            </span>
            <span aria-hidden className="hidden text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent md:block">
              ↗
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function EducationList({ indices }: { indices?: number[] }) {
  const list = indices ? indices.map((i) => education[i]) : education;
  return (
    <ul className={`grid gap-10 ${list.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {list.map((e, i) => (
        <li key={e.school}>
          <Reveal delay={i * 0.08}>
            <div className="border-t-2 border-ink pt-5">
              <p className="font-mono text-sm text-muted">{e.years}</p>
              <p className="mega mt-2 text-6xl text-accent">{e.degree}</p>
              <h3 className="mt-3 text-xl font-semibold">{e.field}</h3>
              <p className="text-lg text-ink-2">{e.school}</p>
              <p className="text-sm text-muted">{e.place}</p>
              {e.detail && <p className="mt-3 leading-relaxed text-ink-2">{e.detail}</p>}
              {e.links.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm">
                  {e.links.map((l) => (
                    <li key={l.href}>
                      <ExternalLink href={l.href}>{l.label}</ExternalLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** Full-bleed black contact block with oversized type. */
export function Contact({ headingId = "contact-title" }: { headingId?: string }) {
  return (
    <section id="contact" aria-labelledby={headingId} className="scroll-mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-[90rem] px-5 py-20 md:px-8 md:py-32">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-paper/60">Contact · {person.availability}</p>
        <h2 id={headingId} className="mega mt-4 text-[18vw] md:text-[11rem]">
          <RiseText text="Let’s talk." />
        </h2>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-paper/80">
          Principal AI/ML and software engineering roles in foundation models, distributed systems, evaluation, and speech and
          audio. Based in {person.location}.
        </p>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <a
            href={`mailto:${person.email}`}
            className="display break-all text-2xl underline decoration-accent decoration-4 underline-offset-8 transition-colors hover:text-accent md:text-4xl"
          >
            {person.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <a
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-paper hover:text-ink"
            >
              Connect on LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={asset(person.resumePdf)}
              download
              className="rounded-full border-2 border-paper/50 px-6 py-3 font-semibold transition-colors hover:border-paper"
            >
              Résumé (PDF) ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
