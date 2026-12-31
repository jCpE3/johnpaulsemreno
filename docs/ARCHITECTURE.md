# Architecture

How the portfolio works, from the first byte to the last animation. Read this before changing code.

## 1. Big picture

```
index.html
  `-- src/main.jsx            font + index.css + <Shell />
        `-- Shell.jsx         shows Background and Loader at once, downloads App in the background
              `-- App.jsx     the page (lazy loaded)
                    |-- reads  src/content.js, src/journal.js   (all text and image paths)
                    `-- renders components/*                    (one file per piece of UI)
```

There is no router, no state library and no backend. The page is one long scroll with section anchors (`#about`, `#projects`, ...).
All content is data in two files. The components only decide how data looks.

| Piece | Choice | Why |
| --- | --- | --- |
| Build tool | Vite 8 | Fast dev server, small static output |
| UI | React 19 | Components and state for dialogs, menu, forms |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`, no config file) | Utility classes in the JSX. Theme tokens live in `src/index.css` |
| Animation | Motion 15 with `LazyMotion` and `m` components | Loads only the animation features used. Plain CSS handles the background and loader |
| Font | JetBrains Mono Variable (`@fontsource-variable`) | Bundled, no request to a font server |
| PDF | pdfkit (dev only, runs in Node) | Generates the portfolio PDF at build time |

## 2. Startup sequence

Files: `src/main.jsx`, `src/Shell.jsx`, `src/components/Loader.jsx`, `src/components/Background.jsx`.

The goal is that the opening animation is never slowed down by the heavy part of the page.

1. `index.html` runs a tiny inline script that reads the saved theme and adds the `dark` class to `<html>` before the first paint. This prevents a white flash in dark mode.
2. `main.jsx` imports the font, `index.css` and `Shell` only. The page itself is not in the first download.
3. `Shell` renders `Background` (waves) and `Loader` (JP monogram) immediately.
4. At 350 ms it downloads `App.jsx` with a dynamic `import()` (Vite splits it into its own chunk).
5. It waits for three things: the download, a minimum of 2800 ms (so the animation can finish) and the browser `load` event.
6. Then `App` is mounted behind the loader (`built`). It waits 500 ms, then for the fonts (`document.fonts.ready`) and the decoded Hero photo, capped at 2500 ms so a slow network never traps the visitor, then two animation frames so the page is painted.
7. The loader fades (`leaving`, 1200 ms). At the same moment `ready` becomes true and the Hero intro animation plays on a visible page.
8. The loader is unmounted (`gone`).

Details:
- While loading, `<html>` scrolling is locked (`overflow: hidden`) and restored when the loader leaves.
- With "reduce motion" the waits shrink to 0 ms and 400 ms.
- If the page chunk fails to download, `failed` is passed to `Loader` so it shows a "Could not load. Tap to retry" button instead of spinning forever.
- `Background` lives in `Shell`, not in `App`, so the waves you see rising during loading are the same waves that keep moving behind the page.

## 3. The page: `App.jsx`

`App.jsx` is the only place that knows the section order: Hero, About, Experience, Education, Projects, Skills, Training and Activities, Contact.

- Content-driven: a section is rendered only when its list in `content.js` has entries. The menu links are built from the same check, so an empty section disappears from both.
- Collapsible lists: `useViewMore(list, limit)` shows the first `limit` items and puts the rest in a `Collapse` that slides open. Limits: projects 3, skills 3 (groups), activities 4.
- Certifications are not collapsible. They are all listed in a fixed-height scroll box (`h-72` on phones, `lg:h-44` on desktop) so the Education section keeps a steady height however many certificates exist.
- `Job` (experience entry) opens `JournalDialog` when the job has `journal: true`.
- `activeProject` state opens `ProjectDialog` for the clicked project card.
- Contact buttons come from `profile` and `documents` (empty links are skipped).

Education layout: `Education.jsx` renders a grid with one card per school (stacked on phones, two equal cards from the `lg` breakpoint). Each card is photo on top, text below. The logo sits next to the school name and is never placed over the photo, so the text and the image cannot overlap.

## 4. Components

All in `src/components/`. Every component is small and has one job.

| File | Job |
| --- | --- |
| `Header.jsx` | Sticky top bar: name link, section links, Resume download button (sweeping stripe, hidden while the Contact section is visible; on phones it swaps places with the name on a timer: name 4 s, Resume 7 s, fades included), theme toggle, mobile menu. Highlights the link of the section being read (IntersectionObserver). Theme switch uses the View Transitions API when available |
| `Hero.jsx` | Role, name, tagline, buttons and photo. Lines appear one after another once `ready` is true |
| `Section.jsx` | Section wrapper: `// Title` heading with an underline bar exactly as wide as the title (`w-fit`) |
| `Reveal.jsx` | Wrapper that animates its children in when they scroll into view, once. Variants: `up`, `left`, `zoom` |
| `Collapse.jsx` | Smooth open and close using a grid row transition. Closed content is `inert` and `invisible` so keyboard and screen readers skip it |
| `ViewMore.jsx` | The View more / View less button. `icon={false}` is used when the button opens a popup |
| `Education.jsx` | School cards (photo, logo, title, highlights) |
| `Portrait.jsx` | Cutout photo with a soft glow behind it and a glowing baseline under it. Used by the Hero and About |
| `About.jsx` | About section: portrait in the middle, the text split into cards on both sides on desktop. On phones a sandwich: first text above the photo, second below, as speech bubbles with a tail pointing at the portrait. Without `profile.aboutPhoto` it falls back to plain text cards |
| `Badges.jsx` | Badge slider in the Certifications card: scroll-snap row with previous and next buttons (disabled at the ends), swipe on phones. Shows entries that have a `badge`. Each badge fades in (Reveal) and has a light sweep on hover |
| `Certificate.jsx` | One certification. Plain text, or a button that opens an image dialog, or a link to a PDF (opens a new tab, which works on phones) |
| `ProjectCard.jsx` | Card for one project. The whole card is clickable (`onClick` on the article). Inner links call `stopPropagation` |
| `ProjectDialog.jsx` | Project details popup: image, overview, highlights, gallery, side facts |
| `JournalDialog.jsx` | Internship timeline popup with stats (weeks, hours, photos) and a link to the completion certificate PDF |
| `Activity.jsx` | Card for a training, seminar or organization, with an optional banner image on top |
| `Modal.jsx` | Large popup built on the native `<dialog>`: full screen on phones, centered sheet on tablets and desktops |
| `ZoomImage.jsx` | Thumbnail that opens a full screen viewer with zoom |
| `Photo.jsx` | Figure with caption. An empty `src` shows a dashed placeholder only in `npm run dev` |
| `ScrollProgress.jsx` | Thin progress bar at the top of the page |
| `Background.jsx` | Gradient plus four wave ribbons. The SVG paths are computed once from sine functions and animated with CSS |
| `Loader.jsx` | Opening screen: JP drawn as SVG lines, streaks, flare and progress bar |

