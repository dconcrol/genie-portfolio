"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { scene } from "@/lib/signal";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/**
 * Fixed full-screen WebGL layer behind every page. It lives in the root layout,
 * so the ring persists (and animates) across chapter navigations.
 */
export function Stage({ page }: { page: string }) {
  const dim = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    scene.page = page;
  }, [page]);

  useEffect(() => {
    const onScroll = () => {
      scene.depth = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      dim.current?.style.setProperty("opacity", String(1 - scene.depth * 0.5));
    };
    const onMove = (e: PointerEvent) => {
      scene.pointer.x = e.clientX / window.innerWidth - 0.5;
      scene.pointer.y = -(e.clientY / window.innerHeight - 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    const raf = requestAnimationFrame(() => {
      setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setReady(true);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <div ref={dim} className="h-full w-full transition-opacity duration-500">
        {ready && <Scene reduce={reduce} />}
      </div>
    </div>
  );
}
