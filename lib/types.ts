/* The shape of content/site.ts. TypeScript uses this to flag typos in the content file. */

/** "2023" or "2023-03" (year-month). */
export type DateText = string;

export type Page =
  | { type: "cover" }
  | { type: "text"; text: string }
  | { type: "work"; image: string; label: string; number: string; title: string; year?: string; materials?: string }
  | { type: "notes"; image: string; label: string; text: string };

export type Chapter = {
  title: string;
  start: DateText;
  /** null while the chapter is still going */
  end: DateText | null;
  pages: Page[];
};

export type Project = {
  id: string;
  featured?: boolean;
  title: string;
  summary: string;
  materials: string;
  cover: { image: string; label: string };
  /** Optional overrides. Normally worked out from the chapters. */
  start?: DateText;
  end?: DateText | null;
  chapters: Chapter[];
};

export type Lesson = { title: string; type: string };

export type Course = {
  title: string;
  summary: string;
  level: string;
  format: string;
  status: "available" | "soon";
  link?: string;
  expected?: string;
  image: string;
  outcome: string;
  needs?: string;
  lessons: Lesson[];
};

export type Site = {
  artistName: string;
  intro: string;
  disciplines: string;
  about: string;
  city: string;
  cvLink: string;
  instagram: string;
  replyTime: string;
  timelineStart?: number;
  projects: Project[];
  courses: Course[];
};
