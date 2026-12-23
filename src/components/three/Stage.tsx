"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { scene, type SceneSection } from "@/lib/signal";
import type { ExploreNode } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const BRIGHT = new Set<SceneSection>(["top", "contact"]);

/**
 * Fixed full-screen WebGL layer behind every page. The current chapter decides
 * where the orb sits; the layer rises above the page while Explore mode is open.
 */
export function Stage({
  section,
  explore,
  nodes,
  onSelect,
}: {
  section: SceneSection;
  explore: boolean;
  nodes: ExploreNode[];
  onSelect: (i: number) => void;
}) {
  const [ready, setReady] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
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
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    scene.section = section;
    scene.boost = Math.min(1.5, scene.boost + 0.5);
  }, [section]);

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
      <div
        className="h-full w-full transition-opacity duration-1000"
        style={{ opacity: explore || BRIGHT.has(section) ? 1 : 0.5 }}
      >
        {ready && <Scene explore={explore} nodes={nodes} onSelect={onSelect} reduce={reduce} />}
      </div>
    </div>
  );
}
