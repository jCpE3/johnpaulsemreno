# Changelog

What changed over time, newest first. Dates are December 2026 unless stated.

## Optimization and docs (31 Dec)

- Opening screen is longer (about 3 s) and waits for fonts and the Hero photo before it fades, with a 2.5 s safety cap
- Weak devices (4 cores or less, 4 GB or less) get the phone look: no backdrop blur, more solid cards (`lite` class on `<html>`)
- Background animation pauses while a popup is open
- Header timer cleaned up: one timeout per phase with named constants. Unused transitions removed from `a.fade`
- Docs: ARCHITECTURE updated with performance design, new UIUX.md and SDLC.md, README doc map

## Open documents and new photo (30 Dec)

- Navbar on phones: the name and a full "Download Resume" button take turns in the same spot (cross-fade on a timer). Both the swap and the hide at the Contact section are a plain fade in and out on every device (no shrinking). On desktop the button's slot then folds to zero width, so the links settle as if the button was never there. A global `a, button` transition used to override Tailwind transitions, so fades on links use the `a.fade` class in `src/index.css`

- Navbar: Resume download button with a white diagonal stripe that sweeps across it now and then. It steps aside when the Contact section is on screen, so only one Resume button shows (icon only on phones and below 1280 px)
- Portrait breathes and the About cards float gently (CSS, transform only, off with reduced motion). Cards get pointer arrows toward the photo on desktop

- Phones: About is a sandwich with speech bubbles pointing at the portrait. Hero is centered with the photo on top
- Hero photo has the same glowing baseline as the About photo (shared `src/components/Portrait.jsx`)

- About section redesign: portrait cutout in the middle (`public/images/about.webp`, `profile.aboutPhoto`) with the two paragraphs as cards on both sides and a glowing baseline under the photo (`src/components/About.jsx`)
- Badges fade in one after another and get a light sweep on hover

- New certification: Simplilearn SkillUP, Introduction to Cybercrime (Oct 2025)

- The Portfolio PDF is now written under the name in `profile.pdf`, and the build warns (and fails on CI) when a Resume or CV listed in `documents` is missing. This prevents the .htm download caused by a name mismatch
- Files are named with underscores: `John_Paul_Semreno_Portfolio.pdf`, `_Resume.pdf`, `_CV.pdf`
- Networking Devices and Initial Configuration now opens its certificate (`cisco-net-devices.jpg`)

- New certification: Cisco Networking Devices and Initial Configuration (Sep 2026)
- Badge slider in the Certifications card for the three Cisco badges (`src/components/Badges.jsx`, images in `public/images/badges/`). New optional `badge` field in `certifications`
- Certifications with a badge show only in the slider (the list holds the rest), so nothing is listed twice
- Certification list is now newest first, and Computer Systems Servicing is dated Jun 2025 to match the CV and Resume
- Resume and CV are now plain Download buttons in Contact (no password, no cards). Removed the encryption script, the `npm run docs` command, the encrypted files and the two packages only that script needed (`pdfjs-dist`, `@napi-rs/canvas`)
- New Hero photo: sharpened cutout with a transparent background (`me.webp`), plus a white-background copy (`me.jpg`) for the Portfolio PDF
- `.gitattributes` no longer lists `.enc` files

## ISKONECT project (27 Dec)
- Added ISKONECT to Projects as an under construction card: name, one line and a status only. Photos and details are held back until the thesis is done (the full entry is kept in the git-ignored `private/iskonect/` folder)
- Projects can now show an optional `status` (shown in the details popup). The tech stack block is hidden when a project has no tags

## Documentation and cleanup (26 Dec)
- Rewrote the README and added `docs/ARCHITECTURE.md`, `docs/CONTENT.md` and `docs/DEPLOYMENT.md`
- Renamed the `pdf/` folder to `scripts/` (`build-pdf.mjs`, `lock-documents.mjs`) and updated the npm scripts
- Cleaner `.gitignore`, added `.gitattributes` (binary files, so encrypted `.enc` files are never altered) and `.editorconfig`
- Removed the empty `.gitkeep` placeholders
- Updated the portfolio project text: it is now published with GitHub Actions and GitHub Pages

## Move to GitHub Pages (26 Dec)
- Added `.github/workflows/deploy.yml`: builds the site and publishes it on every push to `main`
- Added the base path (`BASE_PATH` in `vite.config.js`, `base` in the data files) so the site works in the `/johnpaulsemreno/` sub folder
- Repository renamed to `johnpaulsemreno`
- Fixed the blank page caused by GitHub Pages serving the unbuilt source

## Education and certifications redesign (17 Dec)
- Education cards with a campus photo and school logo for PUP Sta. Mesa and Arellano University Jose Rizal. Photo above the text, so nothing overlaps
- Arellano card summarizes the TVL ICT subjects: C# and Java, HTML, CSS and JavaScript, PHP and SQL in phpMyAdmin
- Certifications list everything in a fixed-height scroll box instead of View more
- Desktop layout: two equal school cards side by side, wide certifications box below

## Repository reset and first deploy (15 to 16 Dec)
- Old repository deleted and recreated with one clean commit: no plain Resume or CV PDFs, no private folder, no internal screenshots with sensitive details
- Locked Resume and CV: AES-GCM encrypted files, blurred preview, unlock in the browser (`npm run docs`)
- First production deploy on Vercel, phone unlock verified

## Portfolio PDF generator (mid Dec)
- `npm run pdf` builds a PDF from `content.js` and `journal.js`. It also runs before every build
- The phone number is deliberately never included

## Features built along the way (Dec)
- Training and Activities section with optional banner images
- Internship journal popup with week by week timeline and photos
- Project detail popups, zoomable certificate viewer
- Opening screen with the JP monogram, PSP style animated wave background
- Light and dark theme, remembered between visits
- Mobile menu, scroll progress bar, scrollspy highlight, reduce motion support

## First version (14 Dec)
- Vite, React and Tailwind CSS starter
- All content in `src/content.js`, one page with Hero, About, Experience, Projects, Skills and Contact sections
