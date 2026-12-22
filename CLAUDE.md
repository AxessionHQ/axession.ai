# Axession website: working notes

## Context

The marketing site for Axession: **"We teach machines real work."** Positioning, audiences and copy rules are in
[`BUSINESS-CONTEXT.md`](BUSINESS-CONTEXT.md). Read it before changing any copy or page structure.

This folder is self-contained. Everything the site needs is in it; don't reach outside it for copy, assets or rules.

Positioning in one line (**broad promise, specific proof**): the hero and the four capabilities (Capture, Simulate,
Train, Supervise) are sector-neutral. The two spotlight sectors (hospitality, warehouse & logistics) appear lower on
the homepage and on their own pages, next to an open "other use cases" row. The homepage form asks "What should your
robots learn?" so any team can get in touch.

## Decisions that shape the code

- **No prices on the site.** No fees, price ranges, or `offers` in structured data.
- **Every capability carries an honest status chip** (`Pilot with partners`, `Partnering`, `Exploring`). Nothing
  unreleased gets a date. `STATUS_LABEL` in `content/home.ts` holds the default labels; cards may override the text.
- **Contact is the only call to action,** except on `/operators`, where it's the application form. The homepage uses
  the short "I'm a…" form (`simpleContact`), sent as a `call` request with the audience prefixed to the message.
  Sector pages and `/partners` use the two-option form: `partner` (the default there) or `call`. No external
  scheduling link.
- **Less text, more visuals.** Each section has a one-line answer; detail is carried by icons, figures and cards. The
  canonical definition lives in FAQ 1, the structured data, llms.txt and the page description, not as a visible
  paragraph on the homepage.
- **Answer pages are off.** `content/answers.ts` has `answerPages: []` and `ANSWER_PAGES_LIVE = false`.
- **No certification claims** (no SOC 2 or any audit report), and no "certified" or training-authority names until a
  partnership is signed.
- **No "AI" in `<h1>`, `<h2>` or `<title>`;** the AI disclosure (`AI_DISCLOSURE`) sits in the body and FAQ.
- **Never frame robots as replacing workers.** Use "take on the physical work", "safer, better work", "with consent".
- **Claims discipline.** No invented results, numbers of sites/people/clients, logos, client names or testimonials.
  Sample visuals are labelled "Illustration" or "Sample".

## Where things live

| What | Where |
|---|---|
| Homepage copy (every section, FAQ, contact copy, status labels) | `content/home.ts` |
| Site-wide definitions, company statement, tagline, `SITE_URL`, `LAST_UPDATED`, social image | `content/site.ts` |
| Sector and partner page copy | `content/warehouses.ts`, `content/hospitality.ts`, `content/partners.ts` |
| Application page copy and form options (`/operators`) | `content/operators.ts` |
| Answer pages (off; type and helpers kept) | `content/answers.ts` |
| Blog posts (Markdown + frontmatter; how-to in `content/blog/README.md`) | `content/blog/*.md`; list copy, categories and page size in `content/blog-page.ts` |
| Blog layouts (list page, card, cover/placeholder, category links, copy-link) | `components/blog/` |
| Blog loader, build-time rule checks, Markdown rendering | `lib/blog.ts`; post body styles `.rc-prose` in `styles/index.css` |
| Homepage sections | `components/homepage/` (one component per section) |
| Sector page template (hero, examples, FAQ subset, contact) | `components/sectors/SectorPageLayout.tsx` |
| Contact form and its reCAPTCHA gate | `components/homepage/ContactSection.tsx`, `ContactForm.tsx`, `RecaptchaGate.tsx` |
| Application form (`/operators`) | `components/operators/ApplyForm.tsx` (shared input styles in `components/site/formStyles.ts`) |
| Capability figures and visuals | `components/visuals/` (`CapabilityFigure`, `CapabilityExtras`, `DrawOnView`) |
| Shared primitives (Section, Container, Button, Card, DataTable, StatusTile, FaqItem, Icon) | `components/site/` |
| Header (nav in `menuData.tsx`), footer | `components/Header/`, `components/Footer/` |
| Page metadata (title, description, canonical, Open Graph, X) | `lib/metadata.ts` (`pageMetadata`), called by every page |
| Social share images (1200×630, generated at build) | `lib/og.tsx`; each route's `opengraph-image.tsx` and `twitter-image.tsx` |
| Structured data (JSON-LD graph per page type) | `lib/schema.ts`, `components/seo/JsonLd.tsx` |
| Crawl and share files | `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/manifest.ts` |
| Legal pages (copy, then layout) | `content/legal.ts`, `components/legal/LegalPage.tsx`; routes `app/terms/page.tsx`, `app/privacy/page.tsx` |
| Redirects for retired pages | `next.config.js` |
| Contact and application form backend | `google-apps-script/contact-form-v2.gs` (tabs `Contacts v2` and `Applicants`; setup in `docs/GOOGLE_SHEETS_SETUP.md`) |
| Image and video credits | `public/images/CREDITS.md` |

