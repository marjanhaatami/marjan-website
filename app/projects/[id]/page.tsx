import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { monthYear, nowValue, roman, year } from "@/lib/dates";
import { projectUrl } from "@/lib/urls";
import ProjectTimeline from "@/components/ProjectTimeline";
import Sketchbook from "@/components/Sketchbook";

type Props = { params: Promise<{ id: string }> };

// Every project page is built ahead of time; unknown ids are a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).id);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const p = getProject(id);
  if (!p) notFound();
  const chapters = p.chapters || [];
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-main">
          <p className="kicker mono">Project {p.no}</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
        </div>
        <dl className="facts mono">
          <dt>Span</dt><dd>{p.span}</dd>
          <dt>Chapters</dt><dd>{chapters.length}</dd>
          <dt>Works</dt><dd>{p.works}</dd>
          <dt>Materials</dt><dd>{p.materials}</dd>
        </dl>
      </section>

      {chapters.length > 1 && (
        <ProjectTimeline
          chapters={chapters.map((c) => ({ title: c.title, start: c.start, end: c.end }))}
          startDate={p.startDate}
          endDate={p.endDate}
          ongoing={p.ongoing}
          buildNow={nowValue()}
        />
      )}

      {chapters.map((c, i) => (
        <section key={i} className="chapter" id={`chapter-${i + 1}`} aria-labelledby={`chapter-title-${i + 1}`}>
          <div className="chapter-head">
            <div className="chapter-year" aria-hidden="true">{year(c.start)}</div>
            <p className="mono" id={`chapter-title-${i + 1}`}>
              Chapter {roman(i + 1)}, {c.title}<br />
              {monthYear(c.start)} to {monthYear(c.end)}{c.end == null ? ", ongoing" : ""}
            </p>
          </div>
          <Sketchbook chapter={c} index={i} />
        </section>
      ))}

      <nav className="next-nav" aria-label="More projects">
        <Link className="mono" href="/#archive">All projects</Link>
        {projects.length > 1 && <Link className="big" href={projectUrl(next)}>Next project: {next.title}</Link>}
      </nav>
    </>
  );
}
