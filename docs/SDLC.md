# Software development life cycle

How this portfolio is planned, built, tested, released and maintained. The project is small and has one maintainer, so each phase is light but explicit.

## 1. Planning

- Goal: one public page that shows who I am, my work, certifications and a downloadable Resume and CV.
- Scope: a static site. No backend, no accounts, no database.
- Constraints: free hosting (GitHub Pages), lightweight, works on phones, privacy first (everything public stays public forever in git).
- Risks: leaking personal data, a slow first load, a broken base path on Pages, document name mismatch.

## 2. Requirements

| ID | Requirement | Type |
| --- | --- | --- |
| R1 | Show Hero, About, Experience, Education, Projects, Skills, Training, Contact | Functional |
| R2 | Content is edited in data files, not in components | Functional |
| R3 | Resume, CV and Portfolio PDF download as real PDFs | Functional |
| R4 | Light and dark theme, remembered | Functional |
| R5 | Opening screen of about 3 s, then a smooth reveal | UX |
| R6 | Smooth on phones and weak devices (target 60 fps) | Performance |
| R7 | Honors reduce motion, keyboard usable | Accessibility |
| R8 | No personal documents or company-internal screenshots published | Privacy |
| R9 | Deploys automatically from `main` | Operations |

## 3. Design

- Architecture: [ARCHITECTURE.md](ARCHITECTURE.md)
- UI and UX: [UIUX.md](UIUX.md)
- Content model: [CONTENT.md](CONTENT.md)
- Key decisions: React + Vite + Tailwind for a small static bundle, Motion with `LazyMotion` to load only needed features, CSS for the background and loader, lazy loaded `App`, build time PDF from the same data as the site, a `base` constant for every path.

## 4. Implementation

- Branch: `main`, small commits with a clear message.
- Style: no emojis, short human comments, one job per component, shared classes from `src/ui.js`.
- New dependency only when nothing else can do the job.
- Private material stays in `private/` (git-ignored).

## 5. Testing

Before every release:

| Check | How |
| --- | --- |
| Build | `npm run build` (on CI the build fails when a listed document is missing) |
| Layouts | 375, 768 and 1440 px, light and dark |
| Console | No errors or warnings on load and while scrolling |
| Downloads | Resume, CV and Portfolio PDF save as `.pdf`, not `.htm` |
| Dialogs | Project, certificate, journal open and close with Esc and the backdrop |
| Header | Name and Resume swap on phones, button hides at Contact, links settle on desktop |
| Reduced motion | OS setting on, reload, no animation, loader short |
| Base path | Build with `BASE_PATH=/johnpaulsemreno/` and open under that path |
| Privacy | Look through new images and PDFs for numbers, faces of others, internal names |
| Performance | Record frame times while scrolling About, on a throttled CPU if possible |

## 6. Deployment

Push to `main`. GitHub Actions runs `npm ci`, `npm run build` with `BASE_PATH`, then publishes `dist/` to Pages. Steps and fixes: [DEPLOYMENT.md](DEPLOYMENT.md).

Release steps: update CHANGELOG.md, run the checks above, push, watch the Actions run, open the live site on a phone.

## 7. Maintenance

- Content changes: edit `content.js`, add files to `public/`, push.
- Yearly: update Resume and CV PDFs with the same file names, add new certifications, check dependencies (`npm outdated`).
- Keep Node at the LTS version used in the workflow.
- Privacy review when adding anything new. History is public, so a leak needs a history rewrite and a request to GitHub Support to clear caches.
- Record every change in CHANGELOG.md and any new rule in ARCHITECTURE.md.
