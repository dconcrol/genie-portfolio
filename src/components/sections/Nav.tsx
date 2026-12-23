"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { lockScroll, scrollToId } from "@/lib/scroll";

const ease = [0.76, 0, 0.24, 1] as const;

export function Nav({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between px-5 py-4 transition-colors duration-500 md:px-10 md:py-5 ${
            scrolled && !open ? "bg-ink/50 backdrop-blur-xl" : ""
          }`}
        >
          <a href="#top" onClick={(e) => { e.preventDefault(); go("top"); }} className="group flex items-baseline gap-3">
            <span className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"><span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-signal via-pulse to-glow shadow-[0_0_12px_var(--color-signal)]" />{person.name}</span>
            <span className="eyebrow hidden lg:inline">{person.role}</span>
          </a>

          <div className="flex items-center gap-2 md:gap-3">
            <span className="hidden items-center gap-2 glass rounded-full px-3 py-1.5 md:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-signal" style={{ animation: "ping-soft 2s ease-out infinite" }} />
                <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              <span className="eyebrow !text-[0.66rem]">{person.availability}</span>
            </span>
            <a
              href={asset(person.resumePdf)}
              download
              className="glass hidden rounded-full px-4 py-2 text-sm font-medium transition-colors hover:!border-white/25 sm:block"
            >
              Résumé ↓
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="group relative flex h-11 w-11 items-center justify-center glass rounded-full transition-colors hover:!border-white/25"
            >
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Primary"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink/80 backdrop-blur-2xl px-5 pb-8 pt-28 md:px-10 md:pb-10"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
              <ol className="space-y-1">
                {nav.map((n, i) => (
                  <li key={n.id} className="overflow-hidden">
                    <motion.a
                      href={`#${n.id}`}
                      onClick={(e) => { e.preventDefault(); go(n.id); }}
                      className="group flex items-baseline gap-4 md:gap-6"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}
                    >
                      <span className={`font-mono text-xs ${active === n.id ? "text-signal" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="display text-[clamp(2.4rem,7vw,5.5rem)] transition-colors duration-300 group-hover:text-signal">
                        {n.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ol>
              <motion.div
                className="space-y-6 md:text-right"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <button
                  onClick={() => { setOpen(false); setTimeout(onExplore, 450); }}
                  className="rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_40px_-8px_rgba(103,232,249,0.6)]"
                >
                  Explore in 3D
                </button>
                <div className="space-y-1 text-paper-dim">
                  <a href={`mailto:${person.email}`} className="block hover:text-paper">{person.email}</a>
                  <a href={person.linkedin} target="_blank" rel="noreferrer" className="block hover:text-paper">LinkedIn ↗</a>
                  <a href={asset(person.resumePdf)} download className="block hover:text-paper">Download résumé ↓</a>
                </div>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
