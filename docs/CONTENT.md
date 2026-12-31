# Content guide

Everything you see on the site comes from two files. You never need to touch a component to change text.

- `src/content.js`: profile, about, experience, education, certifications, projects, skills, activities, documents
- `src/journal.js`: the internship journal (week by week)

After editing, check the page in `npm run dev`, then commit and push. The Portfolio PDF is rebuilt automatically on every build.

## Rules for all content

- No emojis. Keep sentences short and plain.
- Use "helped" for work you assisted with (for example RAID 5 and Ansible), never claim sole credit.
- Never add a phone number, home address, ID number, signature, notary, medical or insurance document.
- Image paths always start with `base +` (see below), never a bare `/images/...`.
- Everything in this repository and on the site is public, including git history.

## Image paths

Images live in `public/images/`. In the data files write them like this:

```js
image: base + 'images/projects/my_project/screenshot.jpg'
```

`base` is defined at the top of `content.js` and `journal.js`. It makes the same path work on a local server and on GitHub Pages. Do not start a path with `/`.

File names: use only letters, digits, `.`, `_` and `-`. No spaces.

| Folder | Used for | Recommended shape |
| --- | --- | --- |
| `public/images/me.webp` and `me.jpg` | Hero photo (circle) and the PDF copy | Square, 800 px. The webp has a transparent background |
| `public/images/projects/<name>/` | Project card image and gallery | Card image 16:9, about 1280 px wide. Gallery photos 4:3 |
| `public/images/badges/` | Issuer badge images for the slider | WebP, about 320 px square |
| `public/images/certificates/` | Certificate images and PDFs | Any, JPG about 1600 px wide. Cover numbers, QR codes, signatures |
| `public/images/education/` | School photo and logo | Photo wide (2:1 on phones, 5:2 on desktop), logo square with transparent background, 256 px |
| `public/images/activities/` | Optional banner on an activity card | Wide, 3:1 (for example 1600 x 533) |
| `public/images/journal/<company>/` | Internship journal photos | 4:3, 1280 px wide. Blur internal IPs and usernames |

Tips: WebP or JPG at quality 80 keeps pages fast. Keep each image under about 300 KB.
A file that is in `public/` but not referenced anywhere is still published and downloadable. Delete unused files.

## `profile`

```js
export const profile = {
  name, role, tagline, location,
  photo,      // base + 'images/me.webp' (transparent cutout for the Hero)
  aboutPhoto,  // base + 'images/about.webp', transparent cutout shown in the middle of About, '' for text only
  pdfPhoto,   // base + 'images/me.jpg' (same photo on white, used by the Portfolio PDF)
  resume,     // '' hides the Hero download button. The Resume and CV are in Contact, see "documents"
  email, github, linkedin,
  facebook,   // '' hides the button
  pdf,        // base + 'John_Paul_Semreno_Portfolio.pdf', '' hides the Portfolio PDF button
}
```

The buttons in the Hero and Contact sections appear only for fields that are not empty.

## `documents` (Resume and CV)

```js
{ label: 'Resume', file: 'John_Paul_Semreno_Resume.pdf' }
```

- `file` is the PDF name inside `public/documents/`.  Each entry becomes a "Download <label>" button in Contact.
- The downloads are public: no password. To update one, replace the PDF with the same file name and push.
- To add one, put the PDF in `public/documents/` and add a line here.
- Anything written in these PDFs is public and stays in the git history. Leave out the phone number and home address if you do not want them online.

## `about`

A list of paragraphs. Each string is one paragraph.

## `experience`

```js
{
  period: 'Jul to Aug 2026',
  title: 'Systems Administration / IT Infrastructure Intern',
  place: 'Cornersteel Systems Corporation',
  points: ['What you did.', '...'],
  journal: true,   // adds a View more button that opens the journal popup
}
```

## `journal` (in `src/journal.js`)

