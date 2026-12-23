import type { Metadata } from "next";
import { Reveal, RiseText } from "@/components/Motion";
import { Contact, EducationList, ResearchList, SectionHeading, Timeline } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Career, research & education",
  description: "Employment timeline, selected research and patents, and education for Chung-Cheng (Chris) Chiu.",
  alternates: { canonical: "/career/" },
};

export default function CareerPage() {
  return (
    <>
      <header className="mx-auto max-w-[90rem] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        <p className="eyebrow">At a glance</p>
        <h1 className="mega mt-5 text-6xl md:text-8xl xl:text-9xl">
          <RiseText text="Career, research" onMount className="block" />
          <RiseText text="& education." onMount delay={0.1} className="block text-accent" />
        </h1>
        <Reveal y={24} delay={0.2}>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink-2 md:text-2xl">
            Research and production engineering, from Academia Sinica in 2008 to Apple today.
          </p>
        </Reveal>
      </header>

      <div className="mx-auto max-w-[90rem] space-y-28 px-5 md:space-y-40 md:px-8">
        <section aria-labelledby="timeline-title">
          <SectionHeading eyebrow="Employment" title="Timeline." id="timeline-title" />
          <div className="mt-12">
            <Timeline />
          </div>
        </section>

        <section aria-labelledby="research-title">
          <SectionHeading eyebrow="Publications & patents" title="Selected research." id="research-title">
            <p>Papers, patents and talks I contributed to. Work shown in the featured projects is linked there instead.</p>
          </SectionHeading>
          <div className="mt-12">
            <ResearchList />
          </div>
        </section>

        <section aria-labelledby="education-title">
          <SectionHeading eyebrow="Education" title="Degrees." id="education-title" />
          <div className="mt-12">
            <EducationList />
          </div>
        </section>
      </div>

      <div className="mt-28 md:mt-40">
        <Contact />
      </div>
    </>
  );
}
