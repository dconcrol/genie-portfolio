import { showWorkstreamMetric, type Project } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { Deeper, SourceLinks } from "./ChapterFrame";
import { ProjectDiagram } from "./Diagrams";

export function ProjectChapter({ project }: { project: Project }) {
  const withheld = project.slug === "restartable-training" && !showWorkstreamMetric;
  const metric = withheld ? undefined : project.result.metric;

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      <div className="space-y-10 md:col-span-5">
        <Reveal>
          <p className="eyebrow">The engineering question</p>
          <p className="mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-spectral md:text-3xl">{project.question}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="eyebrow">What I did</p>
          <p className="mt-4 text-lg leading-relaxed text-paper">{project.contribution}</p>
        </Reveal>
        {!withheld && (
          <Reveal delay={0.1} className="glass rounded-3xl p-6 md:p-7">
            <p className="eyebrow !text-signal">{project.result.label}</p>
            {metric && (
              <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="display text-spectral text-6xl md:text-7xl">{metric.value}</span>
                <span className="text-sm text-paper-dim">{metric.scope}</span>
              </p>
            )}
            <p className="mt-4 leading-relaxed text-paper-dim">{project.result.body}</p>
          </Reveal>
        )}
      </div>

      <Reveal delay={0.1} className="md:col-span-7">
        <figure className="glass rounded-3xl p-5 md:sticky md:top-28 md:p-7">
          <ProjectDiagram kind={project.diagram} />
          <figcaption className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-paper-dim">{project.diagramCaption}</figcaption>
        </figure>
      </Reveal>

      <div className="space-y-10 md:col-span-12">
        <Deeper title={project.deeper.title}>
          {project.deeper.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Deeper>
        <SourceLinks sources={project.sources} note={project.sourceNote} />
      </div>
    </div>
  );
}
