# Your portfolio website

The site has three pages:

- **Home**: your intro, the current project, a timeline of all projects, the works archive, About, and the Ask for help form
- **Project**: one project, its chapter timeline, and each chapter as a sketchbook you page through
- **Self studies**: your free courses

It's built with Next.js. You write your content in one file, and a command turns it into a finished website: a folder called `out` that you upload to Netlify.

## One-time setup

1. Install **Node.js** (the "LTS" version) from nodejs.org.
2. Open a terminal in this folder and run:

   ```
   npm install
   ```

   This downloads what the site needs. You only do it once, or again after the project files are updated.

## Seeing the site while you edit

```
npm run dev
```

Then open http://localhost:3000 in your browser. Every time you save a file, the page updates by itself. Press `Ctrl+C` in the terminal to stop.

## Changing your content

Almost everything lives in **`content/site.ts`**. Open it in a plain text editor (the free VS Code is the easiest), change the text between the quotes, and save.

- Replace every `[text in brackets]` with your own words.
- Dates are written as `"2023"` or `"2023-03"` (year-month). Write `null` for a chapter that is still going.
- **To add a project:**
  1. Copy one whole `{ ... }` block inside `projects`.
  2. Paste it after the last one, with a comma between them.
  3. Give it a new `id`, like `"stone-rooms"`. The id becomes the page's address: `/projects/stone-rooms/`.
- Each chapter is a sketchbook. Its `pages` are shown two at a time on a computer and one at a time on a phone. The page types are listed at the top of the file.
- The first project with `featured: true` is shown large on the home page.

If you make a typing mistake, such as a missing comma or quote, `npm run dev` shows an error pointing to the line. Fix it, save, and the error goes away.

### Adding images

1. Put your photos in the **`public/images`** folder. Use simple file names without spaces, like `stone-room-01.jpg`.
2. In `content/site.ts`, write the path: `image: "images/stone-room-01.jpg"`.
3. Keep photos around 2000 px on the long side and under about 1 MB each, so the site loads quickly. Exporting as JPG at about 80% quality usually does it.

A CV works the same way. Put `cv.pdf` in `public/images` and write `cvLink: "images/cv.pdf"`.

### Wording that lives outside `content/site.ts`

- **Ask for help** section:
  - The wording is in `app/page.tsx`, in the section with `id="help"`.
  - The help topics (the round buttons) are in `components/HelpForm.tsx`, in the list called `TOPICS`.
- **Self studies** intro sentence: `app/self-studies/page.tsx`.

## Putting it online (Netlify)

Each time you want to publish your changes:

```
npm run build
```

This creates (or replaces) the **`out`** folder, which is your finished website. Nothing outside `out` needs to be uploaded.

Netlify hosts the site and also collects the messages from the Ask for help form, including uploaded files. Their free plan is usually enough for a portfolio. Check their current pricing page for limits.

**The first time:**

1. Create a free account at netlify.com.
2. Go to **Add new site → Deploy manually** and drag the **`out`** folder onto the page. You'll get a temporary address like `something.netlify.app` right away.
3. Turn on the form: in your site's dashboard, open **Forms** and enable form detection. Then drag the `out` folder in again so Netlify picks up the form.
4. Get emails for new messages: go to **Forms → Form notifications → Add notification → Email notification**, and choose the `ask-for-help` form. Every message, with its files, is also kept in the Forms section of your dashboard.
5. Connect your domain: go to **Domain management → Add a domain**. If you already own the domain, Netlify shows you exactly which settings to change where you bought it. You can also buy a domain directly through Netlify.

**Every time after that:** run `npm run build`, then drag the `out` folder onto the **Deploys** page.

The form only sends once the site is on Netlify. While you're previewing on your computer it shows "Your message didn't send", which is expected.

Spam protection is already built in with a hidden honeypot field. If spam becomes a problem, Netlify can also add a reCAPTCHA.

## File uploads

Visitors can attach up to 3 files (images or PDF), 8 MB in total. That keeps within Netlify's limit for form uploads. If someone has more to show, the form asks for a link to their work.

## Old links

Links to the old pages, like `project.html?id=project-one`, are redirected to the new addresses by the `public/_redirects` file.
