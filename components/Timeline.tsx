"use client";

import Link from "next/link";
import type { DateText } from "@/lib/types";
import { ticks, toNum } from "@/lib/dates";
import { projectUrl } from "@/lib/urls";
import { useNow } from "./useNow";

export type TimelineRow = {
  id: string;
  no: string;
  title: string;
  span: string;
  startDate: DateText | null;
  endDate: DateText | null;
  ongoing: boolean;
  chapterStarts: DateText[];
};

/** Home page timeline of all projects. */
export default function Timeline({ rows, timelineStart, buildNow }: { rows: TimelineRow[]; timelineStart?: number; buildNow: number }) {
  const now = useNow(buildNow);
  if (!rows.length) return null;
  const start = timelineStart || Math.floor(Math.min(...rows.map((r) => toNum(r.startDate, now))));
  const range = Math.max(now - start, 0.5);
  const pos = (v: DateText | null) => Math.max(0, Math.min(100, ((toNum(v, now) - start) / range) * 100));

  return (
    <>
      <div className="tl-scale mono">
        <span className="tl-spacer" />
        <div className="tl-ticks">
          {ticks(start, now, (y) => ((y - start) / range) * 100).map((t, i) => (
            <span key={i} className={t.end ? "end" : undefined} style={{ left: t.left + "%" }}>{t.label}</span>
          ))}
        </div>
      </div>
      <div>
        {rows.map((r) => {
          const a = pos(r.startDate), b = pos(r.endDate);
          return (
            <Link key={r.id} className="tl-row" href={projectUrl(r)}>
              <span className="tl-name"><span className="mono muted">{r.no}</span>{r.title}</span>
              <span className="tl-track" aria-label={r.span}>
                <span className="tl-line" style={{ left: a + "%", width: Math.max(b - a, 0.4) + "%" }} />
                {r.chapterStarts.map((s, i) => <span key={i} className="tl-dot" style={{ left: pos(s) + "%" }} />)}
                {r.ongoing && <span className="tl-dot open" style={{ left: "100%" }} />}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
