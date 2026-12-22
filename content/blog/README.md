# Writing a blog post

Everything you need to write, add, publish and update a post on the Axession blog.

**How the blog works:** each post is one Markdown file in this folder (`content/blog/`). There's no CMS and no
database. When the site is built, `lib/blog.ts` reads every file, checks it against the site's rules, and makes the
post's page, share image, sitemap entry, RSS item (`/blog/feed.xml`), llms.txt entry and structured data. Adding a
file and deploying the site publishes the post.

**Contents**

1. [Quick start](#1-quick-start)
2. [Before you write](#2-before-you-write)
3. [The frontmatter, field by field](#3-the-frontmatter-field-by-field)
4. [Writing the post](#4-writing-the-post)
5. [Markdown quick reference](#5-markdown-quick-reference)
6. [Images](#6-images)
7. [Preview, review and publish](#7-preview-review-and-publish)
8. [After it's live](#8-after-its-live)
9. [Updating, renaming or removing a post](#9-updating-renaming-or-removing-a-post)
10. [Categories](#10-categories)
11. [When the build fails](#11-when-the-build-fails)
12. [Final checklist](#12-final-checklist)

---

## 1. Quick start

1. Copy `_template.md` to a new file named after your post, e.g. `how-hotels-take-part.md`. The name becomes the URL:
   `/blog/how-hotels-take-part`. Files starting with `_`, and this README, are never published.
2. Fill in the frontmatter (the block between the `---` lines at the top) and delete the `#` note lines.
3. Write the post below the frontmatter in Markdown.
4. Add any images to `public/images/blog/<slug>/`.
5. Preview it: run `npx next dev -p 3001` and open `http://localhost:3001/blog/<slug>`.
6. Get it reviewed (section 7), then change `draft: true` to `draft: false`.
7. Run `npx next build`. If it passes, commit and deploy.

---

## 2. Before you write

**Who reads the blog.** Write for one of the site's audiences (BUSINESS-CONTEXT.md, "Who the site speaks to"):

- **Robotics and AI teams**, the main buyers: what real-world data, demonstrations and test runs look like, and why
  they matter.
- **Hotels, warehouses and logistics operators** who might become partner sites: what taking part involves, how
  consent works, what they get.
- **Training centres and skilled workers**: how the work is done, paid and protected.

Pick one reader per post and ask: what will they know or be able to do after reading it?

**What makes a good topic.**

- A question one of those readers actually asks ("What does a capture session look like?").
- Something we can say from our own work, at its real status. We're early: notes on how we approach a problem are
  better than claims about results.
- One topic per post. If it needs "and" in the title, it's probably two posts.

**Voice.** Plain, specific and calm. Prefer the site's words: *teach, real work, skilled people, consent*, and the
capability names as the homepage shows them (Demonstrate, Simulate, Evaluate, Operate). Talk about robots taking on the physical work, and about safer, better work, with consent.
Avoid hype words ("revolutionary", "game-changing") and anything that sounds like an ad.

**Length.** 600–1,500 words suits most posts (about 3–7 minutes; the reading time is shown automatically). Shorter is
fine if the point is made. Longer only when the topic needs it, and then use sections so readers can skim.

---

## 3. The frontmatter, field by field

The frontmatter is the block at the top of the file between two `---` lines. Field names are case-sensitive, and the
build rejects any field not listed here (so a typo can't slip through silently).

| Field | Required | What to put |
|---|---|---|
| `title` | yes | The post's main heading and browser title. Aim for 50–60 characters, or search results cut it off. Put the important words first. No "AI". |
| `slug` | no | The URL: `/blog/<slug>`. Defaults to the file name. Lowercase letters, numbers and hyphens only. Can't be `category` or `page` (those are blog pages). **Never change it after publishing** (section 9). |
| `description` | yes | 120–160 characters. Appears in search results, on share cards, under the title on the post (the "standfirst"), and on the post's card in the list. |
| `category` | yes | Exactly one: `capture-and-data`, `hospitality`, `warehouse-and-logistics`, `consent-and-privacy` or `company` (section 10). |
| `published` | yes | `YYYY-MM-DD`, e.g. `2027-01-15`. A future date schedules the post (section 7). |
| `updated` | no | `YYYY-MM-DD`. Add it when you change a post that's already published. Shown as "Updated …" on the post. |
| `author` | no | Defaults to `Axession`. Use a person's name only if they've agreed to be named. |
| `tags` | no | A few keywords in a list: `[consent, hotels, housekeeping]`. Used in the page's metadata only; tags don't have their own pages. |
| `cover` | no | Path to the cover image, e.g. `/images/blog/<slug>/cover.jpg` (section 6). Without one, the post gets a branded placeholder. |
| `coverAlt` | with `cover` | A short description of the cover for people who can't see it. |
| `coverCaption` | no | A line shown under the cover. Label sample visuals: `"Illustration: …"`. |
| `draft` | no | `true` while writing. Drafts show in `next dev` (marked "Draft") but are never built for the live site. |

Put text values in double quotes when they contain a colon, a `#`, or start with a special character. If a value
contains a double quote, use single quotes around it instead.

**Writing a good description.** Say what the reader gets, specifically. Don't repeat the title.

- Weak: "In this post we talk about robot training data and why it matters."
- Better: "Robots learn real work from skilled people doing it in real places, mistakes and recoveries included,
  captured with consent. Here's what that means."

---

## 4. Writing the post

**Structure.**

- **Opening (2–3 sentences):** the point of the post. The description already sits under the title, so don't repeat
  it; go straight into the story, problem or example.
- **Sections:** use `##` for each section and `###` for sub-sections. Never use a single `#`: the title is the page's
  only main heading. Posts with four or more `##` sections get an automatic "On this page" list.
- **Close:** the takeaway for the reader. The "Talk to us" box, related posts and older/newer links are added below
  every post automatically, so don't add your own sign-off or contact details.

**Headings.** Make them plain and descriptive, so a reader skimming only the headings still gets the gist ("How
consent works", not "The fine print"). No "AI" in `##` headings.

**Readability.**

- Short paragraphs: 2–4 sentences, one idea each.
- Short sentences. If one runs past about 25 words, split it.
- Lists for steps, criteria or features. Bold a key phrase sparingly, not whole sentences.
- Explain a technical term the first time you use it ("teleoperation, where a trained person operates the robot
  remotely").

**Links.**

- Link to the site pages that go deeper: `/partners`, `/warehouses`, `/hospitality`, `/operators`, `/#capabilities`,
  `/#contact`, and other blog posts (`/blog/<slug>`).
- Use descriptive link text ("[how consent works](/blog/…)"), never "click here".
- Link to the source of any figure you quote (see the claims rules below). External links are fine; they open in the
  same tab.

**Claims rules.** The build checks some of these (section 11); the rest are on you and the reviewer:

- No invented results, and no numbers of sites, hours, people or clients.
- No client names, logos or testimonials unless there's written permission.
- Figures only from a published source, linked.
- Capabilities only at their current status, as shown on the homepage (`pillars` in `content/home.ts`, which is the
  source of truth). At the time of writing: Demonstrate is a *pilot with partners*; Evaluate is *partnering*;
  Simulate and Operate are *exploring*. No dates for anything unreleased.
- No "certified" or certification claims (SOC 2 etc.), no "largest", "first", "cheapest" or "unique".
- No prices.
- Never frame robots as replacing workers.
- "AI" can appear in body text, but not in the title or `##` headings.

---

## 5. Markdown quick reference

| You type | You get |
|---|---|
| `## Section heading` | A section heading (`###` for a sub-section) |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `[link text](/partners)` | a link to a page on the site |
| `[link text](https://example.com)` | a link to another site |
| `- item` (one per line) | a bulleted list |
| `1. item` (one per line) | a numbered list |
| `> A quote` | a quote, with an orange rule beside it |
| `` `code` `` | inline code |
| `---` on its own line | a horizontal divider |
| `![Alt text](/images/blog/<slug>/photo.jpg)` | an image |

Leave a blank line between paragraphs, before and after lists, and before headings.

**Tables:**

```markdown
| Task          | What's captured        |
|---------------|------------------------|
| Bed making    | Video and hand tracking |
| Pallet checks | Video and scan          |
```

**Image with a caption:** the image, then the caption in italics on the very next line (no blank line between):

```markdown
![A housekeeper smoothing a bed sheet](/images/blog/how-hotels-take-part/bed.jpg)
*Illustration: a bed-making demonstration*
```

Raw HTML (`<div>`, `<iframe>`, `<script>` and so on) is removed when the post is built. Use Markdown only.

---

## 6. Images

**Where they go.** Create a folder named after the post's slug, `public/images/blog/<slug>/`, and put the post's
images in it. Reference them from `/images/blog/<slug>/…` (leave out `public`). Images from other websites aren't
allowed; the build rejects them.

**Cover image.**

- 16:9 (landscape), at least 1440×810 pixels. It's cropped to 16:9 everywhere, so keep the subject away from the
  edges.
- The same image is used on the post and on its card in the list.
- Optional: without one, the post gets a placeholder with the category's icon.
- The post's share image (for LinkedIn, X and so on) is made automatically from the title. You don't need to make one.

**Body images.** Shown at the full width of the text column (680px). Landscape images work best; tall portrait images
take up a lot of the screen on phones.

**Files.**

- JPG for photos, PNG for diagrams or screenshots with text, WebP for either if you can export it.
- Up to 2000px wide, and ideally under 300 KB each. Body images aren't resized automatically, so large files slow the
  page down. Compress them first (for example with Squoosh or TinyPNG).
- Name files in lowercase with hyphens: `bed-making-demo.jpg`, not `IMG_2041 (1).JPG`.

**Alt text.** Every image needs it: `coverAlt` for the cover, the text in `![…]` for body images. Describe what
matters in the picture in one short sentence ("A picker scanning a box on a warehouse shelf"). Don't start with
"Image of".

**Consent and honesty.** These match how Axession treats captured work:

- Anyone recognisable in a photo must have agreed to it being published. Otherwise blur faces, or use images where
  people can't be identified.
- Mask trade secrets: screens, documents, labels and anything else a partner site wouldn't want shown.
- Label anything that isn't a real photo of real work, in its caption: "Illustration: …" or "Sample: …".
- Use only images we own or are licensed to use, and add each one to `public/images/CREDITS.md` (file, where it's
  used, source, licence).

---

## 7. Preview, review and publish

**Preview.** Run `npx next dev -p 3001` and open `http://localhost:3001/blog/<slug>`. Drafts appear there with a
"Draft" label. Also check `http://localhost:3001/blog` to see the post's card. Save the file and the page updates.

**Review.** Before a post goes live, someone other than the author should read it against section 12. In particular,
check every figure has a linked source, the capability statuses are right, and nothing names a client or partner
without written permission.

**Publish.**

1. Change `draft: true` to `draft: false`.
2. Run `npx next build`. It must finish without errors. (Stop `next dev` first: both use the same `.next` folder,
   and running them together can break the build.)
3. Commit the post and its images, and deploy.

**Scheduling.** Set `published` to a future date and `draft: false`. The post stays hidden until the first build on
or after that date. Dates are compared in UTC, so a post dated 15 January goes live at the first build from 8:00am
Philippine time on 15 January. The site only changes when it's built, so someone has to deploy on or after the date
(or the host can run a scheduled daily build).

**What happens automatically when a post goes live:**

- its page at `/blog/<slug>` and a share image made from the title;
- a card on `/blog` and on its category's page (the category page appears once it has its first post);
- entries in the sitemap, the RSS feed and `/llms.txt`;
- structured data for search engines (article, breadcrumb, category);
- the "Blog" link in the site footer, once the first post is live.

---

## 8. After it's live

- **Check the page** on the live site, on a phone as well as a computer.
- **Ask Google to index it:** in Google Search Console, paste the post's URL into the search bar at the top and choose
  "Request indexing".
- **Check the share preview** with the LinkedIn Post Inspector before sharing it there.
- **Check the structured data** with Google's Rich Results Test. It should find an "Article" and a "Breadcrumb".
- **Share it** with the plain post URL. The share card picks up the title, description and image on its own.

---

## 9. Updating, renaming or removing a post

**Updating a published post.** Edit the file and set `updated` to today's date. Readers see "Updated …", and search
engines see the post has changed. Fix typos without changing `updated`; set it when the content meaningfully changes.

**Changing the slug** breaks every existing link to the post. Avoid it. If you must:

1. Change `slug` (or rename the file).
2. Add a permanent redirect in `next.config.js`, in the `redirects()` list:
   `{ source: "/blog/old-slug", destination: "/blog/new-slug", permanent: true },`
3. If the post has images in `public/images/blog/old-slug/`, you can leave them where they are.

**Unpublishing** (temporarily): set `draft: true` and rebuild. The page then returns "not found", so only do this
briefly.

**Removing a post for good:** delete the file and its image folder, and add a permanent redirect from its URL to the
most relevant page (another post, its category page, or `/blog`), as above. Remove its images from
`public/images/CREDITS.md`.

**Changing a post's category** is safe: post URLs don't include the category, so no links break.

---

## 10. Categories

Every post has exactly one category:

| Slug | Name | For posts about |
|---|---|---|
| `capture-and-data` | Capture & data | How work is captured and turned into data: video, hand tracking, labelling, demonstrations, test runs, scans |
| `hospitality` | Hospitality | Hotel and hospitality work, and hospitality partner sites |
| `warehouse-and-logistics` | Warehouse & logistics | Warehouses, plants, docks, cold storage, and partner sites there |
| `consent-and-privacy` | Consent & privacy | Site agreements, worker opt-in, masking, privacy law, data handling |
| `company` | Company notes | News about Axession itself, the team, partnerships and announcements |

**If a post fits two,** pick the one the reader would look under. A post about consent at a hotel goes in *Consent &
privacy* if consent is the point, *Hospitality* if the hotel work is. Use `tags` for the other angle.

**Adding a category.** Ask a developer, or:

1. Add an entry to `blogCategories` in `content/blog-page.ts`: a `slug`, a `name` and a `description` (120–160
   characters, used as the category page's search description).
2. Give it an icon for the placeholder cover in `CATEGORY_ICON` in `components/blog/PostCover.tsx` (icon names are
   in `components/site/Icon.tsx`). Without one it falls back to a generic book icon.
3. Add it to the table above and to the `category` note in `_template.md`.

Its page (`/blog/category/<slug>`) appears once it has a post. Don't change a category's slug once it has published
posts (its page's URL would change); renaming its `name` is fine.

---

## 11. When the build fails

`npx next build` stops if a post breaks one of the rules below, and lists every problem in that file, for example:

```text
Error: content/blog/how-hotels-take-part.md breaks the blog rules:
  - description is 94 characters; keep it 120–160
  - heading "## Our AI approach" contains "AI"
  - "certified" (no certification claims)
```

In `next dev` the same message shows as an error overlay in the browser. Fix the post and save; don't change the
rules to get around it.

**What the build checks:**

- `title`, `description`, `category` and `published` are present; no unknown fields.
- `description` is 120–160 characters; dates are `YYYY-MM-DD`; `updated` isn't before `published`.
- `category` is one from the list; the slug is lowercase with hyphens and isn't `category` or `page`; no two posts
  share a slug.
- No "AI" in the title or `##` headings; no `#` headings in the body.
- Images are local (under `/images/blog/`) and have alt text; a `cover` has a `coverAlt`.
- None of these words or phrases anywhere in the post: `SOC 2`, `certified`, `Floor Truth`, `Plant Desk`,
  `training ground`, `3PL`, `detention`, `largest`, `cheapest`, `unique`, `data engine`, `data foundation`,
  `deployment layer`, a `$` or `₱` followed by a number, or "replace" near workers, staff, people or jobs.

**Other common problems:**

- *The post doesn't appear on the live site:* check `draft: false`, and that `published` isn't in the future.
- *A YAML error about the frontmatter:* usually an unquoted value containing a colon. Put the value in double quotes.
- *An image doesn't show:* check the path starts with `/images/blog/` (not `public/`) and the file name matches
  exactly, including upper or lower case.

---

## 12. Final checklist

**Content**

- [ ] Written for one clear reader, on one topic.
- [ ] Title about 50–60 characters, important words first, no "AI".
- [ ] Description 120–160 characters, specific, not a repeat of the title.
- [ ] The opening makes the point in 2–3 sentences.
- [ ] Plain `##` headings; short paragraphs; lists where they help.
- [ ] Links to the relevant site pages; descriptive link text.

**Claims**

- [ ] Every figure has a linked source; no invented results or counts.
- [ ] Capabilities described at their current status, with no dates.
- [ ] No client or partner names, logos or quotes without written permission.
- [ ] No prices, certifications or "largest/first/cheapest/unique".
- [ ] Robots take on the physical work; they never replace workers.

**Images**

- [ ] Cover is 16:9, at least 1440×810, with `coverAlt` (or no cover, for the placeholder).
- [ ] Every image has alt text, is compressed, and lives in `public/images/blog/<slug>/`.
- [ ] People shown have agreed, or can't be identified; trade secrets masked.
- [ ] Illustrations and samples labelled as such; images added to `public/images/CREDITS.md`.

**Publishing**

- [ ] Correct `category`, `published` date and `tags`.
- [ ] Previewed in `next dev` on desktop and at phone width.
- [ ] Reviewed by someone other than the author.
- [ ] `draft: false`; `npx next build` passes; committed and deployed.
- [ ] After deploy: indexing requested in Search Console, share preview checked.