When copy changes, change it in `content/` first. JSON-LD, llms.txt and the share images read the same arrays, so they
stay in step.
Sector pages pick their FAQ entries from `content/home.ts`'s `faq` by exact question text, so renaming a question
means updating each page's `faqQuestions` too.

## Pages

- `/` (`app/page.tsx`): Hero → KeywordBand → Thesis → Pillars ("What we do", `#capabilities`) → Why → Sectors
  ("Where we work", `#sectors`) → OperatorsBand ("Partner with us", `#operators`) → ContactSection (short form,
  `#contact`). `Horizons.tsx` (the Now / Next / Future vision band) and `Faq.tsx` exist but aren't on the homepage.
- `/warehouses`: Warehouse & logistics sector page (partner sites and robotics teams).
- `/hospitality`: Hospitality sector page, same template as `/warehouses`.
- `/partners`: robotics and AI teams: the four capabilities, licensing (no prices) and consent.
- `/operators`: "Join the Proving Ground". Light theme: a short header, the application form centred right under it
  (`apply`, to the **Applicants** tab; roles: Proving Ground and Operations Lead, demonstrator, student, remote
  operator later), then the "we're early" note. A candidate pool, not a job opening: no pay amounts and no
  `JobPosting` markup. Linked from the footer ("Operators"); `?src=` tags the channel.
- `/terms`, `/privacy`, `/error` and the 404 page are styled to the site.
- `/blog`: post list (category links, the newest post as a wide card, then a 3/2/1-column grid). `/blog/category/<slug>`:
  one category, same layout; only categories with posts get a page. `/blog/page/<n>` and
  `/blog/category/<slug>/page/<n>`: numbered pages past `POSTS_PER_PAGE` (12). `/blog/[slug]`: one post (breadcrumb,
  title, standfirst, byline, 16:9 cover, 680px text column with "On this page" beside it on desktop, CTA,
  older/newer, related posts in the same category). `/blog/feed.xml`: RSS. Every post has exactly one category from
  the fixed list; tags are keywords only (no pages). All blog pages use the light theme (`.rc-light` under a 72px
  dark strip, as on `/operators`). Blog is linked from the footer only, not the header nav.
  Posts are Markdown in `content/blog/`, prerendered; no CMS or database. Drafts (`draft: true`) and future-dated
  posts are left out of production builds (shown in `next dev`). While no post is published, `/blog` is noindex and
  absent from the sitemap, footer and llms.txt. `lib/blog.ts` fails the build if a post breaks a copy rule (banned
  phrases, "AI" in title or `##`, description length, missing alt text, remote images).
- `/[slug]` answer pages are off; `dynamicParams` stays off, so any slug 404s.
- Retired paths (`/desk`, `/for-brokers`, `/for-carriers`, `/solution`, `/vision`) redirect permanently.

Nav: What we do · Where we work · Partner with us · Contact (all homepage anchors).

## Design system

**Single source of truth:** colour values live in `styles/index.css`, as RGB triplets (`--rc-*` on `:root`).
`tailwind.config.ts` only names them (`rgb(var(--rc-gold) / <alpha-value>)`), so the `rc` utilities support opacity
modifiers such as `text-rc-paper/85`. To change a colour, change it in `styles/index.css`. To add one, add a `--rc-*`
variable there and a matching name in `tailwind.config.ts`. Components use the names only, never raw hex.

