"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { chapters, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { chapterHref, locate } from "@/lib/story";

const EASE = [0.76, 0, 0.24, 1] as const;

const links = [
  { href: "/#work", label: "Work" },
  { href: chapterHref(chapters[0].slug), label: "Story" },
  { href: "/career/", label: "Career" },
];

function isActive(href: string, pathname: string) {
  if (href.startsWith("/chapter")) return pathname.startsWith("/chapter");
  return pathname === href;
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const items = [
    ...links.map((l) => ({ ...l, external: false })),
    { href: person.linkedin, label: "LinkedIn", external: true },
  ];
  return (
    <motion.div
      id="mobile-menu"
      className="fixed inset-0 z-40 flex flex-col bg-ink px-5 pb-10 pt-24 text-paper md:hidden"
      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={reduce ? undefined : { clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <nav aria-label="Primary">
        <ul className="space-y-1">
          {items.map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <motion.div
                initial={reduce ? false : { y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noreferrer" onClick={onClose} className="mega block py-1 text-6xl">
                    {l.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={l.href} onClick={onClose} className="mega block py-1 text-6xl">
                    {l.label}
                  </Link>
                )}
              </motion.div>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto space-y-2 text-lg">
        <a href={asset(person.resumePdf)} download className="block underline decoration-accent decoration-2 underline-offset-4">
          Download résumé (PDF)
        </a>
        <a href={`mailto:${person.email}`} className="block text-paper/75">
          {person.email}
        </a>
      </div>
    </motion.div>
  );
}

function TopBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`sticky top-0 z-50 border-b ${open ? "border-transparent bg-ink text-paper" : "border-line bg-paper/85 backdrop-blur-md"}`}>
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-5 py-4 md:px-8">
          <Link href="/" className="group flex items-baseline gap-3" onClick={() => setOpen(false)}>
            <span className="text-lg font-bold tracking-tight">Chris Chiu</span>
            <span className={`hidden font-mono text-xs uppercase tracking-widest sm:inline ${open ? "text-paper/60" : "text-muted"}`}>
              Principal AI/ML Engineer
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {links.map((l) => {
              const on = isActive(l.href, pathname);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative font-medium after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 ${on ? "after:w-full" : "after:w-0 hover:after:w-full"}`}
                >
                  {l.label}
                </Link>
              );
            })}
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="font-medium hover:text-accent">
              LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={asset(person.resumePdf)} download className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-accent">
              Résumé ↓
            </a>
          </nav>
          <button
            className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold md:hidden ${open ? "border-paper" : "border-ink"}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" style={{ scaleX: scrollYProgress }} />;
}

/** Progress row plus a giant link to the next chapter. */
function ChapterNav({ pathname }: { pathname: string }) {
  const { index, prev, next } = locate(pathname);
  if (index < 0) return null;
  const target = next ? { href: chapterHref(next.slug), eyebrow: `Next · Chapter ${index + 2}`, title: next.title } : { href: "/career/", eyebrow: "Next", title: "Career & research" };
  return (
    <nav aria-label="Chapters" className="mx-auto my-24 max-w-[90rem] px-5 md:px-8">
      <ol className="flex gap-1.5">
        {chapters.map((c, i) => (
          <li key={c.slug} className="flex-1">
            <Link href={chapterHref(c.slug)} aria-current={i === index ? "step" : undefined} title={`${i + 1}. ${c.title}`} className="group block py-3">
              <span className="sr-only">
                Chapter {i + 1}: {c.title}
              </span>
              <span className={`block h-1.5 transition-colors ${i === index ? "bg-accent" : i < index ? "bg-ink" : "bg-line group-hover:bg-ink/30"}`} />
            </Link>
          </li>
        ))}
      </ol>
      <Link href={target.href} className="group mt-6 block border-t-2 border-ink pt-8">
        <span className="eyebrow">{target.eyebrow} →</span>
        <span className="mega mt-3 flex items-end justify-between gap-4 text-[9vw] transition-colors group-hover:text-accent sm:text-6xl md:text-8xl">
          <span className="min-w-0">{target.title}</span>
          <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-3">
            →
          </span>
        </span>
      </Link>
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm text-muted">
        {prev ? (
          <Link href={chapterHref(prev.slug)} className="font-medium hover:text-accent">
            ← Chapter {index}: {prev.title}
          </Link>
        ) : (
          <Link href="/" className="font-medium hover:text-accent">
            ← Home
          </Link>
        )}
        <span className="hidden md:inline">Use ← and → to turn chapters</span>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-5 py-8 text-sm text-muted md:flex-row md:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {person.fullName}
        </p>
        <p className="flex gap-5">
          <a className="hover:text-accent" href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="hover:text-accent" href={`mailto:${person.email}`}>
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
  const [prevPath, setPrevPath] = useState(pathname);
  const [navs, setNavs] = useState(0);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setNavs((n) => n + 1);
  }
  const animateIn = navs > 0 && !reduce;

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <ProgressBar />
      <TopBar />
      {animateIn && (
        <motion.div
          key={`curtain-${navs}`}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[55] origin-top bg-accent"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
      )}
      <motion.main
        id="content"
        key={pathname}
        initial={animateIn ? { opacity: 0, y: 60 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>
      <ChapterNav pathname={pathname} />
      <Footer />
    </>
  );
}
