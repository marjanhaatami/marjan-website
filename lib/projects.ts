import { site } from "@/content/site";
import type { DateText, Project } from "./types";
import { pad, toNum, year } from "./dates";

export type ProjectInfo = Project & {
  /** "01", "02", … in the order of content/site.ts */
  no: string;
  startDate: DateText | null;
  /** null while any chapter is still going */
  endDate: DateText | null;
  ongoing: boolean;
  works: number;
  /** "2021–2023", "2023 – now" or "2020" */
  span: string;
  /** "3 chapters, 6 works" */
  chapterText: string;
};

// Dates here are never null when compared, so `now` is irrelevant.
const num = (v: DateText | null) => toNum(v, 0);

function derive(p: Project, i: number): ProjectInfo {
  const ch = p.chapters || [];
  const startDate = p.start || ch.reduce<DateText | null>((a, c) => (!a || num(c.start) < num(a) ? c.start : a), null);
  const anyOpen = ch.some((c) => c.end == null);
  const endDate = p.end !== undefined
    ? p.end
    : anyOpen || !ch.length ? null : ch.reduce<DateText | null>((a, c) => (!a || num(c.end) > num(a) ? c.end : a), null);
  const ongoing = endDate == null;
  const works = ch.reduce((n, c) => n + (c.pages || []).filter((pg) => pg.type === "work").length, 0);
  const s = year(startDate), e = year(endDate);
  return {
    ...p,
    no: pad(i + 1),
    startDate,
    endDate,
    ongoing,
    works,
    span: ongoing ? s + " – now" : s === e ? s : s + "–" + e,
    chapterText: ch.length + (ch.length === 1 ? " chapter" : " chapters") + ", " + works + (works === 1 ? " work" : " works"),
  };
}

export const projects: ProjectInfo[] = site.projects.map(derive);

export function getProject(id: string): ProjectInfo | undefined {
  return projects.find((p) => p.id === id);
}

export function featuredProject(): ProjectInfo | undefined {
  return projects.find((p) => p.featured) || projects[0];
}
