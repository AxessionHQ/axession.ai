# Rancada: business context (summary, v2 site)

**The source of truth is still `../business-plan/40-business-plan-v6.md` (v6.1, 2026-11-12) and doc 44 v6** — but
both describe the superseded US "freight exception resolution" plan. The business direction has moved on; doc 40/44
have not been revised yet. **This file, and this site, run ahead of doc 40/44 until the 2027-01-08 gate**
(`ceo/03-decisions/2026-11-19-plant-desk-entry.md`). If this file disagrees with doc 40/44 on *positioning*, this file
and spec 59 (`../technical-specs/59-landing-page-v2/`) describe what the site actually says; doc 40/44 describe what
is still formally approved. Doc 44 v7 (drafted from spec 59's copy deck, task 09:
`ceo/13-strategy/go-to-market-marketing-sales/2026-11-20-doc44-v7-draft.md`) will replace doc 44 v6 once the
Founder approves it.

## What Rancada does (as of this site)

Rancada automates the work behind making and moving goods, starting with the proof, counts and follow-up that keep
factories and warehouses running. It captures what happens on the floor with photos, existing CCTV and documents,
checks it against the paperwork, and runs the claims and follow-up, with the client's team approving every action.

Public category: **warehouse, plant and freight operations, automated.** Headlines avoid "AI" (the body and FAQ say
it plainly, FAQ 5). The site does not position Rancada as an outsourcing/BPO company.

**Umbrella + wedge (Founder request, 2026-11-20):** the homepage states the umbrella (office, freight, floor, data,
robotics — all of "the work behind making and moving goods, automated") and routes each audience to a specific wedge:
`/warehouses` for plant and warehouse managers, `/partners` for robotics/AI/data teams. The hero changes only through
a decision; GTM experiments live on sub-pages, not the homepage.

## Who it is for

- **Core ICP:** mid-size PH manufacturers and warehouses (50–500 staff), concentrated in CALABARZON and Metro Manila.
  The buyer is the plant/warehouse manager or operations lead. Not brokers, carriers or consumers.
- **Robotics and AI teams, data buyers, CCTV installers, brokers/forwarders:** reached through `/partners`, not the
  core ICP for revenue today, but the route to the data/robotics option in the plan.
- The old US 3PL / battery-EV / hazmat ICP from doc 40 v6.1 is **retired from the public site** as of v2, though doc
  40 itself has not been formally revised.

## How it is sold

**Entry (free): the Floor Truth Check, two weeks.** Look-back (three months of disputed/short deliveries) or live
shadow (photo checkpoints at the dock, read-only access to records). Nothing is sent on the client's behalf; they
keep the report (₱ at risk, ₱ recoverable, top causes).

**Core (paid, after the check):**
1. **Loading Proof & Recovery** — photo checkpoints + CCTV clip per load, count vs. delivery receipt, shortage/damage
   claims filed and chased to payment.
2. **Inventory Truth** — counts from CCTV/photos/scans reconciled with the client's WMS/ERP/Excel; mismatches traced
   and chased with suppliers.

**Add-ons (agent-run):** supplier follow-up, inbound/import documents (BOC/PEZA, demurrage), trucks and deliveries,
freight/supplier bill checks, customer order updates. **Always included:** client portal, daily at-risk list, monthly
peso report.

**Pricing is not published on the site** (carried over from the v1 rule). Price hypothesis under test (not shown
publicly): roughly $300–800/site/month by bundle, plus a ~20–25% share of money recovered; month-to-month for
founding sites (`ceo/13-strategy/go-to-market-marketing-sales/2026-11-20-plant-desk-offering-and-launch-prep.md`).

**Roadmap, not sold today:** dock camera kit → data partnership (consented, de-identified floor video, revenue share
to the site) → robot pilot site program with robotics partners → remote robot supervision by PH operators. These
appear on the homepage only as status-labelled tiles (`available` / `pilot with partners` / `partnering`) and in full
on `/partners` — never promised with a date, never framed as replacing workers.

**Unlisted/retired:** `/desk` (v1's US Role Desk page) redirects to `/` and is dropped from the site entirely.

## Claims and tone

- Lead with what the client gets, not "AI". Keep "AI" out of headlines and `<h1>`/`<h2>`/titles; say it plainly in
  the body and FAQ, and name every model's limits (people check uncertain counts, the client's team approves).
- Sourced figures only, each linked (Kardex warehouse-leader survey; Portcalls/BOC Manila yard-use figure). No
  invented results, logos, client names or testimonials. Sample visuals (the Floor Truth report, the load case card)
  are labelled "Illustration" or "Sample", never shown as a real client's numbers.
- No prices or price ranges anywhere on the site, including structured data (`offers` omitted from the `Service`
  JSON-LD nodes).
- No SOC 2 or other certification claim.
- Robotics and floor-data language never frames automation as replacing workers: "take on the physical work",
  "safer, better work", "with consent" — not "replace your staff".

## Where this deviates from the approved plan, stated openly

- Doc 40 v6.1 §2–§5 (problem, solution, ICP), §7 (pricing), §11 (channels) still describe the US freight-exception
  plan. Not edited yet; the Plant Desk decision defers that revision until the 2027-01-08 discovery gate shows
  evidence (`ceo/03-decisions/2026-11-19-plant-desk-entry.md`).
- Doc 44 v6 (`../business-plan/44-landing-page-content-v6.md`) is the old approved copy. Doc 44 v7, drafted from this
  site's copy deck, needs Founder approval before it replaces v6 (spec 59 task 09).
- Approving spec 59 means the website runs ahead of doc 40/44 until the gate. This is a known, recorded gap, not an
  oversight.

## Where things stand (2026-11-20)

- Strategy: Plant Desk decided 2026-11-19 (medium option); narrative wording (umbrella + wedge, v3) approved
  2026-11-20. Gate 2027-01-08: ≥10 plant conversations, ≥3 confirming the pain and ~$500–1,000/month, ≥1 paid pilot or
  LOI; ≥3 of 10 open to floor capture with consent; ≥2 of 10 robotics buyers confirming paid-data/pilot demand.
- Delivery: no hires before a paid pilot. A warehouse/manufacturing ops advisor is being sought now (equity only); a
  part-time PH reviewer for evidence/counts starts only when the first live shadow begins.
- This site (`rancada.com/v2/`) is mid-build (spec 59). `v1/` stays live and unchanged until v2 passes QA and the
  Founder switches the domain.
