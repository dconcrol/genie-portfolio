"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSyncExternalStore } from "react";
import { micStore, startMic, stopMic } from "@/lib/signal";

/** Lets visitors speak to the network. Audio is analysed locally and never recorded or sent. */
export function MicButton({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const state = useSyncExternalStore(micStore.subscribe, micStore.get, micStore.server);
  const live = state === "live";

  const toggle = () => (live ? stopMic() : startMic());

  const note =
    state === "live"
      ? "Listening — the network reacts to your voice. Nothing is recorded or sent."
      : state === "denied"
        ? "Microphone access was blocked. You can allow it in your browser settings."
        : state === "unsupported"
          ? "This browser doesn't support microphone input."
          : null;

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={toggle}
        aria-pressed={live}
        aria-label={compact ? (live ? "Stop listening" : "Try it with your voice") : undefined}
        data-cursor={live ? "Stop" : "Speak"}
        className={`glass group inline-flex items-center gap-3 rounded-full text-sm transition-all duration-500 ${
          compact ? "h-11 px-4" : "px-5 py-3.5"
        } ${live ? "!border-signal/60 shadow-[0_0_32px_-6px_var(--color-signal)]" : "hover:!border-white/25"}`}
      >
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 1, 2, 3, 4].map((b) => (
            <span
              key={b}
              className={`w-[2px] origin-bottom rounded-full ${live ? "bg-signal" : "bg-paper/70"}`}
              style={{
                height: `${[45, 85, 60, 100, 50][b]}%`,
                animation: live ? `eq 0.${5 + b}s ease-in-out ${b * 0.08}s infinite alternate` : "none",
                opacity: live ? 1 : 0.6,
              }}
            />
          ))}
        </span>
        {!compact && (state === "starting" ? "Requesting mic…" : live ? "Stop listening" : "Try it with your voice")}
      </button>
      <AnimatePresence>
        {note && !compact && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute left-1/2 top-full mt-3 w-max max-w-[18rem] -translate-x-1/2 text-xs leading-relaxed text-paper-dim md:left-0 md:translate-x-0"
          >
            {note}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
