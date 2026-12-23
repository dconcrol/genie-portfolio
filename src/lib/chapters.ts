import { chapters, type Chapter } from "@/content/profile";
import type { SceneSection } from "@/lib/signal";

export const chapterHref = (slug: string) => `/chapters/${slug}/`;

export function chapterFromPath(pathname: string | null): { chapter: Chapter | null; index: number } {
  const parts = (pathname ?? "/").split("/").filter(Boolean);
  if (parts[0] !== "chapters" || !parts[1]) return { chapter: null, index: -1 };
  const index = chapters.findIndex((c) => c.slug === parts[1]);
  return { chapter: chapters[index] ?? null, index };
}

export function sectionFor(chapter: Chapter | null): SceneSection {
  return chapter ? chapter.kind : "top";
}

/** Previous/next in reading order; the prologue sits before chapter 01. */
export function neighbours(index: number) {
  const prev = index <= 0 ? { href: "/", label: "Prologue", kicker: "Start" } : toLink(chapters[index - 1]);
  const next = index >= chapters.length - 1 ? null : toLink(chapters[index + 1]);
  return { prev, next };
}

function toLink(c: Chapter) {
  return { href: chapterHref(c.slug), label: c.title, kicker: `Chapter ${c.number} · ${c.kicker}` };
}
