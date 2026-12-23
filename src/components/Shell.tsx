"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { chapters } from "@/content/profile";
import { chapterFromPath, chapterHref, neighbours, sectionFor } from "@/lib/chapters";
import { getLenis } from "@/lib/scroll";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Stage } from "@/components/three/Stage";
import { Cursor } from "@/components/ui/Cursor";
import { Loader } from "@/components/sections/Loader";
import { Nav } from "@/components/sections/Nav";
import { Explore } from "@/components/sections/Explore";

const nodes = chapters.map((c) => ({ id: c.slug, label: c.kind === "contact" ? "Contact" : c.kicker }));

function isTyping(el: EventTarget | null) {
  const t = el as HTMLElement | null;
  return !!t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));
}

/** Persistent chrome around every page: the 3D stage, navigation and Explore mode. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { chapter, index } = chapterFromPath(pathname);
  const [explore, setExplore] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const open = useCallback(() => {
    setSelected(index >= 0 ? index : null);
    setExplore(true);
  }, [index, setSelected, setExplore]);
  const close = useCallback(() => {
    setExplore(false);
    setSelected(null);
  }, [setSelected, setExplore]);

  // A new chapter starts at the top of the page.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  // Read like a book: ← and → turn the page.
  useEffect(() => {
    if (explore) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || isTyping(e.target)) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const { prev, next } = index < 0 ? { prev: null, next: { href: chapterHref(chapters[0].slug) } } : neighbours(index);
      const target = e.key === "ArrowRight" ? next : prev;
      if (target) router.push(target.href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [explore, index, router]);

  // Deep link: #explore opens the immersive view directly.
  useEffect(() => {
    if (window.location.hash !== "#explore") return;
    const id = requestAnimationFrame(open);
    return () => cancelAnimationFrame(id);
  }, [open]);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Stage section={sectionFor(chapter)} explore={explore} nodes={nodes} onSelect={setSelected} />
      <Cursor />
      <Loader />
      <Nav current={index} onExplore={open} />
      <main
        id="content"
        tabIndex={-1}
        inert={explore}
        className={`relative z-10 outline-none transition-[opacity,filter] duration-700 ${explore ? "pointer-events-none opacity-0 blur-sm" : ""}`}
      >
        {children}
      </main>
      <Explore open={explore} selected={selected} onSelect={setSelected} onClose={close} />
    </>
  );
}
