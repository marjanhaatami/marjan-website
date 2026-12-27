# Moving the site to Next.js

## Progress (2026-10-10)

**Done:**
- All code is written, and `npm run build` succeeds.
- Compared side by side with `legacy/` at desktop and phone widths: same layout and the same page heights.
- 28 scripted browser checks pass, with no JavaScript or hydration errors. They covered:
  - archive toggle
  - sketchbook buttons, keys, dots, live region, and keeping your place when the page width changes
  - course accordion and nav `aria-current`
  - the form: file slots, 8 MB check, error and sent states, and the fields that get posted
  - timelines and © year following the visitor's date
  - 404 for unknown projects
- `README.md` and `CLAUDE.md` rewritten for the new setup.

**Still to do:**
1. Deploy `out/` to Netlify, enable form detection, and send a real test message with a file attached. This can only be tested on Netlify.
2. ~~Delete `legacy/`~~ Done on 2026-10-10.

## Decisions

| Question | Choice | Why |
|---|---|---|
| Router | App Router, TypeScript | Current Next.js default |
| Rendering | **Static export** (`output: "export"`) | Every page is built from `content.js`. Nothing needs a server. |
| Hosting | **Netlify, unchanged** | `next build` writes a plain `out/` folder. You can drag that folder onto Netlify like today, and Netlify Forms (the Ask for help form, with file uploads and email notifications) keeps working without changes. |
| Styling | Keep the existing CSS as a global stylesheet | It's already tokenised and responsive. No reason to rewrite it in Tailwind. |
| Fonts | `next/font/google` | Removes the three Google Fonts `<link>` tags from every page |

**Alternative: Vercel.** If you'd rather host on Vercel, everything below still applies except the form. Vercel has no form service, so you'd need a Route Handler (or Server Action) that sends the message by email (for example with Resend) and stores uploaded files in Vercel Blob. Choose a host before starting step 7.

## Target structure

```
app/
  layout.tsx              header, footer, fonts, globals.css
  globals.css             assets/style.css, moved as-is
  page.tsx                home
  projects/[id]/page.tsx  one project (replaces project.html?id=…)
  self-studies/page.tsx
  not-found.tsx
components/
  Featured.tsx            server
  Timeline.tsx            server (see "Now" below)
  Archive.tsx             client: grid/list toggle
  Sketchbook.tsx          client: page turning, keys, swipe, 1 or 2 pages per view
  ProjectTimeline.tsx     server: chapter bands
  HelpForm.tsx            client: file slots, drag-drop, 8 MB check, fetch submit
  CourseList.tsx          client: accordion
content/
  site.ts                 replaces assets/content.js (same object, same comments)
lib/
  dates.ts                toNum, year, monthYear, roman, pad
  projects.ts             derived fields: start, end, ongoing, works, span, chapterText
  types.ts                Project, Chapter, Page, Course types
public/
  images/                 moved from images/
  _redirects              old project.html links → new URLs
```

## Steps

### 1. Create the project

Work on a branch, or in a new folder next to this one, so the current site keeps working until the new one is ready.

```bash
npx create-next-app@latest marjan-site --ts --app --eslint --no-tailwind --no-src-dir --import-alias "@/*"
cd marjan-site
```

`next.config.ts`:

```ts
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,          // writes out/projects/x/index.html, which suits static hosts
  images: { unoptimized: true } // static export has no image optimisation server
};
export default config;
```

### 2. Move content

- Copy `assets/content.js` to `content/site.ts` and replace `window.SITE = {` with `export const site: Site = {`. **Keep every comment.** Marjan edits this file by hand.
- Put the types in `lib/types.ts`, not in `site.ts`, so the content file stays readable:
  - `Page` is a union on `type`: `"cover" | "text" | "work" | "notes"`.
  - `Chapter.end` is `string | null`.
  - `Course.status` is `"available" | "soon"`.
- Move `images/` to `public/images/`. Paths like `"images/x.jpg"` become `"/images/x.jpg"`. You can either update the comment in `site.ts` to say so, or have the image component add the leading `/` itself so Marjan doesn't need to.

### 3. Port the logic from `assets/main.js`

- Move `toNum`, `year`, `monthYear`, `roman` and `pad` into `lib/dates.ts` without changes.
- Rewrite the `projects.forEach(...)` block that derives `_start`, `_end`, `_ongoing`, `_works`, `_span` and `_chapterText` as a pure function `withDerived(projects)` in `lib/projects.ts`. Keep the existing rule: a project's own `start`/`end` overrides the dates worked out from its chapters.
- Drop `esc()`. React escapes text automatically. Never use `dangerouslySetInnerHTML` for content.
- Drop the `data-site` / `data-site-href` mechanism. Read `site.artistName` and the other values directly. Links whose value is empty (`cvLink`, `instagram`) are simply not rendered.

### 4. Layout and styles

- Copy `assets/style.css` into `app/globals.css` and import it in `app/layout.tsx`.
- In `layout.tsx`, load the fonts with `next/font/google`: `Hanken_Grotesk` with weights 200/300/400/500, and `IBM_Plex_Mono` with weight 400. Expose them as CSS variables and point `--sans` and `--mono` at those variables in `:root`.
- Put the skip link, header, nav and footer in `layout.tsx`. They're currently copied into all three HTML files.
  - Set `aria-current="page"` on the Self studies nav link using `usePathname()` in a small client `NavLinks` component.
  - From the home page the nav links are `#timeline`, `#archive` and `#help`. From other pages they are `/#timeline` and so on. `/#timeline` works from every page, so use that everywhere.
