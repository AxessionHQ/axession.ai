# Rancada website (rancada.com/v2): working notes

## Context

This is the build described in `../technical-specs/59-landing-page-v2/` (spec 59), under the Plant Desk decision
(`ceo/03-decisions/2026-11-19-plant-desk-entry.md`) and the v3 umbrella + wedge narrative
(`ceo/13-strategy/vision/2026-11-19-narrative-and-pitch.md`, §"v3"). Read spec 59's `specs/00-design.md` before
changing copy or structure; it is the copy deck and the rulebook, not this file.

**`rancada.com/v1/` is a separate, untouched copy.** It stays live until this site passes QA and the Founder switches
the domain (spec 59, task 08). Do not reach into `v1/` from here.

Positioning in one line (**umbrella + wedge**): the homepage hero states the umbrella — the work behind making and
moving goods, automated: warehouse and plant operations, freight follow-up, real-world data capture, robotics. The
sub-headline and primary CTA state the wedge — what a PH plant or warehouse manager can buy today: the free Floor
Truth Check, then Loading Proof & Recovery and Inventory Truth. **The hero changes only through a decision;** GTM
experiments get their own sub-pages (`/warehouses`, `/partners`), never the homepage.

ICP: mid-size PH manufacturers and warehouses (50–500 staff, CALABARZON + Metro Manila), plus robotics/AI teams and
data buyers reached through `/partners`. Not brokers, carriers, consumers, or a BPO/staffing page.

## Deviation from doc 40/44 (stated openly)

Doc 40 v6.1 and doc 44 v6 still describe the old US "freight exception resolution" story. The Plant Desk decision
defers the doc 40 revision until the 2027-01-08 gate (spec 59 README). This site runs ahead of doc 40/44 until then.
Doc 44 v7 is drafted from spec 59's copy deck (task 09, draft: `ceo/13-strategy/go-to-market-marketing-sales/2026-11-20-doc44-v7-draft.md`) and needs Founder approval before it replaces doc 44 v6.

## Decisions that shape the code (2026-11-19/20)

- **No prices on the site.** No dollar figures for Rancada's fees, price ranges, or `offers` in structured data.
  Sourced figures are fine (Kardex inventory survey, Portcalls/BOC yard-use figure), each linked.
- **The entry offer is the free two-week Floor Truth Check** (look-back or live shadow). Nothing is sent on their
  behalf; they keep the report.
- **The contact section takes three request types:** `floor_check` (the default), `partner`, `call`. No external
  scheduling link.
- **Robotics and real-world data appear on the homepage,** as status-labelled tiles low on the page (`available`,
  `pilot`, `partnering`) — a change from v1, where anything unreleased was kept off the public site entirely.
- **Less text, more visuals.** Each section has a one-line answer; detail is carried by icons, steps, a report
  preview and a comparison table. The canonical definition stays in FAQ 1, the structured data, llms.txt and the page
  description, not as a visible paragraph.
- **Answer pages are off.** `content/answers.ts` is `ANSWER_PAGES: []`, `ANSWER_PAGES_LIVE = false`. The v1 freight
  answer pages are not carried over.
- **No certification claims.** No SOC 2 or any third-party audit report claim.
- **No "AI" in headlines or titles;** disclose it in the body and FAQ (FAQ 5).
- **Never frame robotics as replacing workers.** Use "take on the physical work", "safer, better work", "with
  consent" — never "replace your staff".
- **Claims discipline.** No invented results, logos, client names or testimonials. Sample visuals are labelled
  "Illustration" or "Sample". Anything not available today carries a status chip; no dates promised.

## Where things live

