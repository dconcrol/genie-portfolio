"use client";

import { useState } from "react";
import { person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { scrollToId } from "@/lib/scroll";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";
import { VoiceWave } from "@/components/visual/VoiceWave";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const channels = [
    { k: "Email", v: person.email, href: `mailto:${person.email}` },
    { k: "LinkedIn", v: person.linkedinLabel, href: person.linkedin, external: true },
    { k: "Phone", v: person.phone, href: `tel:${person.phoneHref}` },
    { k: "Location", v: person.location },
  ];

  return (
    <section id="contact" className="relative overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pt-44" aria-labelledby="contact-title">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="07">Contact</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <p className="eyebrow inline-flex items-center gap-2 !text-amber">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" /> {person.availability}
          </p>
          <h2 id="contact-title" className="display mt-6 text-[clamp(3.4rem,9vw,9.5rem)]">
            <SplitLines lines={["Let’s build what", <em key="e" className="text-amber">listens next.</em>]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg text-paper-dim">
              I’m open to new opportunities in AI/ML engineering and technical leadership — foundation models, speech and
              audio, evaluation and ML infrastructure. Email is the fastest way to reach me.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${person.email}`}
              data-cursor="Write"
              className="group inline-flex items-center gap-3 rounded-full bg-amber px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-transform duration-500 hover:scale-[1.03]"
            >
              Email me <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <button
              onClick={copy}
              className="rounded-full border border-paper/25 px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:border-paper"
              aria-live="polite"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
            <a
              href={asset(person.resumePdf)}
              download
              className="rounded-full border border-paper/25 px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:border-paper"
            >
              Résumé · PDF ↓
            </a>
            <a href={asset(person.resumeDocx)} download className="px-2 text-sm text-paper-dim underline decoration-paper/30 underline-offset-4 hover:text-paper">
              or DOCX
            </a>
          </Reveal>

          <dl className="mt-20 grid border-t border-line sm:grid-cols-2">
            {channels.map((c, i) => (
              <div key={c.k} className={`border-b border-line py-6 ${i % 2 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}>
                <dt className="eyebrow !text-[0.64rem]">{c.k}</dt>
                <dd className="mt-2 text-lg">
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="transition-colors hover:text-amber"
                    >
                      {c.v}
                      {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  ) : (
                    c.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="pointer-events-none relative -mx-5 mt-24 h-40 md:-mx-10 md:h-56">
        <VoiceWave className="absolute inset-0 h-full w-full" gain={0.7} layers={4} />
      </div>

      <footer className="flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {person.name}. {person.role}.</p>
        <button onClick={() => scrollToId("top")} className="eyebrow self-start hover:text-paper md:self-auto">
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}
