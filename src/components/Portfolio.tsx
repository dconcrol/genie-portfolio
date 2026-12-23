"use client";

import { useCallback, useEffect, useState } from "react";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Stage } from "@/components/three/Stage";
import { Cursor } from "@/components/ui/Cursor";
import { Loader } from "@/components/sections/Loader";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Explore, SPOTS } from "@/components/sections/Explore";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Expertise } from "@/components/sections/Expertise";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

const nodes = SPOTS.map(({ id, label }) => ({ id, label }));

export function Portfolio() {
  const [explore, setExplore] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const open = useCallback(() => setExplore(true), []);
  const close = useCallback(() => {
    setExplore(false);
    setSelected(null);
  }, []);

  // Deep link: /#explore opens the immersive view directly.
  useEffect(() => {
    if (window.location.hash !== "#explore") return;
    const id = requestAnimationFrame(open);
    return () => cancelAnimationFrame(id);
  }, [open]);

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Stage explore={explore} nodes={nodes} onSelect={setSelected} />
      <Cursor />
      <Loader />
      <Nav onExplore={open} />
      <main
        inert={explore}
        className={`relative z-10 transition-[opacity,filter] duration-700 ${explore ? "pointer-events-none opacity-0 blur-sm" : ""}`}
      >
        <Hero onExplore={open} />
        <About />
        <Experience />
        <Work />
        <Expertise />
        <Education />
        <Contact />
      </main>
      <Explore open={explore} selected={selected} onSelect={setSelected} onClose={close} />
    </>
  );
}