- Set metadata with the `metadata` export:
  - Use a title template: `"%s | Marjan Hatami"`.
  - Projects use `generateMetadata` to set their title and description.

### 5. Pages

**Home (`app/page.tsx`).** Server component that renders, in order: the hero, `Featured` (the first project with `featured: true`, otherwise the first project), `Timeline`, `Archive`, About, then `HelpForm`. Keep all the section ids (`timeline`, `archive`, `about`, `help`) so the anchor links keep working.

**Project (`app/projects/[id]/page.tsx`).**
- Use `generateStaticParams()`, which returns every `project.id`. `params` is async in Next 15+, so write `const { id } = await params`.
- If no project has that id, call `notFound()`. The old page silently showed the first project instead.
- Render the hero facts, `ProjectTimeline` (only when there's more than one chapter), and one `<section id="chapter-N">` per chapter, each containing a `Sketchbook`. End with the "Next project" link, which wraps around to the first project.

**Self studies (`app/self-studies/page.tsx`).** The hero and its facts list, `CourseList`, and the closing "Ask me" link.

### 6. Client components

Mark each of these with `"use client"`, and pass them plain serializable data only.

- **Archive**
  - Grid/list toggle using `useState("grid")` and `aria-pressed` on the buttons.
- **Sketchbook**
  - One `useMediaQuery("(min-width: 760px)")` hook decides between 2 pages per view and 1.
  - When that changes, keep the first visible page: `spread = floor(firstPage / perView)`.
  - Keep all the existing controls:
    - ArrowLeft/ArrowRight on the focusable spread
    - pointer swipe (threshold 50px)
    - dot buttons with `aria-current`
    - the polite live region announcing "Spread n of m"
    - disabled Previous/Next at the ends
  - Until the browser has hydrated, render the 2-page layout so the server and client output match.
- **CourseList**
  - Accordion state is a set of open indexes, with only the first course open to start.
  - Keep `aria-expanded`, `aria-controls` and the `hidden` panels.
- **HelpForm**: see step 7.

### 7. The Ask for help form (Netlify)

Netlify finds forms by scanning the HTML it receives when you deploy. With static export, the form is rendered into `out/index.html`, so Netlify will see it as long as the markup is the same as today:

- `<form name="ask-for-help" method="POST" encType="multipart/form-data" data-netlify="true" netlify-honeypot="company">`
- `<input type="hidden" name="form-name" value="ask-for-help" />`
- the honeypot `company` input, the `help_with[]` checkboxes, and `file_1`–`file_3`

Port the behaviour to React state:
- three file slots, "Add a file", Remove buttons, and drag-and-drop filling the next free slot via `DataTransfer`
- the 8 MB total check before sending
- `fetch("/", { method: "POST", body: new FormData(form) })`
- the sent/error states, moving focus to the "Message sent" panel

The form can't be tested with `next dev`. Test it on a Netlify deploy preview.

### 8. "Now" on the timelines

The current site works out "now" (`NOW`, the end of each timeline, the © year) in the visitor's browser. A static build would fix "now" at the moment the site was built. To keep timelines growing on their own:

- Render the timelines on the server using the build date, and wrap them in a client component that recalculates the positions after the page loads. Or, more simply, make `Timeline` and `ProjectTimeline` client components that receive the data and compute positions with `new Date()` inside `useEffect` (or `useSyncExternalStore`) to avoid a hydration mismatch.
- Compute the footer year the same way, or accept the build year if the site is rebuilt at least once a year.

### 9. Redirect old links

`public/_redirects` (Netlify copies it from `out/`):

```
/project.html  id=:id  /projects/:id/  301
/project.html          /                301
/self-studies.html     /self-studies/   301
/index.html            /                301
```

### 10. Build and deploy

```bash
npm run dev      # http://localhost:3000
npm run build    # writes out/
npx serve out    # check the static build locally, including the redirects-free paths
```

To deploy, either drag `out/` onto Netlify's **Deploys** page as before, or connect the Git repo to Netlify with build command `npm run build` and publish directory `out`. After the first deploy, check that **Forms** lists `ask-for-help`, then send a test message with a file attached.

### 11. Finish

- Delete the old `index.html`, `project.html`, `self-studies.html` and `assets/`.
- Rewrite `README.md` for Marjan:
  - Content is now in `content/site.ts` and images in `public/images/`.
  - How to see changes: `npm run dev`.
  - How to publish: `npm run build`, then upload `out/`, or push to Git if that's set up.
- Update `CLAUDE.md` with the new commands and structure.

## Checklist: same as before?

- [ ] Home: featured project, timeline (dots, open "still going" dot, year ticks, "Now"), archive grid/list with count, About with optional CV link
- [ ] Project page: facts, chapter bands linking to `#chapter-N`, sketchbooks (2-up desktop / 1-up phone, keys, swipe, dots, live region), next project link
- [ ] Self studies: course count, accordion, "Coming soon" + expected date, Start button link
- [ ] Empty `image: ""` shows the grey labelled placeholder
- [ ] Skip link, focus outlines, `prefers-reduced-motion` respected
- [ ] Form: submits on Netlify, files arrive, email notification fires, honeypot present
- [ ] Old `project.html?id=…` links redirect
