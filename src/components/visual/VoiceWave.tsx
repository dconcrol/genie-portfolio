"use client";

import { useEffect, useRef } from "react";

/** Smooth 1D value noise, deterministic for a given seed. */
function makeNoise(seed: number) {
  const perm = new Float32Array(512);
  let s = seed;
  for (let i = 0; i < 512; i++) {
    s = (s * 16807) % 2147483647;
    perm[i] = (s % 10000) / 10000;
  }
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const a = perm[i & 511];
    const b = perm[(i + 1) & 511];
    const u = f * f * (3 - 2 * f);
    return a + (b - a) * u;
  };
}

type Props = {
  className?: string;
  /** Overall loudness multiplier. */
  gain?: number;
  /** Number of stacked harmonics drawn behind the main voice line. */
  layers?: number;
};

/**
 * A speech-like waveform: syllable envelopes drift across the canvas while the
 * pointer acts as a microphone, raising the gain of the signal nearest to it.
 */
export function VoiceWave({ className, gain = 1, layers = 6 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const syllables = makeNoise(7);
    const breath = makeNoise(42);
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    const pointer = { x: -1, y: -1, energy: 0, tx: 0.5 };
    let last = { x: 0, y: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      const step = Math.max(2, Math.round(w / 420));
      pointer.energy *= 0.94;
      pointer.tx += ((pointer.x < 0 ? 0.5 : pointer.x / w) - pointer.tx) * 0.06;

      for (let L = layers; L >= 0; L--) {
        const main = L === 0;
        const depth = L / Math.max(layers, 1);
        ctx.beginPath();
        for (let x = 0; x <= w; x += step) {
          const u = x / w;
          // Syllable envelope: bursts travelling right-to-left like a spoken phrase.
          const env = Math.pow(Math.max(0, syllables(u * 9 + t * 0.9) - 0.32) / 0.68, 1.6);
          const edge = Math.sin(Math.PI * u);
          const mic = Math.exp(-Math.pow((u - pointer.tx) * 4.2, 2));
          const amp =
            (h * 0.36) * gain * edge * edge *
            (0.12 + env * 0.9 + mic * (0.18 + pointer.energy * 0.9)) *
            (0.55 + breath(t * 0.35 + L) * 0.6) *
            (1 - depth * 0.55);
          const carrier =
            Math.sin(u * 92 + t * 7.5 + L * 0.7) * 0.6 +
            Math.sin(u * 211 - t * 11 + L) * 0.28 +
            Math.sin(u * 37 + t * 2.1) * 0.12;
          const y = mid + carrier * amp + (L - layers / 2) * 1.2 * depth;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        if (main) {
          ctx.strokeStyle = "rgba(255,157,77,0.18)";
          ctx.lineWidth = 6;
          ctx.stroke();
          ctx.strokeStyle = "rgba(255,170,100,0.95)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else {
          ctx.strokeStyle = `rgba(236,230,218,${0.05 + (1 - depth) * 0.12})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Baseline ticks, like a time axis.
      ctx.fillStyle = "rgba(236,230,218,0.18)";
      for (let x = 0; x < w; x += 48) ctx.fillRect(x, mid + h * 0.42, 1, 6);
    };

    const loop = (time: number) => {
      draw(time);
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const v = Math.hypot(x - last.x, y - last.y);
      last = { x, y };
      pointer.x = x;
      pointer.y = y;
      pointer.energy = Math.min(1.2, pointer.energy + v * 0.004);
    };

    resize();
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, [gain, layers]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
