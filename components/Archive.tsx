"use client";

import { useState } from "react";
import Link from "next/link";
import { projectUrl } from "@/lib/urls";
import Media from "./Media";

export type ArchiveItem = {
  id: string;
  no: string;
  title: string;
  span: string;
  chapterText: string;
  cover: { image: string; label: string };
};

type View = "grid" | "list";

/** The Works section: every project as a grid of cards or a list. */
export default function Archive({ items, count }: { items: ArchiveItem[]; count: string }) {
  const [view, setView] = useState<View>("grid");

  return (
    <>
      <div className="section-head">
        <h2 id="archive-title">Works</h2>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 24px" }}>
          <span className="mono muted">{count}</span>
          <div className="view-toggle" role="group" aria-label="Show works as">
            {(["grid", "list"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
                {v === "grid" ? "Grid" : "List"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === "list" ? (
        <div className="archive-list">
          {items.map((p) => (
            <Link key={p.id} className="list-row mono" href={projectUrl(p)}>
              <span className="no muted">{p.no}</span>
              <span className="title" style={{ fontFamily: "var(--sans)" }}>{p.title}</span>
              <span className="chapters muted">{p.chapterText}</span>
              <span className="span muted">{p.span}</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="archive-grid">
          {items.map((p) => (
            <Link key={p.id} className="card" href={projectUrl(p)}>
              <div className="media"><Media image={p.cover.image} label={p.cover.label} alt={p.title} /></div>
              <div className="card-meta mono"><span>{p.no} {p.title}</span><span className="muted">{p.span}</span></div>
              <div className="mono muted">{p.chapterText}</div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
