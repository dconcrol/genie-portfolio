"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { person } from "@/content/profile";
import { lockScroll } from "@/lib/scroll";

export const INTRO_KEY = "cc-intro-seen";
const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Short "calibrating input" intro. Plays once per session and can be skipped.
 * Returning visitors never see it: an inline script in the document head marks
 * <html data-intro="seen"> before paint, which hides `.intro-loader` via CSS.
 */
export function Loader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let raf = 0;
    let done: ReturnType<typeof setTimeout> | undefined;
    if (document.documentElement.dataset.intro === "seen") {
      raf = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(raf);
    }
    lockScroll(true);
    const start = performance.now();
    const duration = 1500;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done = setTimeout(() => setShow(false), 650);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  useEffect(() => {
    if (show) return;
    sessionStorage.setItem(INTRO_KEY, "1");
    lockScroll(false);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="intro-loader fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-6 md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease }}
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="flex items-start justify-between">
            <span className="eyebrow">Calibrating input</span>
            <button onClick={() => setShow(false)} className="eyebrow hover:text-paper">
              Skip intro
            </button>
          </div>

          <div className="relative">
            <div className="h-px w-full bg-paper/10">
              <div className="h-px bg-gradient-to-r from-signal via-pulse to-glow shadow-[0_0_12px_var(--color-signal)]" style={{ width: `${count}%` }} />
            </div>
            <div className="mt-6 overflow-hidden">
              <motion.p
                className="display text-[clamp(3.5rem,12vw,11rem)]"
                initial={{ y: "100%" }}
                animate={{ y: count > 55 ? "0%" : "100%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                {person.shortName}
              </motion.p>
            </div>
          </div>

          <div className="flex items-end justify-between font-mono text-paper-dim">
            <span className="eyebrow">Signal → Meaning</span>
            <span className="text-5xl tabular-nums text-paper md:text-7xl">{String(count).padStart(3, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
