import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import CourseList from "@/components/CourseList";

export const metadata: Metadata = {
  title: "Self studies, free courses",
  description: "Free courses on sculpture, installation and studio practice.",
};

export default function SelfStudies() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-main">
          <p className="kicker mono">Self studies</p>
          <h1>Things I&apos;ve learned, shared for free</h1>
          <p className="lead">[Why you share these, e.g. the things you wish someone had shown you when you started working with materials and space.]</p>
        </div>
        <dl className="facts mono">
          <dt>Cost</dt><dd>Free, always</dd>
          <dt>Sign-up</dt><dd>Not needed</dd>
          <dt>Pace</dt><dd>Your own</dd>
          <dt>Courses</dt><dd>{site.courses.length}</dd>
        </dl>
      </section>

      <section className="section" aria-labelledby="courses-title">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <h2 id="courses-title">Courses</h2>
          <span className="mono muted">Open a course to see its lessons</span>
        </div>
        <CourseList courses={site.courses} />
      </section>

      <section className="closing">
        <p>Is there something you&apos;d like to learn that isn&apos;t here yet?</p>
        <Link className="text-link mono" href="/#help">Ask me</Link>
      </section>
    </>
  );
}