Shared styling: `src/ui.js` exports class strings (`solid`, `outline`, `iconButton`, `panel`, `lift`, `chip`). Use them for any new button or card so hover, press and focus behave the same everywhere.

## 5. Styling and theme

- Tailwind 4 is configured in CSS, not in a config file: `@import 'tailwindcss'`, `@custom-variant dark` and an `@theme` block in `src/index.css`.
- Dark mode is the `dark` class on `<html>`. It is saved in `localStorage` (`theme`) inside try/catch because storage can be blocked.
- Colors are CSS variables. Light values are on `html`, dark overrides on `html.dark`: `--color-accent`, `--color-accent-ink`, `--color-line`, `--color-edge`, `--color-card`, `--color-surface`, plus the background variables `--stage-*` and `--wave*`. To change the look of the whole site, change them there.
- Phones (max width 40rem): `backdrop-filter` blur is turned off, cards get a more solid background and the header is solid. Blur is expensive on phones.
- Weak devices (4 cores or less, or 4 GB or less): `main.jsx` adds the `lite` class to `<html>` and `index.css` applies the same light look as on phones. Nothing else changes.
- While a popup (`dialog[open]`) is showing, the background animations are paused (`.stage` rule in `index.css`), so the popup scrolls at full speed.
- Hover effects are inside `@media (hover: hover)` so touch screens never get stuck hover states.
- Animations use `transform` and `opacity` only, and every one has a `prefers-reduced-motion` fallback.
- Popups (`dialog`) fade and rise using `@starting-style` and `allow-discrete` transitions, so no JavaScript is needed for the animation.

## 6. Data files

`src/content.js` exports: `profile`, `documents`, `about`, `experience`, `projects`, `skills`, `education`, `certifications`, `activities`.
`src/journal.js` exports: `journalIntro`, `journal`.

Field by field reference: [CONTENT.md](CONTENT.md).

Both files are also imported by Node (the PDF script), so they must stay plain JavaScript with no JSX and no imports of browser-only things.

### Base path rule (important)

The site is published in a sub folder on GitHub Pages (`/johnpaulsemreno/`) but in the root on a local server. Every file path in the data files therefore starts from a `base` constant:

```js
const base = import.meta.env?.BASE_URL ?? '/'
photo: base + 'images/me.jpg'
```

- In the browser, Vite replaces `import.meta.env.BASE_URL` with the value of the `base` option.
- In Node (PDF script), `import.meta.env` does not exist, so it falls back to `/`.
- Never write `'/images/...'` directly in a component or data file. It works locally and gives a blank or broken site on GitHub Pages. `App.jsx` and `JournalDialog.jsx` use `import.meta.env.BASE_URL` for the same reason.
- `vite.config.js` sets `base: process.env.BASE_PATH || '/'`. Only the GitHub workflow sets `BASE_PATH`.

## 7. Portfolio PDF generator

