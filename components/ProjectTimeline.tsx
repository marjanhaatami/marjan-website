"use client";

import type { DateText } from "@/lib/types";
import { roman, ticks, toNum, year } from "@/lib/dates";
import { useNow } from "./useNow";

type Band = { title: string; start: DateText; end: DateText | null };

/** Chapter bands on the project page. Each band links to its sketchbook. */
export default function ProjectTimeline({ chapters, startDate, endDate, ongoing, buildNow }: {
  chapters: Band[];
  startDate: DateText | null;
  endDate: DateText | null;
  ongoing: boolean;
  buildNow: number;
}) {
  const now = useNow(buildNow);
  const from = toNum(startDate, now), to = toNum(endDate, now);
  const range = Math.max(to - from, 0.25);
  const pos = (v: DateText | null) => ((toNum(v, now) - from) / range) * 100;
  const scale = ticks(from, to, (y) => ((y - from) / range) * 100, ongoing ? "Now" : year(endDate));

  return (
    <section className="project-timeline" aria-label="Chapters over time">
      <div className="tl-scale mono">
        <div className="tl-ticks">
          {scale.map((t, i) => (
            <span key={i} className={t.end ? "end" : undefined} style={{ left: t.left + "%" }}>{t.label}</span>
          ))}
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--ink)" }}>
        {chapters.map((c, i) => {
          const a = pos(c.start), w = Math.max(pos(c.end) - a, 1);
          return (
            <a key={i} className="band-row" href={`#chapter-${i + 1}`}>
              <span className={"band" + (c.end == null ? " ongoing" : "")} style={{ left: a + "%", width: w + "%" }} />
              <span className="band-label" style={{ left: Math.min(a, 70) + "%" }}>{roman(i + 1)} {c.title}</span>
            </a>
          );
        })}
      </div>
      <p className="hint mono">Chapters overlap where one process grew out of another. Select a chapter to go to its sketchbook.</p>
    </section>
  );
}
