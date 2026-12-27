"use client";

import { useState } from "react";
import type { Course } from "@/lib/types";
import { pad } from "@/lib/dates";
import { assetUrl } from "@/lib/urls";
import Media from "./Media";

/** The courses as an accordion. The first one starts open. */
export default function CourseList({ courses }: { courses: Course[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  }

  return (
    <div>
      {courses.map((c, i) => {
        const ready = c.status !== "soon";
        const isOpen = open.has(i);
        return (
          <div key={i} className="course">
            <button type="button" className="course-toggle" aria-expanded={isOpen} aria-controls={`course-${i}`} onClick={() => toggle(i)}>
              <span className="no mono muted">{pad(i + 1)}</span>
              <span className="title">{c.title}<small>{c.summary}</small></span>
              <span className="meta mono">
                {c.level}, {(c.lessons || []).length} lessons<br />{c.format}<br />
                <span className={ready ? "ready" : undefined}>{ready ? "Available" : "Coming soon"}</span>
              </span>
              <span className="sign" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div className="course-panel" id={`course-${i}`} hidden={!isOpen}>
              <div className="course-side">
                <div className="media"><Media image={c.image} label="Course image or short preview" alt={c.title} /></div>
                <p>{c.outcome}</p>
                {c.needs && <p className="mono">You will need: {c.needs}</p>}
              </div>
              <div className="course-main">
                <p className="mono muted" style={{ margin: "0 0 8px" }}>Lessons</p>
                <ol className="lessons">
                  {(c.lessons || []).map((l, j) => (
                    <li key={j}><span><span className="n mono">{pad(j + 1)}</span>{l.title}</span><span className="mono muted">{l.type}</span></li>
                  ))}
                </ol>
                {ready
                  ? <a className="btn" href={assetUrl(c.link || "#")}>Start the course</a>
                  : <p className="mono muted" style={{ margin: 0 }}>This course is still being written. Expected: {c.expected || "soon"}</p>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
