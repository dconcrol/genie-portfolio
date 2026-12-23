import type { MetadataRoute } from "next";
import { chapters, site } from "@/content/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...chapters.map((c) => ({ url: `${site.url}/chapter/${c.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/summary/`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
