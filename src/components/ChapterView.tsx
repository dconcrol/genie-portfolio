import { chapters, experience, featured, research } from "@/content/profile";
import { FeaturedProject } from "./FeaturedProject";
import { Reveal, RiseText } from "./Motion";
import { Contact, EducationList, Notes, Principles, ResearchList, RoleStory, SectionHeading, Skills } from "./Sections";

function Block({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-[90rem] px-5 md:px-8">
      <h2 id={id} className="eyebrow mb-6 text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ChapterView({ slug }: { slug: string }) {
  const index = chapters.findIndex((c) => c.slug === slug);
  const c = chapters[index];
  const roles = (c.roles ?? []).map((i) => experience[i]);
  const projects = (c.featured ?? []).map((id) => featured.find((f) => f.id === id)!).filter(Boolean);
  const papers = research.filter((r) => r.era === c.slug);

  return (
    <article aria-labelledby="chapter-title">
      <header className="mx-auto max-w-[90rem] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        <div className="flex items-start justify-between gap-6">
          <p className="eyebrow">
            <span className="font-semibold text-accent">
              Chapter {index + 1} / {chapters.length}
            </span>{" "}
            · {c.place} · {c.years}
          </p>
          <span aria-hidden className="mega outline-text -mt-2 hidden text-[7rem] md:block">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h1 id="chapter-title" className="mega max-w-6xl text-[11vw] sm:text-7xl md:-mt-6 md:text-8xl xl:text-9xl">
          <RiseText text={c.title} onMount />
        </h1>
        <Reveal y={24} delay={0.2}>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink-2 md:text-2xl">{c.lede}</p>
        </Reveal>
      </header>

      <div className="space-y-24 md:space-y-32">
        {c.schools && (
          <Block title="Education" id="edu-title">
            <EducationList indices={c.schools} />
          </Block>
        )}

        {roles.length > 0 && (
          <Block title={roles.length > 1 ? "Roles" : "Role"} id="roles-title">
            <div className="space-y-16">
              {roles.map((r) => (
                <RoleStory key={r.company + r.start} role={r} />
              ))}
            </div>
          </Block>
        )}

        {projects.length > 0 && (
          <Block title={projects.length > 1 ? "Featured projects" : "Featured project"} id="projects-title">
            <div className="space-y-24">
              {projects.map((p) => (
                <FeaturedProject key={p.id} project={p} />
              ))}
            </div>
          </Block>
        )}

        {papers.length > 0 && (
          <Block title="Research from this period" id="papers-title">
            <ResearchList items={papers} />
          </Block>
        )}

        {c.kind === "craft" && (
          <>
            <section aria-labelledby="principles-title" className="mx-auto max-w-[90rem] px-5 md:px-8">
              <SectionHeading eyebrow="Principles" title="How I work." id="principles-title" />
              <div className="mt-12">
                <Principles />
              </div>
            </section>
            <section aria-labelledby="notes-title" className="mx-auto max-w-[90rem] px-5 md:px-8">
              <SectionHeading eyebrow="Engineering notes" title="Two smaller problems." id="notes-title" />
              <div className="mt-12">
                <Notes />
              </div>
            </section>
            <section aria-labelledby="skills-title" className="mx-auto max-w-[90rem] px-5 md:px-8">
              <SectionHeading eyebrow="Toolkit" title="From raw data to served models." id="skills-title" />
              <div className="mt-12">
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
