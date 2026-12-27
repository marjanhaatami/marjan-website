# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The portfolio site of Marjan Hatami, a sculpture and installation artist. It's built with Next.js 16 (App Router, TypeScript, React 19) as a **static export** (`output: "export"`): `npm run build` writes a plain static site to `out/`. That folder is deployed to Netlify by dragging it onto the Deploys page. There is no server code, and nothing may require one: no Route Handlers, Server Actions, `cookies()`/`headers()`, ISR, or image optimisation.

Marjan isn't a developer. `README.md` is written for them, and they edit `content/site.ts` by hand. Keep that file's comments and structure friendly to a non-programmer, and keep its content format compatible: image paths are written `"images/x.jpg"`, without a leading slash. Keep `README.md` accurate whenever you change how content is edited or published.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/ (also type-checks)
npm run typecheck  # tsc --noEmit
npm start          # serve out/ locally
```

There are no tests or linter. Verify changes by building and checking the pages in a browser.

## Architecture

- **`content/site.ts`**: all the content (site text, `projects`, `courses`), typed by `lib/types.ts`. Text in `[brackets]` is placeholder copy.
- **`lib/projects.ts`**: derives each project's `no`, `startDate`, `endDate`, `ongoing`, `works`, `span` and `chapterText` from its chapters. A project's own `start`/`end` overrides the derived dates. This module imports `site`, so **client components must not import it** (doing so would bundle all the content). Pass the client components slim, serializable props built in the server pages instead. URL helpers that client components use (`projectUrl`, `assetUrl`) live in `lib/urls.ts` for this reason.
- **`lib/dates.ts`**:
  - `toNum` converts a date to a fractional year, taking `now` as an argument. `null` means "still going" and resolves to `now`.
  - Also holds `year`, `monthYear`, `roman`, `pad`, and `ticks()` (the timeline scale).
- **Pages**: `app/page.tsx` (home), `app/projects/[id]/page.tsx` (built for every id via `generateStaticParams`, with `dynamicParams = false`), `app/self-studies/page.tsx`. The shared header and footer are in `app/layout.tsx`.
- **Client components**: `Timeline`, `ProjectTimeline`, `Archive` (grid/list toggle), `Sketchbook`, `CourseList` (accordion), `HelpForm`, `NavLinks` (`aria-current`), `CurrentYear`.

### "Now" without a server

The timelines and the © year must reflect the visitor's date, not the build date.
- Server pages pass `buildNow={nowValue()}`, which is evaluated at build time.
- The client components call `useNow(buildNow)` (in `components/useNow.ts`), a `useSyncExternalStore` hook. The static HTML and hydration use the build value, then the hook switches to the browser's date, so there's no hydration mismatch.
- `Sketchbook` uses the same pattern for its media query: 2 pages per spread in the static HTML, 1 below 760px.
- Never read `new Date()` or `window` during render in a client component.

### Netlify form (`components/HelpForm.tsx`)

Netlify finds the form by scanning `out/index.html` at deploy time, so it must be rendered as static markup. Keep `name="ask-for-help"`, the hidden `form-name` input, `data-netlify="true"`, and the `company` honeypot.

The file inputs are real `<input type="file" name="file_N">` elements, and React state only mirrors their file names. Submitting POSTs `new FormData(form)` to `/`. It only succeeds on Netlify; a local server rejects the POST, which is expected.

Uploads are capped at 3 files and 8 MB in total, to stay within Netlify's limit. If you change the cap, update `MAX`/`SLOTS`, the hint text, and the README together.

### Styling

There's one global stylesheet, `app/globals.css`, ported unchanged from the old site. It uses class names (no CSS modules or Tailwind), with design tokens on `:root`. The fonts come from `next/font/google` in `app/layout.tsx` and are exposed as `--font-hanken` and `--font-plex`; the `--sans` and `--mono` tokens point at those.

Images use a plain `<img>` via `components/Media.tsx`, because static export can't optimise images. An empty `image` renders a grey placeholder box showing the `label` text.

### Routing

Project URLs are `/projects/<id>/`, with `trailingSlash: true`. `public/_redirects` maps the old `project.html?id=…` and `self-studies.html` URLs to the new ones.
