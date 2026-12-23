import type { Metadata } from "next";
import { Contact, EducationList, ResearchList, SectionHeading, Timeline } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Career, research & education",
  description: "Employment timeline, selected research and patents, and education for Chung-Cheng (Chris) Chiu.",
  alternates: { canonical: "/career/" },
};

export default function CareerPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <header className="max-w-3xl pb-10 pt-10 md:pt-14">
        <p className="eyebrow">At a glance</p>
        <h1 className="display mt-3 text-4xl md:text-5xl">Career, research & education</h1>
        <p className="mt-4 text-xl leading-relaxed text-ink-2">
          Research and production engineering, from Academia Sinica in 2008 to Apple today.
        </p>
      </header>

      <div className="space-y-20">
        <section aria-labelledby="timeline-title">
          <SectionHeading eyebrow="Employment" title="Timeline" id="timeline-title" />
          <div className="mt-8">
            <Timeline />
          </div>
        </section>

        <section aria-labelledby="research-title">
          <SectionHeading eyebrow="Publications & patents" title="Selected research" id="research-title">
            <p>Papers, patents and talks I contributed to. Work shown in the featured projects is linked there instead.</p>
          </SectionHeading>
          <div className="mt-8">
            <ResearchList />
          </div>
        </section>

        <section aria-labelledby="education-title">
          <SectionHeading eyebrow="Education" title="Degrees" id="education-title" />
          <div className="mt-8">
            <EducationList />
          </div>
        </section>

        <Contact />
      </div>
    </div>
  );
}
