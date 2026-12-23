"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { about, chapters, education, experience, person, projects, type Chapter, type Project, type Role } from "@/content/profile";
import { Card, CaseModal } from "@/components/sections/Work";
import { SignalChain } from "@/components/sections/Expertise";
import { ContactActions, ContactChannels, Footer } from "@/components/sections/Contact";
import { Reveal } from "@/components/ui/Reveal";
import { Tile } from "@/components/ui/Tile";
import { StoryLink } from "./StoryLink";

const ease = [0.16, 1, 0.3, 1] as const;

function Heading({ children }: { children: string }) {
  return (
    <Reveal>
      <h2 className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-signal" />
        {children}
      </h2>
    </Reveal>
  );
}

function Header({ chapter, number, center }: { chapter: Chapter; number: string; center: boolean }) {
  const reduce = useReducedMotion();
  const words = chapter.title.split(" ");
  const last = words.pop();
  const enter = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease, delay: d },
  });

  return (
    <header
      className={`relative flex min-h-[100svh] flex-col px-5 pb-28 md:px-10 ${
        center ? "items-center justify-center pt-28 text-center" : "justify-end pt-[46svh] md:justify-center md:pt-28"
      }`}
    >
      {!center && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_60%,rgba(5,6,10,0.8),transparent_60%)]" />
      )}
      <div className={`relative ${center ? "max-w-4xl" : "max-w-3xl"}`}>
        <motion.p {...enter(0.25)} className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
          <span className="glass rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Chapter {number}
          </span>
          <span className="font-mono text-xs text-paper-dim">
            {chapter.place} · {chapter.years}
          </span>
        </motion.p>
        <h1 className="display mt-7 text-[clamp(3rem,8vw,7.5rem)]">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.3, ease, delay: 0.35 }}
            >
              {words.join(" ")} <span className="text-spectral">{last}</span>
            </motion.span>
          </span>
        </h1>
        <motion.p {...enter(0.6)} className={`mt-6 max-w-2xl text-lg leading-relaxed text-paper-dim md:text-xl ${center ? "mx-auto" : ""}`}>
          {chapter.lede}
        </motion.p>
        {chapter.metric && (
          <motion.p {...enter(0.8)} className="glass mt-8 inline-flex items-baseline gap-4 rounded-2xl px-5 py-4">
            <span className="display text-spectral text-4xl md:text-5xl">{chapter.metric.value}</span>
            <span className="max-w-[16rem] text-left text-sm text-paper-dim">{chapter.metric.label}</span>
          </motion.p>
        )}
      </div>
      <motion.span
        {...enter(1.1)}
        aria-hidden
        className="eyebrow absolute bottom-24 left-1/2 hidden -translate-x-1/2 items-center gap-3 !text-[0.62rem] md:flex"
      >
        Scroll to read
        <span className="relative h-8 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-signal" style={{ animation: "drop 1.8s ease-in-out infinite" }} />
        </span>
      </motion.span>
    </header>
  );
}

function Schools({ indices }: { indices: number[] }) {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <Heading>Studies</Heading>
      <ol className="mt-8 grid gap-4 md:grid-cols-2">
        {indices.map((i, n) => {
          const e = education[i];
          return (
            <Tile as="li" key={e.school} delay={n * 0.08}>
              <p className="font-mono text-xs text-signal">{e.years}</p>
              <h3 className="display mt-6 text-[clamp(2rem,3.4vw,3rem)]">{e.degree}</h3>
              <p className="mt-2 text-lg text-paper">{e.field}</p>
              <p className="mt-6 border-t border-line pt-4 text-paper-dim">
                {e.school} · {e.place}
              </p>
            </Tile>
          );
        })}
      </ol>
    </section>
  );
}

