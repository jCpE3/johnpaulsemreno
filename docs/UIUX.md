# UI and UX

The design language of the portfolio: what it looks like, why, and the rules to keep new work consistent. Code details are in [ARCHITECTURE.md](ARCHITECTURE.md).

## 1. Principles

1. Calm and fast. Motion supports the content and never blocks it.
2. One look in light and dark. Same layout, only the color tokens change.
3. Content first. A visitor should find About, Projects, Certifications and the Resume within two taps.
4. Works everywhere. Phone first, then tablet and desktop. Touch screens never get stuck hover states.
5. Respect the visitor. "Reduce motion" is honored, weak devices get a lighter look, downloads are simple.

## 2. Visual style

PlayStation menu feel: deep navy, soft glowing waves, thin glowing lines, rounded translucent cards.

| Token | Use |
| --- | --- |
| `--color-accent`, `--color-accent-ink` | Buttons, bullets, active link, glow |
| `--color-card` | Translucent card background |
| `--color-line`, `--color-edge` | Borders and dividers |
| `--color-surface` | Page base color |
| `--stage-*`, `--wave*` | Background gradient and waves |

Light values are on `html`, dark overrides on `html.dark`. Change the look in those variables only.

Typography: JetBrains Mono Variable everywhere. Section titles are `// Title` with an underline bar as wide as the title.

## 3. Layout and breakpoints

| Width | Layout |
| --- | --- |
| Up to 640 px (phone) | One column. Hero centered with the photo between greeting and text. About as a sandwich with speech bubbles. Header solid, name and Resume button swap. Menu opens as a panel |
| 640 to 1023 px (tablet) | Two columns where it helps. Resume button shown as an icon |
| 1024 px and up (desktop) | Education in two equal cards. About with the portrait in the middle and text cards on both sides, arrows toward the photo |
| 1280 px and up | Resume button with its label |

Content width is capped so lines stay readable. Spacing follows the Tailwind scale.

## 4. Page flow (information architecture)

Hero, About, Experience, Education (with certifications and badges), Projects, Skills, Training and Activities, Contact. A section shows only when it has content. The header menu mirrors the same list.

Primary actions: Download Resume (header and Contact, only one visible at a time), open a project, open a certificate, contact links.

## 5. Components and patterns

- Buttons: `solid` (main action) and `outline` (secondary), from `src/ui.js`. Press shrinks slightly, hover lifts.
- Cards: `panel` class, translucent, thin border. The whole project card is clickable.
- Popups: native `<dialog>`. Full screen on phones, centered sheet on larger screens. Esc and the backdrop close them. Focus returns to the opener.
- Lists: first items always visible, the rest slide open with View more.
- Certificates: text only, or a button that opens a zoomable image, or a PDF link. Badges sit in a swipeable slider.
- Resume button in the header: a white diagonal stripe sweeps across now and then. It fades out when the Contact section is on screen.

## 6. Motion

| Effect | Where | Rule |
| --- | --- | --- |
| Opening screen | Loader | About 3 s, logo drawn, then the page fades in |
| Waves | Background | Slow, never faster than the content can be read |
| Reveal | Sections and cards | Once, 0.4 to 0.6 s, from below, left or zoom |
| Float and breathe | About cards, portrait | Small, slow, transform only |
| Fade swap | Header name and Resume | 1 s cross-fade, no resize |
| Dialog | Popups | Fade and rise using CSS |

Rules: animate `transform` and `opacity` only, no layout animation, always add a reduced motion fallback, hover effects only under `@media (hover: hover)`.

## 7. Accessibility

- Text and buttons use the theme tokens in both themes. A formal contrast audit (for example Lighthouse) is still to do.
- Keyboard: every control is a real button or link with a visible focus ring. Closed collapsibles are `inert`.
- Images have `alt` text. Decorative SVG is `aria-hidden`.
- Reduced motion: animations off, loader shortened.
- Icon buttons are 40 px on phones and 36 px from the `sm` breakpoint up.
- The theme is saved but the page works if storage is blocked.

## 8. Performance as UX

60 fps is the goal. Blur is removed on phones and weak devices, background animation pauses under popups, and the loader waits for fonts and the Hero photo so nothing jumps after the page appears. Details: ARCHITECTURE.md, section 11.

## 9. Checklist for a new UI piece

1. Uses `ui.js` classes and theme tokens, no hard coded colors.
2. Looks right at 375, 768 and 1440 px, light and dark.
3. Hover only inside `(hover: hover)`.
4. Animates `transform` and `opacity` only, with a reduced motion fallback.
5. Reachable and usable with the keyboard.
