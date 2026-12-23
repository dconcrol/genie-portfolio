import type { Metadata } from "next";
import { person } from "@/content/profile";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Expertise } from "@/components/sections/Expertise";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { StoryLink } from "@/components/story/StoryLink";

export const metadata: Metadata = {
  title: "Résumé at a glance",
  description: person.summary,
  alternates: { canonical: "/summary/" },
};

export default function Summary() {
  return (
    <>
      <header className="px-5 pb-6 pt-36 md:px-10 md:pt-44">
        <p className="eyebrow">For recruiters · everything on one page</p>
        <h1 className="display mt-6 text-[clamp(3rem,8vw,7.5rem)]">
          Résumé <span className="text-spectral">at a glance</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-paper-dim">
          {person.name} — {person.role}, {person.credential}. Prefer the narrative?{" "}
          <StoryLink href="/chapter/origins/" className="text-paper underline decoration-signal underline-offset-4 hover:text-signal">
            Read it as a story
          </StoryLink>
          .
        </p>
      </header>
      <About />
      <Experience />
      <Work />
      <Expertise />
      <Education />
      <Contact />
    </>
  );
}