Exceptions: the web manifest (`app/manifest.ts`) and the share images (`lib/og.tsx`) can't read CSS variables, so
they carry literal values. Keep them in step by hand.

Layout widths and the side gutter are also in `styles/index.css` (`--rc-page-width`, `--rc-content-width`,
`--rc-gutter`). Stylesheet changes reload in dev; `tailwind.config.ts` changes need a server restart.

**Dark theme ("night floor").** Token names come from an earlier light theme and were kept so no component had to be
renamed; renaming is a follow-up.

| Token | Hex | Use |
|---|---|---|
| `rc-cream` | `#0e0a06` | Page canvas (dark) |
| `rc-sand` | `#17110a` | Alternate sections |
| `rc-rule` | `#33261a` | Hairlines and borders |
| `rc-ledger` | `#2a1f14` | Grid lines |
| `rc-gold` | `#ffa259` | Headings and eyebrows |
| `rc-amber` | `#ff7a1a` | Buttons and accents (the one accent) |
| `rc-amber-text` | `#ff9a4d` | Small amber text: chips and links |
| `rc-ink` | `#f3ead9` | Strong text |
| `rc-body` | `#cdbfa8` | Body text |
| `rc-muted` | `#9c8b73` | Captions and timestamps |
| `rc-night` | `#070402` | Deepest bands (contact, operators, footer) |
| `rc-band` | `#261b10` | Mid-dark band |
| `rc-glow` | `#f0b46a` | Eyebrows on dark bands |
| `rc-closed` | `#5fbf74` | "Available" status only |
| `rc-card` | `#1a130c` | Cards and tiles |
| `rc-highlight` | `#241a10` | Highlighted table column |
| `rc-night-line` | `#3a2a18` | Lines on dark bands |
| `rc-signal` | `#3fc7a8` | Machine-vision accent: frames, scan lines, chips on art only |
| `rc-paper` | `#f3ead9` | Light text on dark bands |

Sections that switch to a light band (for example "Where we work") use the `--rc-on-light-*` variables, referenced as
`rgb(var(--rc-on-light-*))`. A whole light page (`/operators`, `/blog`, `/blog/[slug]`) instead wraps its content in `.rc-light`
(`styles/index.css`), which remaps the `rc-*` tokens to the light palette, so shared components (forms, buttons)
turn light unchanged. The fixed header stays dark: put a 72px `bg-rc-cream` strip above the light content.

Fonts: `font-sans` (Inter, the body face), `font-math` (Libertinus Math, the display serif, loaded from a stylesheet
link because `next/font` doesn't offer it), `font-mono` (IBM Plex Mono, for figures and labels), `font-jost` (Jost,
opt-in for display headings).

Rules:
- Orange (`rc-amber`) is the one accent. Buttons use dark text (`text-rc-night`) on orange, never white.
- Text contrast must reach 4.5:1: `rc-body` or lighter on canvas and sand, `rc-paper/85` on night.
- Keep the focus outline. It's global (`:focus-visible`).
- Motion: the keyword ticker (`.rc-marquee`), draw-on figures (`DrawOnView`) and the hero spotlight. Each stops for
  reduced-motion users and is armed only after JavaScript runs. No scroll-jacking or parallax.
- Visuals carry no information that isn't also in the page text.
- Sections use `scroll-mt-24` (the header is fixed).
- Tap targets are at least 44px.

## Components

- Icons are inline SVG in `components/site/Icon.tsx` (no icon library). Add a name there to add an icon.
- Default to **server components**. `"use client"` only where state, effects or browser events need it: the header,
  the contact section and form, the reCAPTCHA gate, `DrawOnView`, the footer link and the scroll helpers.
- `Button` renders a Next `Link` when given `href`, otherwise a `<button>`.
- `DataTable` is a real `<table>` in a scroll box. Give it a `caption` and `highlightColumn` where it helps.
- `StatusTile`: icon, title, line and a status chip. The whole tile is a link when `href` is set.

## Commands

```bash
pnpm install             # install (pnpm-lock.yaml is the kept lockfile)
npx tsc --noEmit         # type check (must be 0 errors)
npx next dev -p 3001     # development
npx next build           # production build; prerenders every page
npx next start           # serves the production build
npx next lint
```