```js
export const journalIntro = 'One sentence shown under the popup title.'
export const journal = [
  {
    week: 1,
    date: '1 to 3 Jul 2026',
    hours: 24,
    title: 'Onboarding and Ubuntu setup',
    text: 'Short paragraph in first person.',
    tags: ['Ubuntu', 'Docker'],
    photos: [{ src: base + 'images/journal/cornersteel/ubuntu-setup.jpg', caption: 'Ubuntu Setup' }],
  },
]
```

The popup computes the totals (weeks, hours, photos) itself. `photos: []` is allowed. The completion certificate link at the end of the timeline is set by `COMPLETION_PDF` in `src/components/JournalDialog.jsx`.

## `education`

```js
{
  period: '2024 to present',
  current: true,                 // highlighted card with a "Currently studying" badge
  title: 'Diploma in ...',
  place: 'Polytechnic University of the Philippines, Sta. Mesa',
  note: 'Expected graduation: 2027',          // optional small line
  image: base + 'images/education/pup-banner.webp',   // optional photo on top
  imageAlt: 'Describe the photo',
  logo: base + 'images/education/pup-logo.webp',      // optional, beside the title
  logoAlt: 'School seal',
  highlights: ['Short bullet.', '...'],        // optional
}
```

The photo always sits above the text, never behind it. The text is also used in the Portfolio PDF (title, place, note and highlights).

## `certifications`

```js
{ name: 'Cisco Networking Academy: Networking Basics (Jun 2026)', image: base + 'images/certificates/cisco-networking-basics.jpg', badge: base + 'images/badges/networking-basics.webp' }
```

- All certifications are listed in a fixed-height scroll box. Add as many as needed.
- `image` can be a JPG or PNG (opens in a zoom dialog) or a `.pdf` (opens in a new tab).
- `badge` (optional) is the issuer's badge image in `public/images/badges/` (WebP, about 320 px). Entries with a badge appear only in the badge slider, not in the list below it, so nothing shows twice. Clicking a badge opens the certificate `image`, or the badge itself when there is no certificate image yet.
- Without `image` and `badge`, the name is plain text on the live site (and a clickable placeholder only in `npm run dev`).
- A plain string instead of an object is also accepted and shown as plain text.
- The Portfolio PDF lists names only, never the images.

## `projects`

```js
{
  title, description,              // card text
  tags: ['React', 'Vite'],         // chips on the card and in the popup
  image,                           // card and popup image, '' shows a numbered gradient
  live, code,                      // links, '' hides the button
  period, role,                    // role is optional
  status,                          // optional, shown as "Status" in the popup (for example a prototype)
  overview,                        // first paragraph in the popup (falls back to description)
  points: ['Highlight.', '...'],   // bullet list in the popup
  photos: [{ src: base + '...', caption: '...' }],   // gallery in the popup
}
```

An under construction project can leave `image` empty (a numbered gradient is shown), `tags: []`, `points: []` and `photos: []`. Nothing extra is shown in the popup.
Keep unpublished details and photos in `private/`, never in `public/` (blurring in CSS does not hide anything on a public site).

Only the first 3 projects are visible. The rest appear after View more (`useViewMore(projects, 3)` in `App.jsx`).

## `skills`

```js
{ group: 'Programming and web', items: ['HTML', 'CSS', 'JavaScript'] }
```

The first 3 groups are visible, the rest appear after View more.

## `activities` (Training and Activities)

```js
{
  type: 'Seminar',                 // small label: Training, Seminar, Webinar, Organization, Volunteer, Competition
  title: 'Name of the event or role',
  place: 'Organizer',
  location: 'City or Online',
  period: 'Mar 2026',
  image: base + 'images/activities/name.jpg',   // optional banner
  imageAlt: 'Short description',
  points: ['What you did or learned.'],
}
```

Only `type` and `title` are required. Newest first is a good order. The section and its menu link appear as soon as the list has one entry. The first 4 are visible, the rest appear after View more.

## Page title and description

`index.html` holds the browser tab title and the meta description.

## Colors and fonts

`src/index.css`: the `@theme` block and the `html` / `html.dark` variables. See [ARCHITECTURE.md](ARCHITECTURE.md#5-styling-and-theme).