| What | Where |
|---|---|
| Homepage copy (every section, FAQ, pricing without figures) | `content/home.ts` |
| Site-wide definitions, company statement, `SITE_URL`, `LAST_UPDATED` | `content/site.ts` |
| `/warehouses` and `/partners` copy | `content/warehouses.ts`, `content/partners.ts` |
| Supporting answer pages (off; kept for the type, not published) | `content/answers.ts` |
| Homepage sections | `components/homepage/` (server components, one per section) |
| Contact form (client) and its reCAPTCHA gate | `components/homepage/ContactSection.tsx`, `ContactForm.tsx`, `RecaptchaGate.tsx` |
| Product visuals (load case card, Floor Truth report, status tile, capture loop) | `components/visuals/`, `components/site/StatusTile.tsx` |
| Shared primitives (Section, Container, Button, Card, DataTable, StatTile, FaqItem) | `components/site/` |
| Header, footer | `components/Header/`, `components/Footer/` (footer link is `TrackedLink`, the only client part) |
| Structured data (JSON-LD graph) | `lib/schema.ts`, `components/seo/JsonLd.tsx` |
| Crawl and share files | `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/opengraph-image.tsx`, `app/manifest.ts` |
| Legal pages | `app/terms/page.tsx`, `app/privacy/page.tsx` (floor-capture sections added, spec 59 §11) |
| Contact form backend | `google-apps-script/contact-form-v2.gs` (new tab `Contacts v2`; v1's script and tab untouched) |

When copy changes, change it in `content/` first. JSON-LD and llms.txt read the same arrays, so they stay in step.

## Design system

Carried over unchanged from v1. **Single source of truth:** colour values live in one place, `styles/index.css`, as
RGB triplets (`--rc-*` on `:root`). `tailwind.config.ts` only names them (`rgb(var(--rc-gold) / <alpha-value>)`), so
the `rc` utilities support opacity modifiers such as `text-rc-cream/85`. To change a colour, change it in
`styles/index.css`. To add one, add a `--rc-*` variable there and a matching name in `tailwind.config.ts`. Components
use the names only, never raw hex.

Exceptions: the OpenGraph image (`app/opengraph-image.tsx`) and the web manifest (`app/manifest.ts`) can't read CSS
variables, so they carry literal values. Keep those in step by hand.

The card shadow is a plain rule, `.rc-card-shadow`, in `styles/index.css`.

Layout widths are also in `styles/index.css`: `--rc-page-width` (header, footer, hero) and `--rc-content-width`
(sections below the hero). Change them there. Stylesheet changes reload in `npm run dev`; `tailwind.config.ts` changes
do not, and need a server restart.

Tokens (the `rc` names; values are in `styles/index.css`). The table below predates task 13; the values in `styles/index.css` are the truth:

| Token | Hex | Use |
|---|---|---|
| `rc-cream` | `#fbfaf5` | Page canvas |
| `rc-sand` | `#f6efe2` | Alternate sections |
| `rc-rule` | `#e2d3b8` | Hairlines, card borders |
| `rc-ledger` | `#efe6d6` | Grid lines (`.bg-ledger`) |
| `rc-gold` | `#854d0e` | Headings, eyebrows |
| `rc-amber` | `#b45309` | Buttons, borders, accents. **Not for small text on sand** |
| `rc-amber-text` | `#92400e` | Small amber text (labels, links on sand, "pilot"/"partnering" status chips) |
| `rc-ink` | `#3f2a0c` | Strong text |
| `rc-body` | `#5c3d12` | Body text |
| `rc-muted` | `#7c5a2b` | Captions, timestamps |
| `rc-night` | `#2b1804` | Dark bands (`rc-night` class adds the lighter focus ring; the Partners band) |
| `rc-glow` | `#f0b46a` | Eyebrows on dark bands |
| `rc-closed` | `#2f6b3a` | "Closed / recovered" and "available" status only |
| `rc-card` | `#fffdf8` | Cards and tiles |
| `rc-highlight` | `#fbf1e1` | Highlighted table column |
| `rc-night-line` | `#5a3a14` | Lines on dark bands |

Fonts: `font-math` (Libertinus Math, the display serif, loaded from a stylesheet link because `next/font` doesn't offer
it), `font-sans` (Inter, the default body face), `font-mono` (IBM Plex Mono, for case IDs, times, amounts and figures).

Rules:
- Dark theme only ("night floor", task 13). Token names come from the old light theme and were kept on purpose so no component had to be renamed: `rc-cream` is now the dark page canvas, `rc-sand` the alternate surface, `rc-night` the deepest band, and `rc-paper` (new) the light text on dark bands. Renaming them is a follow-up.
- Orange (`rc-amber`) is the one accent. Buttons use dark text (`text-rc-night`) on orange, never white.
- Text contrast must reach 4.5:1. Use `rc-body` or lighter on canvas and sand (task 13: dark theme), and `rc-paper/85` on night.
- Keep the focus outline. It's global (`:focus-visible`).
- Motion: step reveal (`RevealSteps`), the keyword ticker (`.rc-marquee`) and the hero spotlight. Each stops for reduced-motion users; the reveal is armed only after JavaScript runs. No scroll-jacking or parallax.
- Visuals are HTML, not images, and their information is also in the page text.
- Sections use `scroll-mt-24` (the header is fixed).

## Components

- Icons are inline SVG in `components/site/Icon.tsx` (no icon library). Add a name there to add an icon (v2 adds
  `box`, `camera`, `robot`, `scan`, `hand`).
- Default to **server components**. Add `"use client"` only for state, effects or browser events: the header, the
  contact form, the reCAPTCHA gate, the reveal wrapper, the footer link and the scroll-up helper.
- `Button` renders a Next `Link` when given `href`, otherwise a `<button>`. It accepts `onClick` for client parents.
- `DataTable` is a real `<table>` in a scroll box. Give it a `caption` and `highlightColumn` where it helps.
- `StatusTile` (new, `components/site/StatusTile.tsx`): icon, title, line, status chip from `STATUS_LABEL`. The whole
  tile is a link when `href` is set.
- Each homepage section uses `Section`, and its `lead` is the spec 59 copy deck's direct answer, word for word.

## Pages

- `/` is `app/page.tsx`: Hero, Statement, Automate, Problem, HowItWorks, FloorCheck, Services, WorksWith, Partners
  band, Security, Pricing, Faq, ContactSection (spec 59 §3 order).
- `/warehouses`: the specific wedge for PH plant and warehouse managers (spec 59 task 07).
- `/partners`: robotics, AI, data and channel partners (spec 59 task 07).
- `/[slug]` answer pages are off (`ANSWER_PAGES_LIVE = false`); `dynamicParams` stays off, so any slug 404s.
- `/terms`, `/privacy`, `/error`, and the 404 page are restyled to the site; `/privacy` carries the floor-capture
  additions (spec 59 §11).
- `/desk` (v1's US Role Desk) redirects to `/` (`next.config.js`, decision L4).

## Commands

```bash
pnpm install             # install (pnpm-lock.yaml is the kept lockfile; no package-lock.json here)
npx tsc --noEmit         # type check (must be 0 errors)
npx next dev -p 3001     # development (v1 runs on 3000; keep v2 on 3001 so both can run side by side)
npx next build           # production build; prerenders every page
npx next start           # serves the production build
npx next lint
```

QA bar for release (spec 59 §12 / task 08): the type check, lint, a production build, Lighthouse mobile 90+ on
performance/accessibility/best-practices/SEO for `/`, `/warehouses`, `/partners`, and a text search of the built HTML
for forbidden phrases (`SOC 2`, `Exception Intelligence`, `Shadow Desk`, `3PL`, `detention`, a `$` or `₱` followed by
a digit outside a labelled sample, `AI` inside `<h1>`/`<h2>`/`<title>`).

## Framework notes

- **Next.js 13.5.6** with the App Router, carried over from v1. Don't upgrade casually; metadata routes behave
  differently in later versions.
- `app/manifest.ts` (not `.json`). Next 13.5 can't build a JSON manifest in `app/`.
- Metadata: the root layout sets the title template `%s | Rancada`. Pages that already include the brand use
  `title: { absolute: ... }`.
- The contact form posts with `mode: "no-cors"`, so the browser can't read the script's reply. Check the sheet after
  each change to the script.
- The layout's `<main id="main">` wraps the page content. Header and footer sit outside it.

## Environment

| Variable | Used by |
|---|---|
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA gate on the contact form |
| `NEXT_PUBLIC_CONTACT_FORM_URL` | v2's own Apps Script endpoint (`contact-form-v2.gs`), separate from v1's |
| `NEXT_PUBLIC_GOOGLE_MEAS_ID` | Google Analytics |

The Founder creates `v2/.env.local` from `.env.local.example` and sets these; the AI CEO never handles keys.

## Version control

As of this scaffold (spec 59 task 01), `v2/` is **not yet under git**. `v1/`'s repo (`rancada.com/v1`, branch `main`,
remote `https://github.com/Rangkada/rangkada.com.git`) is untouched and unaffected. The Founder will decide and set up
version control for `v2/` separately.

## Open items before launch

1. **Legal copy needs counsel.** `/terms` and `/privacy` carry a placeholder registered address and governing law
   until PH registration completes (decision L6, T-026). Flagged in code only, not on the page.
2. **Hosting and cutover (decision L5):** where v2 deploys and how the domain switches from v1 — Founder states this
   in spec 59 task 08.
3. **Google Search Console and Bing Webmaster Tools:** submit the sitemap after deploy.
4. **Visual check on real phones.** Desktop Chrome has a 500px minimum window width, so phone-width screenshots from
   a desktop browser aren't reliable.
