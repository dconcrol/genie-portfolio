import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { chapters } from "@/content/profile";
import { ChapterView } from "@/components/story/ChapterView";

export const dynamicParams = false;

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/chapter/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = chapters.findIndex((c) => c.slug === slug);
  const c = chapters[i];
  if (!c) return {};
  return {
    title: `Chapter ${i + 1}: ${c.title}`,
    description: c.lede,
    alternates: { canonical: `/chapter/${c.slug}/` },
  };
}

export default async function ChapterPage({ params }: PageProps<"/chapter/[slug]">) {
  const { slug } = await params;
  if (!chapters.some((c) => c.slug === slug)) notFound();
  return <ChapterView slug={slug} />;
}