function RoleScene({ role }: { role: Role }) {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-label={`${role.title}, ${role.company}`}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <Reveal>
              <p className="font-mono text-xs text-signal">
                {role.start} — {role.end}
              </p>
              <h2 className="display mt-4 text-[clamp(2.4rem,4.5vw,4.2rem)]">{role.company}</h2>
              <p className="mt-3 text-xl text-paper">{role.title}</p>
              <p className="mt-1 text-sm text-muted">
                {role.location} · {role.mode}
                {role.team ? ` · ${role.team}` : ""}
              </p>
              <p className="mt-6 text-lg leading-relaxed text-paper-dim">{role.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Key technologies">
                {role.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-paper-dim">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
        <ol className="space-y-3 md:col-span-7">
          {role.highlights.map((h, i) => (
            <Reveal as="li" key={h} delay={0.05}>
              <div className="glass grid grid-cols-[2.25rem_1fr] gap-3 rounded-2xl p-5 md:p-6">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <p className="leading-relaxed text-paper">{h}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CaseFiles({ ids }: { ids: string[] }) {
  const [open, setOpen] = useState<Project | null>(null);
  const list = ids.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => !!p);
  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <Heading>{list.length > 1 ? "Case files from this chapter" : "Case file from this chapter"}</Heading>
      <ul className={`mt-8 grid gap-4 ${list.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : "max-w-xl"}`}>
        {list.map((p) => (
          <Card key={p.id} project={p} index={projects.indexOf(p)} onOpen={() => setOpen(p)} />
        ))}
      </ul>
      <AnimatePresence>{open && <CaseModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function Craft() {
  return (
    <>
      <section className="px-5 py-16 md:px-10 md:py-24">
        <Heading>Principles</Heading>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {about.principles.map((p, i) => (
            <Tile as="li" key={p.title} delay={i * 0.08}>
              <p className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-paper-dim">{p.body}</p>
            </Tile>
          ))}
        </ol>
      </section>
      <section className="overflow-hidden px-5 py-16 md:px-10 md:py-24">
        <Heading>The signal chain</Heading>
        <SignalChain />
      </section>
    </>
  );
}

function Epilogue() {
  return (
    <section className="px-5 pb-10 md:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 text-sm text-signal">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-signal" style={{ animation: "ping-soft 2s ease-out infinite" }} />
            <span className="relative h-2 w-2 rounded-full bg-signal" />
          </span>
          {person.availability} · Email is the fastest way to reach me.
        </p>
        <ContactActions />
      </div>
      <ContactChannels />
    </section>
  );
}

function NextChapter({ index }: { index: number }) {
  const next = chapters[index + 1];
  if (!next) {
    return (
      <section className="px-5 pt-16 md:px-10">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          <StoryLink href="/" className="glass rounded-full px-6 py-4 text-sm font-medium hover:!border-white/25">
            ↺ Back to the prologue
          </StoryLink>
          <StoryLink href="/summary/" className="glass rounded-full px-6 py-4 text-sm font-medium hover:!border-white/25">
            Résumé at a glance
          </StoryLink>
        </div>
        <Footer />
      </section>
    );
  }
  return (
    <section className="px-5 pb-36 pt-16 md:px-10 md:pt-24">
      <Reveal>
        <StoryLink
          href={`/chapter/${next.slug}/`}
          data-cursor="Next"
          className="glass spotlight group block overflow-hidden rounded-[2rem] p-8 transition-colors hover:!border-white/20 md:p-14"
        >
          <p className="eyebrow">Next · Chapter {String(index + 2).padStart(2, "0")}</p>
          <p className="display mt-6 text-[clamp(2.6rem,7vw,6.5rem)] transition-colors duration-500 group-hover:text-signal">
            {next.title} <span className="inline-block transition-transform duration-500 group-hover:translate-x-3">→</span>
          </p>
          <p className="mt-4 font-mono text-xs text-paper-dim">
            {next.place} · {next.years}
          </p>
        </StoryLink>
      </Reveal>
    </section>
  );
}

export function ChapterView({ slug }: { slug: string }) {
  const index = chapters.findIndex((c) => c.slug === slug);
  const chapter = chapters[index];
  const number = String(index + 1).padStart(2, "0");
  const kind = chapter.kind ?? "story";

  return (
    <article>
      <Header chapter={chapter} number={number} center={kind === "epilogue"} />
      {chapter.schools && <Schools indices={chapter.schools} />}
      {chapter.roles?.map((r) => <RoleScene key={r} role={experience[r]} />)}
      {chapter.projects && <CaseFiles ids={chapter.projects} />}
      {kind === "craft" && <Craft />}
      {kind === "epilogue" && <Epilogue />}
      <NextChapter index={index} />
    </article>
  );
}
