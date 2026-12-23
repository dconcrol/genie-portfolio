import { chapters } from "@/content/profile";

export const chapterHref = (slug: string) => `/chapter/${slug}/`;

/** Resolve a pathname to its chapter and neighbours. Returns index -1 outside the story. */
export function locate(pathname: string) {
  const m = pathname.match(/\/chapter\/([^/]+)/);
  const index = m ? chapters.findIndex((c) => c.slug === m[1]) : -1;
  return {
    index,
    chapter: index >= 0 ? chapters[index] : null,
    prev: index > 0 ? chapters[index - 1] : null,
    next: index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null,
  };
}