File: `scripts/build-pdf.mjs`. Run by `npm run pdf` and automatically before every `npm run build` (npm `prebuild` hook).

- Imports `src/content.js` and `src/journal.js` directly, so the PDF is always in sync with the site.
- Writes the file named in `profile.pdf` into `public/` (A4, pdfkit, standard Helvetica fonts), so the button and the file always match.
- Warns when a file listed in `documents` is missing from `public/documents/`. On CI (GitHub Actions) that stops the build.
- Sections: header with photo and contact, About, Experience, Internship journal, Projects, Skills, Training and activities, Education, Certifications.
- Certifications are names only. Certificate images are never put in the PDF (they can show QR codes and numbers).
- The phone number is never included.
- `clean()` replaces symbols that standard PDF fonts cannot draw (curly quotes, dashes, ellipsis).
- The contact button in the site links to `profile.pdf`. Set it to `''` to hide the button.

## 8. Resume and CV downloads

Files: the PDFs in `public/documents/`, the buttons are built in `src/App.jsx`.

- `documents` in `content.js` lists the files (`label`, `file`). `App.jsx` adds one "Download <label>" button each to the Contact buttons (`download` attribute).
- The links are built from `import.meta.env.BASE_URL`, so they work on GitHub Pages and locally.
- There is no password, encryption or script. To update a document, replace the PDF with the same file name and push.
- Everything in these PDFs is public, and old versions stay in the git history. Keep personal details such as a phone number or home address out of them unless you accept that they are public.
- History: until Dec 30 2026 these files were AES-GCM encrypted and unlocked in the browser (`npm run docs`). That was removed on purpose. See the changelog.

## The Hero photo

- `profile.photo` is a WebP cutout with a transparent background (900 x 900, the full shoulders-up frame). The Hero shows it as is, with no frame, so it works in light and dark mode.
- `profile.pdfPhoto` is the same portrait on white (JPG). The Portfolio PDF uses it because pdfkit cannot read WebP.
- To change the photo, replace both files in `public/images/` (`me.webp` and `me.jpg`). A plain photo with a white background is enough for `me.jpg`.

## 9. Build and deploy pipeline

```
git push to main
  `-- .github/workflows/deploy.yml
        build job:   npm ci  ->  npm run build (with BASE_PATH=/<repo name>/)  ->  upload dist/
        deploy job:  actions/deploy-pages publishes the artifact to GitHub Pages
```

`npm run build` = `prebuild` (regenerate the PDF) then `vite build` (writes `dist/`).
Full guide and troubleshooting: [DEPLOYMENT.md](DEPLOYMENT.md).

## 10. Rules of the codebase

- No emojis anywhere (code, comments, docs, content).
- Comments are short, written like a person, and only where the reason is not obvious.
- Keep it lightweight: no new dependency unless nothing else can do the job.
- Use the shared classes in `src/ui.js` for new buttons and cards.
- Animate only `transform` and `opacity`, and provide a reduced motion fallback.
- Hover effects go inside `@media (hover: hover)`.
- A global `button:hover` style exists. Use the `data-plain` attribute to opt out.
- CSS `translate` creates a containing block that breaks stretched links. Cards use `onClick` on the article with `stopPropagation` on inner links.
- For a popup with `h-auto`, use `md:h-fit` and `flex-auto` (not `flex-1`) for the scroll area, otherwise it stretches.
- Anything in `public/` is served as-is and is public. Never put a PDF there that shows details you want private.

## 11. Performance design

Target: 60 fps on common devices, measured as frame time (16.7 ms).

| Cost | What was done |
| --- | --- |
| Heavy first download | Only the font, CSS and `Shell` load first. `App` is a separate chunk |
| Work during the opening animation | The page is built only after the logo finished, then painted before the screen fades |
| Background | Four SVG wave layers and a gradient, all CSS `transform` animations. Two layers are hidden on phones |
| Blur | `backdrop-filter` is the most expensive effect. Off on phones and on weak devices |
| Popups | Background animation is paused while a popup is open |
| Scroll reveals | `Reveal` animates once, with `transform` and `opacity` only |
| Reduced motion | Every animation has a fallback, and the loader waits only 400 ms |

Measured in headless Chromium with software rendering and a 4x slower CPU (average frame time while on the About section): the animated background accounts for almost all of the cost on desktop; floating cards and the sheen are minor. Phones were already at 16.7 ms.

## 12. How to test a change

1. `npm run dev` and look at the page at phone width (375 px), tablet (768 px) and desktop (1440 px), in light and dark.
2. Turn on "reduce motion" in the operating system once and reload.
3. `npm run build` then `npm run preview`.
4. To test the GitHub Pages path locally:

   ```
   $env:BASE_PATH="/johnpaulsemreno/"; npm run build     # PowerShell
   ```

   then serve the parent of `dist` so the site is under `/johnpaulsemreno/` (or just push and watch the Actions run).
5. Check that `public/documents/` holds the two PDFs and nothing else.
