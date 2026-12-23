"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { scene, type SceneSection } from "@/lib/signal";
import type { ExploreNode } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const BRIGHT = new Set<SceneSection>(["top", "contact"]);
const SECTIONS: SceneSection[] = ["top", "about", "experience", "work", "expertise", "education", "contact"];

/**
 * Fixed full-screen WebGL layer behind the page. Tracks the active section and
 * pointer for the scene, and rises above the page while Explore mode is open.
 */
export function Stage({
  explore,
  nodes,
  onSelect,
}: {
  explore: boolean;
  nodes: ExploreNode[];
  onSelect: (i: number) => void;
}) {
  const dim = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          scene.section = e.target.id as SceneSection;
          dim.current?.style.setProperty("opacity", BRIGHT.has(scene.section) ? "1" : "0.55");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onMove = (e: PointerEvent) => {
      scene.pointer.x = e.clientX / window.innerWidth - 0.5;
      scene.pointer.y = -(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const raf = requestAnimationFrame(() => {
      setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setReady(true);
    });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    scene.explore = explore;
  }, [explore]);

  return (
    <div
      aria-hidden={!explore}
      className={`fixed inset-0 transition-opacity duration-1000 ${explore ? "z-[55]" : "pointer-events-none z-0"} ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    >
      <div ref={dim} className="h-full w-full transition-opacity duration-1000" style={explore ? { opacity: 1 } : undefined}>
        {ready && <Scene explore={explore} nodes={nodes} onSelect={onSelect} reduce={reduce} />}
      </div>
    </div>
  );
}
