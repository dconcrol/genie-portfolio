import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { chapters, person, projects } from "@/content/profile";
import { ChapterFrame } from "@/components/story/ChapterFrame";
import { ProjectChapter } from "@/components/story/ProjectChapter";
import { CareerChapter, ContactChapter, EducationChapter, NotesChapter, ResearchChapter } from "@/components/story/OtherChapters";

export const dynamicParams = false;

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/chapters/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = chapters.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.title} — ${person.shortName}`,
    description: c.summary,
    alternates: { canonical: `/chapters/${c.slug}/` },
  };
}

export default async function ChapterPage({ params }: PageProps<"/chapters/[slug]">) {
  const { slug } = await params;
  const index = chapters.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const chapter = chapters[index];

  if (chapter.kind === "project") {
    const project = projects.find((p) => p.slug === slug)!;
    return (
      <ChapterFrame chapter={chapter} index={index}>
        <ProjectChapter project={project} />
      </ChapterFrame>
    );
  }

  const body = {
    notes: { lede: "Two smaller problems, from GPU serving and from engineering search.", el: <NotesChapter /> },
    career: { lede: person.headline, el: <CareerChapter /> },
    research: { lede: "Work beyond the four featured chapters, from streaming speech recognition to virtual humans.", el: <ResearchChapter /> },
    education: { lede: "From hierarchical reinforcement learning to gesture generation.", el: <EducationChapter /> },
    contact: { lede: "Thanks for reading.", el: <ContactChapter /> },
  }[chapter.kind];

  return (
    <ChapterFrame chapter={chapter} index={index} lede={body.lede}>
      {body.el}
    </ChapterFrame>
  );
}
