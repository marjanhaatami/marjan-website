import Link from "next/link";
import { site } from "@/content/site";
import { featuredProject, projects } from "@/lib/projects";
import { nowValue, year } from "@/lib/dates";
import { assetUrl, projectUrl } from "@/lib/urls";
import Media from "@/components/Media";
import Timeline from "@/components/Timeline";
import Archive from "@/components/Archive";
import HelpForm from "@/components/HelpForm";

export default function Home() {
  const f = featuredProject();
  const firstYear = projects.length ? Math.min(...projects.map((p) => Number(year(p.startDate)))) : null;

  return (
    <>
      <section className="hero">
        <p className="kicker mono">{site.disciplines}</p>
        <h1>{site.intro}</h1>
      </section>

      {f && (
        <section className="featured" id="featured" aria-label="Current project">
          <Link className="featured-image media" href={projectUrl(f)} aria-label={`Open ${f.title}`}>
            <Media image={f.cover.image} label={f.cover.label} alt={f.title} />
          </Link>
          <div className="wall-label mono">
            <div className="muted">Current project</div>
            <div className="label-title">{f.title}</div>
            <div>{f.span}</div>
            <div>{f.chapterText}</div>
            <div>{f.materials}</div>
            <Link className="text-link" href={projectUrl(f)}>Enter the project</Link>
          </div>
        </section>
      )}

      <section className="section" id="timeline" aria-labelledby="timeline-title">
        <div className="section-head" style={{ marginBottom: 8 }}>
          <h2 id="timeline-title">Timeline</h2>
          <span className="tl-key mono"><i className="filled" /><span>a chapter begins</span><i /><span>still going</span></span>
        </div>
        <Timeline
          buildNow={nowValue()}
          timelineStart={site.timelineStart}
          rows={projects.map((p) => ({
            id: p.id, no: p.no, title: p.title, span: p.span,
            startDate: p.startDate, endDate: p.endDate, ongoing: p.ongoing,
            chapterStarts: p.chapters.map((c) => c.start),
          }))}
        />
      </section>

      <section className="section" id="archive" aria-labelledby="archive-title">
        <Archive
          count={firstYear == null ? "" : `${projects.length} projects, ${firstYear} to now`}
          items={projects.map((p) => ({ id: p.id, no: p.no, title: p.title, span: p.span, chapterText: p.chapterText, cover: p.cover }))}
        />
      </section>

      <section className="section about" id="about">
        <h2>About</h2>
        <div className="about-body">
          <p>{site.about}</p>
          <p className="mono muted">
            {site.city} {site.cvLink && <a className="text-link" href={assetUrl(site.cvLink)}>CV</a>}
          </p>
        </div>
      </section>

      <section className="help" id="help" aria-labelledby="help-title">
        <div className="help-intro">
          <h2 id="help-title">Need a hand with your project?</h2>
          <p>If you&apos;re working on something and feel stuck, with an idea, a material, a space, or how to install a piece, I&apos;m happy to help.</p>
          <p>Tell me a little about who you are and what you&apos;re making. Students, young artists and anyone just starting out are very welcome.</p>
          <p className="mono">I read every message and reply within {site.replyTime}.</p>
        </div>
        <HelpForm replyTime={site.replyTime} />
      </section>
    </>
  );
}
