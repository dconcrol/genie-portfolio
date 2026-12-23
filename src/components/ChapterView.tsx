import { chapters, experience, featured, research } from "@/content/profile";
import { FeaturedProject } from "./FeaturedProject";
import { Contact, EducationList, Notes, Principles, ResearchList, RoleStory, SectionHeading, Skills } from "./Sections";

export function ChapterView({ slug }: { slug: string }) {
  const index = chapters.findIndex((c) => c.slug === slug);
  const c = chapters[index];
  const roles = (c.roles ?? []).map((i) => experience[i]);
  const projects = (c.featured ?? []).map((id) => featured.find((f) => f.id === id)!).filter(Boolean);
  const papers = research.filter((r) => r.era === c.slug);

  return (
    <article aria-labelledby="chapter-title" className="mx-auto max-w-6xl px-5 md:px-8">
      <header className="max-w-3xl pb-10 pt-10 md:pt-14">
        <p className="eyebrow">
          <span className="text-teal">Chapter {index + 1}</span> of {chapters.length} · {c.place} · {c.years}
        </p>
        <h1 id="chapter-title" className="display mt-3 text-4xl md:text-5xl">
          {c.title}
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-ink-2">{c.lede}</p>
      </header>

      <div className="space-y-12">
        {c.schools && (
          <section aria-labelledby="edu-title">
            <h2 id="edu-title" className="eyebrow mb-4">
              Education
            </h2>
            <EducationList indices={c.schools} />
          </section>
        )}

        {roles.length > 0 && (
          <section aria-labelledby="roles-title" className="space-y-6">
            <h2 id="roles-title" className="eyebrow">
              {roles.length > 1 ? "Roles" : "Role"}
            </h2>
            {roles.map((r) => (
              <RoleStory key={r.company + r.start} role={r} />
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section aria-labelledby="projects-title" className="space-y-6">
            <h2 id="projects-title" className="eyebrow">
              {projects.length > 1 ? "Featured projects" : "Featured project"}
            </h2>
            {projects.map((p) => (
              <FeaturedProject key={p.id} project={p} />
            ))}
          </section>
        )}

        {papers.length > 0 && (
          <section aria-labelledby="papers-title">
            <h2 id="papers-title" className="eyebrow mb-4">
              Research from this period
            </h2>
            <ResearchList items={papers} />
          </section>
        )}

        {c.kind === "craft" && (
          <>
            <section aria-labelledby="principles-title">
              <SectionHeading eyebrow="Principles" title="How I work" id="principles-title" />
              <div className="mt-6">
                <Principles />
              </div>
            </section>
            <section aria-labelledby="notes-title">
              <SectionHeading eyebrow="Engineering notes" title="Two smaller problems" id="notes-title" />
              <div className="mt-6">
                <Notes />
              </div>
            </section>
            <section aria-labelledby="skills-title">
              <SectionHeading eyebrow="Toolkit" title="From raw data to served models" id="skills-title" />
              <div className="mt-6">
                <Skills />
              </div>
            </section>
          </>
        )}

        {c.kind === "epilogue" && <Contact />}
      </div>
    </article>
  );
}
