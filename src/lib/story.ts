import { chapters } from "@/content/profile";

export type Stop = { href: string; key: string; label: string; number: string; title: string };

/** Every page in reading order: the prologue, each chapter, then the one-page summary. */
export const stops: Stop[] = [
  { href: "/", key: "prologue", label: "Prologue", number: "00", title: "Prologue" },
  ...chapters.map((c, i) => ({
    href: `/chapter/${c.slug}/`,
    key: c.slug,
    label: c.title,
    number: String(i + 1).padStart(2, "0"),
    title: c.title,
  })),
];

export const summaryStop: Stop = { href: "/summary/", key: "summary", label: "Résumé at a glance", number: "—", title: "Résumé at a glance" };

const normalise = (p: string) => (p.endsWith("/") ? p : `${p}/`);

/** Resolve the current pathname (without base path) to a stop and its neighbours. */
export function locate(pathname: string) {
  const p = normalise(pathname);
  const index = stops.findIndex((s) => normalise(s.href) === p);
  if (index === -1) {
    return { stop: p.startsWith("/summary") ? summaryStop : stops[0], index: -1, prev: null, next: null };
  }
  return {
    stop: stops[index],
    index,
    prev: index > 0 ? stops[index - 1] : null,
    next: index < stops.length - 1 ? stops[index + 1] : null,
  };
}
