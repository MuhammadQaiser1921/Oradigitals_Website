# OraDigitals design system

The rules every page follows. The values live as CSS variables at the top of `public/express.css`; use the variable, not the raw value. When something new does not fit these rules, change this file first.

## Brand and tone

- An Oracle ERP and integration partner for growing businesses: calm, precise, trustworthy. Not a flashy agency.
- Plain, specific, true copy. Say what we built and what changed. No claims we cannot back up ("world-class", "24/7", "thousands of", unconfirmed figures).
- One team, one voice: "we", short sentences, sentence case for subheadings.

## Colour

| Role | Variable | Value | Use |
|---|---|---|---|
| Brand navy | `--primary` | `#284763` | Buttons on light backgrounds, links, outline buttons, icons |
| Navy hover | `--primary-hover` | `#1c344a` | Hover and pressed states of navy elements |
| Deep navy | `--navy-950` / `--ink` | `#0b1825` / `#0f1c28` | Heroes, footer, closing call-to-action band |
| Orange | `--accent` | `#f09b4a` | The main action only: header button, hero and closing-band buttons, highlights on dark backgrounds |
| Orange text | `--accent-text` | `#b45f14` | Orange text or icons on light backgrounds (bright orange is too faint on white) |
| Text on orange | `--on-accent` | `#0b1825` | Text and icons on orange buttons (never white: 2.2:1) |
| Headings | `--text` | `#0f1c28` | All headings and strong text. Never pure black |
| Body text | `--text-body` | `#334155` | Paragraphs |
| Muted text | `--text-muted` | `#64748b` | Subheadings, captions, labels on light backgrounds only |
| Page background | `--bg` | `#f4f6f9` | Default section background |
| Alternate background | `--bg-section` | `#eaeef3` | A section that needs to stand apart |
| Surface | `--surface` | `#ffffff` | Cards, forms, panels |
| Border | `--border` / `--border-strong` | `#e2e8f0` / `#cbd5e1` | Card and input borders; strong for hover |
| Success | `--success` | `#0f766e` | Form confirmations and valid-field ticks |
| Error | `--danger` | `#b91c1c` | Form errors only |

Rules:
- Orange means "act here". If more than one orange button is visible at once, one of them is wrong.
- Text must reach 4.5:1 contrast (3:1 for large headings and icons). Muted grey is for light backgrounds only; on navy use `#9fb0c3` or lighter.
- Greys are navy-tinted (slate). Do not introduce green or warm greys.
- WhatsApp green (`#1f9d55`) is used only on the floating WhatsApp button.

## Typography

- Font: Inter (served from `public/fonts`), weights 400-800. Rubik Black only for the footer wordmark.
- Page title (h1 in heroes): `clamp(2.3rem, 4.4vw, 3.6rem)`, weight 800, white on navy.
- Section heading (h2): `clamp(1.8rem, 3.2vw, 2.6rem)`, weight 700, letter-spacing -0.02em, in two parts:
  - main line in `--text`;
  - second line (`titleSub`) in `--text-muted`, weight 500, sentence case, no full stop.
- Card title (h3): 1.15-1.3rem, weight 600-700.
- Body: 1rem (16px), line-height 1.6-1.7. Small text never below 12px (0.75rem), including on phones.
- Labels and chips: 0.75-0.8rem, weight 600.

## Spacing and layout

- Content width: `.container`, `min(1300px, 92vw)`.
- Section padding: `clamp(3.5rem, 6vw, 5.5rem)` top and bottom. Do not add extra margins between sections.
- Gaps: 1rem inside small groups, 1.5-2rem between cards, 3rem between columns.
- Grids: 2, 3 or 4 columns on desktop; 1 column on phones (under 640px).
- Text columns stay under ~70 characters wide; wide layouts split heading left / content right (see the FAQ).

## Shape and depth

| Element | Radius | Shadow |
|---|---|---|
| Buttons | `--radius` (8px) | none; orange buttons get a soft orange glow on hover |
| Inputs | `--radius` (8px) | focus ring `0 0 0 3px var(--primary-glow)` |
| Cards, panels, photos in cards | `--radius-2xl` (16px) | `--shadow-md`, `--shadow-lg` on hover |
| Chips, filters | 999px (pill) | none |
| Icon tiles | `--radius` (8px) | none |

## Components

- **Buttons** (`.btn`): 8px radius, weight 600, padding 0.75rem 1.5rem (about 46px tall).
  - `btn-primary`: navy on light backgrounds; orange (weight 700, dark text) in heroes and the closing band.
  - `btn-outline`: navy border and text; light navy fill on hover. White outline on dark backgrounds.
  - Every button presses in slightly when clicked (`scale(0.97)`).
- **Main call to action**: "Book a Free Consultation" (header: "Book a Consultation"). Service pages may use a page-specific label, but it always goes to `/contact`.
- **Cards** (`.card`): white, 1px border, 16px radius, lift 4px on hover.
- **Section header** (`partials/section-header.ejs`): two-part heading plus optional description. No eyebrow labels above headings.
- **Closing band** (`components/cta.ejs`): dark navy gradient, white heading, one orange button.
- **FAQ** (`components/faq.ejs`): heading left, questions right on wide screens; first question open; outputs FAQPage data for search.
- **Forms**: labels above fields, required fields marked, inline error under the field, teal tick when valid, reply promise ("we reply within one working day") near the submit button.

## Imagery

- Real photographs of our team and office, and real screenshots of software we built. No stock people, no AI-generated faces.
- Screenshots show demo data only, unless the client has approved real data.
- Team photos: 600x720 JPG, plain light background, head and shoulders.
- Every `<img>` gets width and height (templates use `imgSize(src)`), alt text for meaningful images and `alt=""` for decorative ones.
- After adding or replacing a photo, run `npm run webp` with the site running, then restart the server.

## Motion

- Purposeful and quiet: 150-300ms for hovers and presses, up to 700ms for reveals, ease-out curves.
- Scroll reveals fade content up once; nothing already on screen at load is hidden.
- The integration map is the one signature animation (lines draw in, then signals travel).
- Everything respects `prefers-reduced-motion`: no reveals, no tilting, no travelling signals.

## Accessibility and performance checklist (before shipping a page)

- Lighthouse accessibility 100, performance 95+ (run on the page in Chrome DevTools).
- No horizontal scrolling at 390px wide; tap targets about 44px.
- Contrast passes (see Colour rules); headings in order (one h1, then h2, h3).
- Images sized, compressed (WebP copy made) and lazy-loaded below the fold.
- `npm test` passes.
