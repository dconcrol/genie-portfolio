import { education, inventions, notes, person, research, roles } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { Tile } from "@/components/ui/Tile";
import { MicButton } from "@/components/ui/MicButton";

export function NotesChapter() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {notes.map((n, i) => (
        <Tile key={n.title} delay={i * 0.08} as="article" className="flex flex-col">
          <p className="font-mono text-xs text-signal">Note {String(i + 1).padStart(2, "0")}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">{n.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-paper-dim">{n.body}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Tools">
            {n.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper-dim">
                {t}
              </li>
            ))}
          </ul>
        </Tile>
      ))}
      <p className="text-sm text-muted md:col-span-2">Internal systems are described schematically; no repositories, screenshots or configurations are public.</p>
    </div>
  );
}

const FROM = 2008;
const TO = 2027;
const pct = (y: number) => ((y - FROM) / (TO - FROM)) * 100;

export function CareerChapter() {
  const main = roles.filter((r) => !r.nested);
  const intern = roles.find((r) => r.nested);
  return (
    <div className="space-y-12">
      <Tile>
        <div className="flex items-center justify-between">
          <p className="eyebrow">Timeline</p>
          <p className="font-mono text-[11px] text-muted">2008 → today</p>
        </div>
        <div className="mt-8 space-y-2" aria-hidden>
          {main.map((r) => (
            <div key={r.org} className="relative h-7 rounded-full bg-white/[0.03]">
              <span
                className="absolute inset-y-0 rounded-full bg-gradient-to-r from-signal via-pulse to-glow"
                style={{ left: `${pct(r.start)}%`, width: `${Math.max(1.5, pct(r.end) - pct(r.start))}%` }}
              />
              {intern && r.org.startsWith("USC") && (
                <span
                  className="absolute inset-y-1.5 rounded-full bg-paper"
                  style={{ left: `${pct(intern.start)}%`, width: `${Math.max(1.2, pct(intern.end) - pct(intern.start))}%` }}
                  title="Google internship"
                />
              )}
              <span
                className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-medium"
                style={pct(r.start) > 55 ? { right: `${100 - pct(r.start) + 1.5}%` } : { left: `calc(${pct(r.end)}% + 10px)` }}
              >
                <span className="md:hidden">{r.short ?? r.org}</span>
                <span className="hidden md:inline">{r.org.replace(" Institute for Creative Technologies", " ICT")}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between font-mono text-[10px] text-muted">
          {Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i).map((y) => (
            <span key={y} className={y % 2 === 0 ? "" : "hidden md:inline"}>
              {String(y).slice(2)}
            </span>
          ))}
        </div>
      </Tile>

      <ol className="border-t border-line">
        {roles.map((r, i) => (
          <Reveal as="li" key={`${r.org}-${r.dates}`} delay={i * 0.04}>
            <div
              className={`grid gap-1 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-8 ${
                r.nested ? "ml-6 border-l border-l-signal/40 pl-5 md:ml-0 md:border-l-0 md:pl-0" : ""
              }`}
            >
              <p className={`font-mono text-sm text-paper-dim md:col-span-3 ${r.nested ? "md:pl-8" : ""}`}>{r.dates}</p>
              <h2 className={`text-2xl font-semibold tracking-tight md:col-span-5 ${r.nested ? "md:pl-8 md:text-xl" : ""}`}>
                {r.nested && <span className="mr-2 text-signal" aria-hidden>↳</span>}
                {r.org}
              </h2>
              <p className="text-paper-dim md:col-span-4">
                {r.title}
                {r.nested && <span className="block text-sm text-muted">During the USC research period</span>}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
      <p className="text-sm text-muted">Official job titles. The headline above them is professional positioning.</p>
    </div>
  );
}

export function ResearchChapter() {
  const groups = [...new Set(research.map((r) => r.group))];
  return (
    <div className="space-y-16">
      {groups.map((g) => (
        <section key={g} aria-labelledby={`g-${g}`}>
          <h2 id={`g-${g}`} className="eyebrow">
            {g}
          </h2>
          <ul className="mt-4 border-t border-line">
            {research
              .filter((r) => r.group === g)
              .map((r) => (
                <li key={r.href} className="border-b border-line">
                  <a href={r.href} target="_blank" rel="noreferrer" className="group grid gap-1 py-5 md:grid-cols-12 md:items-baseline md:gap-8">
                    <span className="text-lg font-semibold tracking-tight transition-colors group-hover:text-signal md:col-span-7 md:text-xl">
                      {r.title} <span aria-hidden className="text-signal">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span className="text-paper-dim md:col-span-5">
                      {r.about}
                      <span className="mt-1 block font-mono text-xs text-muted">{r.venue}</span>
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="inventions">
        <h2 id="inventions" className="eyebrow">
          Selected inventions
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {inventions.map((p, i) => (
            <Tile as="li" key={p.id} delay={i * 0.06} className="!p-6">
              <a href={p.href} target="_blank" rel="noreferrer" className="group block">
                <span className="font-mono text-xs text-signal">{p.kind}</span>
                <span className="mt-3 block text-xl font-semibold tracking-tight group-hover:text-signal">{p.title}</span>
                <span className="mt-2 block font-mono text-xs text-paper-dim">
                  {p.id} ↗<span className="sr-only"> (opens in a new tab)</span>
                </span>
                {p.note && <span className="mt-1 block text-xs text-paper-dim">{p.note}</span>}
              </a>
            </Tile>
          ))}
        </ul>
      </section>
      <p className="text-sm text-muted">
        Projects described in earlier chapters (BEST-RQ, the Universal Speech Model, Gemini and streaming synthesis) are not repeated here.
      </p>
    </div>
  );
}

export function EducationChapter() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {education.map((e, i) => (
        <Tile as="li" key={e.school} delay={i * 0.08} className="flex flex-col">
          <h2 className="display text-[clamp(1.9rem,3vw,2.6rem)]">{e.degree}</h2>
          <p className="mt-3 text-lg text-paper">{e.school}</p>
          {e.body && <p className="mt-4 leading-relaxed text-paper-dim">{e.body}</p>}
          <ul className="mt-8 space-y-2 border-t border-line pt-5 text-sm md:mt-auto">
            {e.links.map((l) => (
              <li key={l.href} className="pt-1">
                <a href={l.href} target="_blank" rel="noreferrer" className="text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal">
                  {l.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Tile>
      ))}
    </ol>
  );
}

export function ContactChapter() {
  return (
    <div className="flex flex-col items-start gap-10">
      <Reveal className="flex flex-wrap items-center gap-3">
        <a
          href={person.linkedin}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgba(103,232,249,0.6)] transition-transform duration-500 hover:scale-[1.03]"
        >
          {person.linkedinLabel} <span className="transition-transform group-hover:translate-x-1">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <MicButton />
      </Reveal>
      <p className="max-w-xl text-paper-dim">The quickest way to reach me is a message on LinkedIn.</p>
    </div>
  );
}
