# Axession: business context

What the company is, who the site speaks to, and the rules for every line of copy. This file is the positioning
reference for the site; when it and the copy in `content/` disagree, fix whichever is wrong and keep them in step.

## Vision, mission, purpose

- **Vision:** Emerging nations, building the automated world.
- **Mission:** We teach machines real work, then build the automation our industries run on.
- **Purpose:** people should spend their lives on work worthy of them, and developing countries should build that
  future, not just buy it.

Short public line (hero, footer, llms.txt): **"We teach machines real work."**

The canonical one-paragraph definition lives in `content/site.ts` (`CANONICAL_DEFINITION`) and is reused verbatim in
FAQ 1, the structured data, llms.txt and the page description. Change it there only.

## What Axession does

Axession is the human and data layer for physical AI. Skilled people do real work in real places (hotels, warehouses,
docks, cold rooms), and that work is turned into what robots need to learn and run:

| Capability | What it is | Public status |
|---|---|---|
| **Capture** | Real work recorded with consent: first-person video and hand tracking, including mistakes and recoveries, labelled in the buyer's format | Pilot with partners |
| **Simulate** | Sim-ready scans of real rooms, floors and stations | Exploring |
| **Train** | Teleoperated demonstrations and scored test runs (success, failure, recovery) by trained operators | Partnering |
| **Supervise** | Remote operators who step in when a robot gets stuck, and log every fix | Exploring |

The arc behind the mission, shown as Now / Next / Future:
1. **Teach (now):** capture, simulate, train and supervise robots for the teams building them.
2. **Run (next):** robots working in partner sites, with our operators alongside.
3. **Build our own (future):** automation made at home, for the industries we serve.

Nothing beyond "Now" is promised with a date.

### The edge we claim

- **Skilled people, not gig footage:** work done by trained professionals, scored against the standards they are
  trained on.
- **Real places, not labs:** many working sites, so models see scene variety they don't get in a lab.
- **The mistakes, not just the clean runs:** fumbles, re-grips and recoveries, labelled in detail.
- **Consent you can trace:** a signed agreement with every site, opt-in from every worker, faces masked, a
  chain-of-custody log for every clip.

## Who the site speaks to

| Audience | What they get | Where they land |
|---|---|---|
| **Robotics and AI teams** (the paying buyer) | Data, sim scans, teleop demonstrations and test runs, remote supervision | `/partners`, homepage |
| **Hotels and hospitality operators** | A revenue share for work their team already does, with consent; first in line when automation arrives | `/hospitality` |
| **Warehouse and logistics operators** (warehouses, plants, docks, cold storage) | The same partner-site offer | `/warehouses` |
| **Training centres and agencies** | A partner route for skilled, trained workers | Homepage "Partner with us", contact form |
| Investors, anyone else | A way to get in touch | Homepage contact form |

### Open door, narrow spotlight

- **Spotlight sectors** (marketed, with their own pages): **hospitality** and **warehouse & logistics**.
- **Other use cases** (shown as a plain chip row, no status and no claim of work done): household & care, maritime,
  cold chain, food processing, post-harvest agriculture, electronics assembly.
- The door stays open: the homepage form asks "What should your robots learn?" so any team can describe other work.
- The spotlight may change as sectors are validated. Change sectors in `content/home.ts` (`sectors`) and add or
  retire a sector page; the hero and capabilities stay sector-neutral.

### Geography

Starting in the Philippines (NCR, CALABARZON, Central Luzon, Visayas, Mindanao). "Philippines" may appear in the hero
sub-line, definitions, FAQ and the Vision band, but not in capability cards. Work outside the Philippines is "talk to
us".

## How it is sold

- **No prices on the site.** No fees, ranges or `offers` in structured data.
- **Licensing** (named on `/partners`, without prices): a non-exclusive library licence for most data, or a
  time-limited exclusive capture that returns to the library after an agreed period.
- **Partner sites** earn a share of the data revenue from work their team already does.
- **Contact** is the only call to action: a short "I'm a…" form on the homepage, and a two-option form (partner
  enquiry or a 20-minute call) on the sector and partner pages. No external scheduling link.

## Rules for copy

**Use:** teach, real work, skilled people, capture, simulate, train, supervise, consent, hotels, warehouses,
logistics.

**Never claim:**
- Work we haven't done. Every capability carries an honest status chip (`Pilot with partners`, `Partnering`,
  `Exploring`); nothing unreleased gets a date.
- Numbers of sites, hours, people, clients or results. No invented logos, client names or testimonials. Sample
  visuals are labelled "Illustration" or "Sample".
- "Certified", or the name of any training authority, until a partnership is signed.
- "Largest", "first", "cheapest", "unique".
- Any security certification (no SOC 2 or third-party audit claim).
- Phrases borrowed from competitors or reference sites ("data engine", "data foundation", "deployment layer").

**Never frame robots as replacing workers.** Frame the work as better and more dignified, paid, and done with
consent: "take on the physical work", "safer, better work", "with consent".

**AI in headlines:** no "AI" or "AI-powered" in `<h1>`, `<h2>` or `<title>`. Physical AI may appear in eyebrows,
body and keywords. The AI-use disclosure (`AI_DISCLOSURE` in `content/site.ts`) appears in the body and FAQ only.

**Sourced figures only,** each linked to its source.

**Broad promise, specific proof:** the hero and capabilities are sector-neutral; sectors and examples appear lower on
the page and on the sector pages.

## Company facts

- **Name on the site:** Axession. Domain in code: `https://axession.com` (`SITE_URL` in `content/site.ts`).
- **Entity:** a Philippine One Person Corporation is planned and not yet registered. Until it is, the legal pages and
  structured data carry no registered address (`areaServed: Philippines` stands in).
- **Data privacy:** the site and the work follow the Philippine Data Privacy Act; workers opt in, faces and trade
  secrets are masked, and sites share in data revenue.
- **Stage:** early. No paid work is shown as done, which is why every capability shows a status, not a result.
