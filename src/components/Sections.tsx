import { education, experience, notes, person, principles, research, skills, type Research, type Role } from "@/content/profile";
import { asset } from "@/lib/asset";
import { ExternalLink } from "./FeaturedProject";

export function SectionHeading({ eyebrow, title, id, children }: { eyebrow: string; title: string; id: string; children?: React.ReactNode }) {
  return (
    <header className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-2 text-3xl md:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-3 text-lg leading-relaxed text-ink-2">{children}</div>}
    </header>
  );
}

export function Notes() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {notes.map((n) => (
        <li key={n.title} className="rounded-2xl border border-line bg-card p-6">
          <h3 className="text-lg font-semibold">{n.title}</h3>
          <p className="mt-2 leading-relaxed text-ink-2">{n.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function Principles() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {principles.map((p) => (
        <li key={p.title} className="border-t-2 border-teal pt-4">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="mt-1.5 leading-relaxed text-ink-2">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {skills.map((s) => (
        <div key={s.stage} className="grid gap-2 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
          <dt>
            <span className="eyebrow text-teal">
              {s.stage} · {s.verb}
            </span>
            <span className="mt-0.5 block font-semibold">{s.title}</span>
          </dt>
          <dd className="leading-relaxed text-ink-2">{s.items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}

function RoleRow({ role, nested }: { role: Role; nested?: Role[] }) {
  return (
    <li className="relative pl-6">
      <span className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full border-2 border-teal bg-paper" aria-hidden />
      <p className="font-mono text-sm text-muted">
        {role.start} – {role.end}
      </p>
      <h3 className="mt-0.5 font-semibold">
        {role.title} · {role.company}
        {role.team && <span className="font-normal text-ink-2"> ({role.team})</span>}
      </h3>
      <p className="text-sm text-muted">
        {role.location} · {role.mode}
      </p>
      <p className="mt-1.5 max-w-3xl leading-relaxed text-ink-2">{role.summary}</p>
      {nested && nested.length > 0 && (
        <ul className="mt-4 space-y-4 border-l border-dashed border-line pl-5">
          {nested.map((n) => (
            <li key={n.title + n.start}>
              <p className="font-mono text-sm text-muted">
                {n.start} – {n.end} · within the Ph.D. period
              </p>
              <h4 className="mt-0.5 font-semibold">
                {n.title} · {n.company}
              </h4>
              <p className="text-sm text-muted">
                {n.location} · {n.mode}
              </p>
              <p className="mt-1.5 max-w-3xl leading-relaxed text-ink-2">{n.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** Compact employment timeline; the 2013 internship sits inside the USC period. */
export function Timeline() {
  const [apple, deepmind, google, usc, intern, sinica] = experience;
  return (
    <ol className="space-y-8 border-l border-line pl-0 [&>li]:-ml-[5px]">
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
    <section aria-label={`${role.title} at ${role.company}`} className="rounded-2xl border border-line bg-card p-6 md:p-8">
      <p className="font-mono text-sm text-muted">
        {role.start} – {role.end} · {role.location}
      </p>
      <h3 className="display mt-1 text-2xl">
        {role.title} · {role.company}
        {role.team && <span className="font-normal text-ink-2"> ({role.team})</span>}
      </h3>
      <p className="mt-3 text-lg leading-relaxed text-ink-2">{role.summary}</p>
      <ul className="mt-4 space-y-2.5">
        {shown.map((h) => (
          <li key={h} className="flex gap-3 leading-relaxed text-ink-2">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
            {h}
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <details className="mt-3">
          <summary className="inline-flex items-center gap-2 rounded font-medium text-teal hover:text-teal-dark">
            <span className="chev inline-block transition-transform" aria-hidden>
              ›
            </span>
            {rest.length} more from this role
          </summary>
          <ul className="mt-3 space-y-2.5">
            {rest.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed text-ink-2">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </details>
      )}
      <p className="mt-5 text-sm text-muted">{role.stack.join(" · ")}</p>
    </section>
  );
}

export function ResearchList({ items = research }: { items?: Research[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((r) => (
        <li key={r.href} className="grid gap-1 py-3.5 md:grid-cols-[10rem_1fr] md:gap-6">
          <span className="eyebrow pt-1">{r.kind}</span>
          <span>
            <ExternalLink href={r.href} className="link font-medium">
              {r.title}
            </ExternalLink>
            <span className="block text-sm text-muted">{r.where}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function EducationList({ indices }: { indices?: number[] }) {
  const list = indices ? indices.map((i) => education[i]) : education;
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {list.map((e) => (
        <li key={e.school} className="rounded-2xl border border-line bg-card p-6">
          <p className="font-mono text-sm text-muted">{e.years}</p>
          <h3 className="mt-1 font-semibold">
            {e.degree}, {e.field}
          </h3>
          <p className="text-ink-2">{e.school}</p>
          <p className="text-sm text-muted">{e.place}</p>
          {e.detail && <p className="mt-2 leading-relaxed text-ink-2">{e.detail}</p>}
          {e.links.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm">
              {e.links.map((l) => (
                <li key={l.href}>
                  <ExternalLink href={l.href}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Contact({ headingId = "contact-title" }: { headingId?: string }) {
  return (
    <section id="contact" aria-labelledby={headingId} className="scroll-mt-24 rounded-2xl bg-ink p-8 text-paper md:p-12">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-paper/70">Contact</p>
      <h2 id={headingId} className="display mt-2 text-3xl md:text-4xl">
        Let’s talk about foundation-model infrastructure.
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-paper/85">
        {person.availability} — Principal AI/ML and software engineering roles in foundation models, distributed systems,
        evaluation, and speech and audio. Based in {person.location}.
      </p>
      <ul className="mt-6 flex flex-wrap gap-3">
        <li>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full bg-paper px-5 py-2.5 font-medium text-ink hover:bg-teal-soft"
          >
            Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={`mailto:${person.email}`} className="inline-block rounded-full border border-paper/40 px-5 py-2.5 font-medium hover:border-paper">
            {person.email}
          </a>
        </li>
        <li>
          <a href={asset(person.resumePdf)} download className="inline-block rounded-full border border-paper/40 px-5 py-2.5 font-medium hover:border-paper">
            Download résumé (PDF)
          </a>
        </li>
      </ul>
    </section>
  );
}
