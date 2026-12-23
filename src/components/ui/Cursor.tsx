"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * A two-part cursor: a precise dot and a lagging ring that expands over
 * interactive elements. Elements can set `data-cursor="Label"` to show a label.
 * Only active on fine pointers; touch devices keep the native behaviour.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const lag = { ...pos };
    let raf = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        lag.x = pos.x;
        lag.y = pos.y;
        dot.current?.style.setProperty("opacity", "1");
        ring.current?.style.setProperty("opacity", "1");
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, [data-cursor]",
      );
      setActive(!!target);
      setLabel(target?.dataset.cursor ?? null);
    };
    const onLeave = () => {
      visible = false;
      dot.current?.style.setProperty("opacity", "0");
      ring.current?.style.setProperty("opacity", "0");
    };

    const tick = () => {
      lag.x += (pos.x - lag.x) * 0.18;
      lag.y += (pos.y - lag.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div ref={dot} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300">
        <div className="-ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-signal shadow-[0_0_10px_var(--color-signal)]" />
      </div>
      <div ref={ring} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300">
        <div
          className="flex items-center justify-center rounded-full border border-paper/40 transition-[width,height,margin,background-color,border-color] duration-500 ease-[var(--ease-out-expo)]"
          style={{
            width: label ? 88 : active ? 52 : 30,
            height: label ? 88 : active ? 52 : 30,
            marginLeft: label ? -44 : active ? -26 : -15,
            marginTop: label ? -44 : active ? -26 : -15,
            backgroundColor: label ? "rgb(237 240 247 / 0.95)" : "transparent",
            borderColor: label ? "transparent" : active ? "rgb(103 232 249 / 0.8)" : undefined,
          }}
        >
          {label && (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink">{label}</span>
          )}
        </div>
      </div>
    </div>
  );
}