QA bar for release: the type check, lint, a production build, Lighthouse mobile 90+ on performance, accessibility,
best practices and SEO for `/`, `/warehouses`, `/hospitality`, `/partners`, `/operators`, `/blog` and one published post, and a text search of the built HTML
for phrases that must not appear: `SOC 2`, `certified`, `Floor Truth`, `Plant Desk`, `training ground`, `3PL`,
`detention`, `replace` (next to workers or staff), `largest`, `cheapest`, a `$` or `₱` followed by a digit outside a
labelled sample, and `AI` inside `<h1>`, `<h2>` or `<title>`. Measure Lighthouse on a production build; `next dev`
understates performance.

## Framework notes

- **Next.js 13.5** with the App Router. Don't upgrade casually; metadata routes behave differently in later versions.
- `app/manifest.ts` (not `.json`): Next 13.5 can't build a JSON manifest in `app/`.
- Metadata: the root layout sets the title template `%s | Axession`. Pages whose title already includes the brand use
  `title: { absolute: ... }`.
- The contact form posts with `mode: "no-cors"`, so the browser can't read the script's reply. Check the sheet after
  each change to the script.
- The layout's `<main id="main">` wraps the page content. Header and footer sit outside it.

## Environment

| Variable | Used by |
|---|---|
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA gate on the contact form |
| `NEXT_PUBLIC_CONTACT_FORM_URL` | The Apps Script web app for `contact-form-v2.gs` |
| `NEXT_PUBLIC_GOOGLE_MEAS_ID` | Google Analytics |

The site owner creates `.env.local` from `.env.local.example` and sets these. Never commit keys.

## Version control

Git, branch `main`, remote `https://github.com/AxessionHQ/axession.ai`.

## Open items before launch

1. **Legal copy needs counsel.** `/terms` and `/privacy` (in `content/legal.ts`) are written for the current
   positioning under Philippine law and the Data Privacy Act, but haven't been reviewed by a lawyer. They show
   `ENTITY_PLACEHOLDER` instead of a registered name and address until the Philippine entity is registered.
2. **Hosting and domain:** where the site deploys and which domain it serves (`SITE_URL` in `content/site.ts`).
3. **Search Console and Bing Webmaster Tools:** submit the sitemap after deploy.
4. **Visual check on real phones.** Desktop Chrome has a 500px minimum window width, so phone-width screenshots from
   a desktop browser aren't reliable.

## Search, social and answer engines

- **Every page** gets its metadata from `pageMetadata()` in `lib/metadata.ts`: an absolute `<title>` that includes
  the brand, a description, a canonical URL, and Open Graph + X fields. Don't set `openGraph` or `twitter` by hand
  on a page; a page-level `openGraph` object replaces the layout's.
- **Share images** are generated per route from the page's own headline. A new page needs its own
  `opengraph-image.tsx` and `twitter-image.tsx` (copy an existing pair), or it shares without an image.
- **Structured data:** each page renders one JSON-LD graph from `lib/schema.ts` (`homepageGraph`, `sectorGraph`,
  `partnersGraph`, `operatorsGraph`, `legalGraph`). FAQPage lists only the questions visible on that page; the homepage has no FAQ,
  so it has no FAQPage. Blog: `blogIndexGraph` and `blogCategoryGraph` (CollectionPage with an ItemList of posts) and
  `blogPostGraph` (BlogPosting with `articleSection`, breadcrumb Home › Blog › Category › Post; no FAQPage). Capabilities appear as `Service` nodes with their status in the description, never with
  `offers`.
- **FAQ answers** (`faq` in `content/home.ts`) are written to be quoted on their own: each names Axession and
  stands without context. Pages pick questions by exact text, so renaming a question means updating every
  `faqQuestions` list.
- **`/llms.txt`** is a plain-text brief for AI assistants: definition, mission, capabilities with status, sectors,
  consent and licensing, the full FAQ and the page list.
- **`robots.txt`** allows everything, and names the main AI crawlers explicitly.
- After a deploy, check a share preview with the LinkedIn Post Inspector and the Facebook Sharing Debugger, and
  validate structured data with Google's Rich Results Test.
