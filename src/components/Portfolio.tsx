"use client";

import { useEffect, useState } from "react";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Loader } from "@/components/sections/Loader";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { ListeningRoom } from "@/components/sections/ListeningRoom";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Expertise } from "@/components/sections/Expertise";
import { Milestones } from "@/components/sections/Milestones";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export function Portfolio() {
  const [room, setRoom] = useState(false);

  // Deep link: /#room opens the immersive experience directly.
  useEffect(() => {
    if (window.location.hash !== "#room") return;
    const id = requestAnimationFrame(() => setRoom(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Cursor />
      <Loader />
      <Nav onEnterRoom={() => setRoom(true)} />
      <main>
        <Hero onEnterRoom={() => setRoom(true)} />
        <About />
        <Experience />
        <Work />
        <Expertise />
        <Milestones />
        <Education />
        <Contact />
      </main>
      <ListeningRoom open={room} onClose={() => setRoom(false)} />
    </>
  );
}
