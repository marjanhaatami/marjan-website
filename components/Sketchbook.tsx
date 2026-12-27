"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { Chapter, Page } from "@/lib/types";
import { monthYear, roman } from "@/lib/dates";
import Media from "./Media";

const WIDE = "(min-width: 760px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Two pages per spread on a computer, one on a phone. The static HTML uses two. */
function usePerView(): number {
  return useSyncExternalStore(subscribe, () => (window.matchMedia(WIDE).matches ? 2 : 1), () => 2);
}

function PageContent({ pg, chapter, index }: { pg: Page; chapter: Chapter; index: number }) {
  switch (pg.type) {
    case "cover":
      return (
        <div className="pg-cover">
          <p className="mono">Sketchbook {roman(index + 1)}</p>
          <div>
            <h3>{chapter.title}</h3>
            <p className="mono">{monthYear(chapter.start)} to {monthYear(chapter.end)}</p>
          </div>
        </div>
      );
    case "text":
      return <div className="pg-text"><p>{pg.text}</p></div>;
    case "work":
      return (
        <>
          <div className="pg-media media"><Media image={pg.image} label={pg.label} alt={pg.title} /></div>
          <p className="pg-caption mono">
            <span className="muted">{pg.number}</span> {pg.title}
            {pg.year ? ", " + pg.year : ""}{pg.materials ? ". " + pg.materials : ""}
          </p>
        </>
      );
    case "notes":
      return (
        <div className="pg-notes">
          <div className="pg-media media"><Media image={pg.image} label={pg.label} alt={pg.label} /></div>
          <p className="mono">{pg.text}</p>
        </div>
      );
    default:
      return null;
  }
}

/** One chapter as a sketchbook you page through with buttons, arrow keys or a swipe. */
export default function Sketchbook({ chapter, index }: { chapter: Chapter; index: number }) {
  const pages = chapter.pages || [];
  const perView = usePerView();
  // Remember the first visible page, so switching between 1 and 2 pages per view keeps your place
  const [firstPage, setFirstPage] = useState(0);
  const [announce, setAnnounce] = useState("");
  const x0 = useRef<number | null>(null);

  const total = Math.max(1, Math.ceil(pages.length / perView));
  const spread = Math.min(Math.floor(firstPage / perView), total - 1);
  const unit = perView === 2 ? "Spread" : "Page";

  function go(n: number) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === spread) return;
    setFirstPage(n * perView);
    setAnnounce(`${unit} ${n + 1} of ${total}`);
  }

  const start = spread * perView;
  const shown = Array.from({ length: perView }, (_, k) => pages[start + k]);

  return (
    <div className="book">
      <div
        className="book-spread"
        tabIndex={0}
        role="group"
        aria-roledescription="sketchbook"
        aria-label={`Sketchbook ${roman(index + 1)}, use the arrow keys to turn pages`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(spread + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(spread - 1); }
        }}
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => {
          if (x0.current == null) return;
          const dx = e.clientX - x0.current;
          x0.current = null;
          if (Math.abs(dx) > 50) go(spread + (dx < 0 ? 1 : -1));
        }}
      >
        {shown.map((pg, k) => (
          <div key={start + k} className={"page" + (pg ? "" : " blank")}>
            <div className="page-body">{pg && <PageContent pg={pg} chapter={chapter} index={index} />}</div>
            <p className="page-num">{pg ? start + k + 1 : ""}</p>
          </div>
        ))}
      </div>
      <div className="book-controls">
        <button type="button" disabled={spread === 0} onClick={() => go(spread - 1)}>Previous page</button>
        <div className="book-dots">
          {Array.from({ length: total }, (_, j) => (
            <button
              key={j}
              type="button"
              aria-label={`Go to ${unit.toLowerCase()} ${j + 1} of ${total}`}
              aria-current={j === spread ? "true" : undefined}
              onClick={() => go(j)}
            >
              <span />
            </button>
          ))}
        </div>
        <button type="button" disabled={spread >= total - 1} onClick={() => go(spread + 1)}>Next page</button>
      </div>
      <p className="visually-hidden" aria-live="polite">{announce}</p>
    </div>
  );
}
