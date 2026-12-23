"use client";

import { useState } from "react";
import { person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { Reveal, SectionLabel, SplitLines } from "@/components/ui/Reveal";
import { Tile } from "@/components/ui/Tile";
import { MicButton } from "@/components/ui/MicButton";

/** Email, copy, résumé downloads and the microphone toggle. */
export function ContactActions({ center = true }: { center?: boolean }) {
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

  return (
    <>
      <Reveal delay={0.2} className={`mt-10 flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
        <a
          href={`mailto:${person.email}`}
          data-cursor="Write"
          className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgba(103,232,249,0.6)] transition-transform duration-500 hover:scale-[1.03]"
        >
          Email me <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>
        <button onClick={copy} className="glass rounded-full px-6 py-4 text-sm font-medium transition-colors hover:!border-white/25" aria-live="polite">
          {copied ? "Copied ✓" : "Copy email"}
        </button>
        <a href={asset(person.resumePdf)} download className="glass rounded-full px-6 py-4 text-sm font-medium transition-colors hover:!border-white/25">
          Résumé · PDF ↓
        </a>
        <a href={asset(person.resumeDocx)} download className="px-2 text-sm text-paper-dim underline decoration-paper/30 underline-offset-4 hover:text-paper">
          or DOCX
        </a>
      </Reveal>
      <Reveal delay={0.25} className="mt-6">
        <MicButton />
      </Reveal>
    </>
  );
}

export function ContactChannels() {
  const channels = [
    { k: "Email", v: person.email, href: `mailto:${person.email}` },
    { k: "LinkedIn", v: person.linkedinLabel, href: person.linkedin, external: true },
    { k: "Phone", v: person.phone, href: `tel:${person.phoneHref}` },
    { k: "Location", v: person.location },
  ];
  return (
    <dl className="mx-auto mt-20 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {channels.map((c, i) => (
        <Tile key={c.k} delay={i * 0.05} className="!p-6">
          <dt className="eyebrow">{c.k}</dt>
          <dd className="mt-3 break-words text-lg">
            {c.href ? (
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})} className="transition-colors hover:text-signal">
                {c.v}
                {c.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            ) : (
              c.v
            )}
          </dd>
        </Tile>
      ))}
    </dl>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-28 flex max-w-6xl flex-col gap-2 border-t border-line pb-28 pt-6 text-sm text-muted md:flex-row md:justify-between">
      <p>
        © {new Date().getFullYear()} {person.name}. {person.role}.
      </p>
      <p>Every fact on this site comes from my résumé.</p>
    </footer>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 pb-8 pt-28 md:px-10 md:pt-44" aria-labelledby="contact-title">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <SectionLabel index="06">Contact</SectionLabel>
        <p className="mt-8 inline-flex items-center gap-2 text-sm text-signal">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-signal" style={{ animation: "ping-soft 2s ease-out infinite" }} />
            <span className="relative h-2 w-2 rounded-full bg-signal" />
          </span>
          {person.availability}
        </p>
        <h2 id="contact-title" className="display mt-6 text-[clamp(3.2rem,9vw,9rem)]">
          <SplitLines lines={["Let’s build what", <span key="a" className="text-spectral">listens next.</span>]} />
        </h2>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-paper-dim">
            I’m open to new opportunities in AI/ML engineering and technical leadership — foundation models, speech and audio,
            evaluation and ML infrastructure. Email is the fastest way to reach me.
          </p>
        </Reveal>
        <ContactActions />
      </div>
      <ContactChannels />
      <Footer />
    </section>
  );
}
