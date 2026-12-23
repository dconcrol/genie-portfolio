"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { chapters, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { chapterHref, locate } from "@/lib/story";

const links = [
  { href: "/#work", label: "Work" },
  { href: chapterHref(chapters[0].slug), label: "Story" },
  { href: "/career/", label: "Career & research" },
];

function TopBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5 md:px-8">
        <Link href="/" className="font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Chung-Cheng (Chris) Chiu
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-[0.95rem] md:flex">
          {links.map((l) => {
            const on = l.href.startsWith("/chapter") ? pathname.startsWith("/chapter") : pathname === l.href;
            return (
              <Link key={l.href} href={l.href} aria-current={on ? "page" : undefined} className={on ? "text-teal" : "text-ink-2 hover:text-teal"}>
                {l.label}
              </Link>
            );
          })}
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="text-ink-2 hover:text-teal">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={asset(person.resumePdf)} download className="rounded-full border border-ink/20 px-3.5 py-1.5 hover:border-teal hover:text-teal">
            Résumé (PDF)
          </a>
        </nav>
        <button
          className="rounded-full border border-ink/20 px-3.5 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-line px-5 pb-5 md:hidden">
          <ul className="divide-y divide-line">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="block py-3 text-lg">
                LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={asset(person.resumePdf)} download className="block py-3 text-lg">
                Résumé (PDF) ↓
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

/** Previous / next chapter bar, plus a progress row of all chapters. */
function ChapterNav({ pathname }: { pathname: string }) {
  const { index, prev, next } = locate(pathname);
  if (index < 0) return null;
  return (
    <nav aria-label="Chapters" className="mx-auto mt-8 max-w-6xl px-5 md:px-8">
      <ol className="flex flex-wrap gap-1.5" aria-label="Story progress">
        {chapters.map((c, i) => (
          <li key={c.slug} className="flex-1">
            <Link
              href={chapterHref(c.slug)}
              aria-current={i === index ? "step" : undefined}
              title={`${i + 1}. ${c.title}`}
              className="block py-2"
            >
              <span className="sr-only">
                Chapter {i + 1}: {c.title}
              </span>
              <span className={`block h-1 rounded-full ${i === index ? "bg-teal" : i < index ? "bg-ink/40" : "bg-ink/12"}`} />
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={chapterHref(prev.slug)} className="group rounded-xl border border-line bg-card p-5 hover:border-teal">
            <span className="eyebrow">← Previous · Chapter {index}</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-teal">{prev.title}</span>
          </Link>
        ) : (
          <Link href="/" className="group rounded-xl border border-line bg-card p-5 hover:border-teal">
            <span className="eyebrow">← Back</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-teal">Home</span>
          </Link>
        )}
        {next ? (
          <Link href={chapterHref(next.slug)} className="group rounded-xl border border-line bg-card p-5 text-right hover:border-teal">
            <span className="eyebrow">Next · Chapter {index + 2} →</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-teal">{next.title}</span>
          </Link>
        ) : (
          <Link href="/career/" className="group rounded-xl border border-line bg-card p-5 text-right hover:border-teal">
            <span className="eyebrow">Next →</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-teal">Career & research</span>
          </Link>
        )}
      </div>
      <p className="mt-3 hidden text-sm text-muted md:block">Tip: use the ← and → keys to turn chapters.</p>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted md:flex-row md:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {person.fullName}
        </p>
        <p>
          <a className="link" href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          {" · "}
          <a className="link" href={`mailto:${person.email}`}>
            {person.email}
          </a>
        </p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const { prev, next } = locate(pathname);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, summary, [contenteditable]")) return;
      if (e.key === "ArrowRight" && next) router.push(chapterHref(next.slug));
      else if (e.key === "ArrowLeft" && prev) router.push(chapterHref(prev.slug));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, router]);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <TopBar />
      <motion.main
        id="content"
        key={pathname}
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>
      <ChapterNav pathname={pathname} />
      <Footer />
    </>
  );
}
