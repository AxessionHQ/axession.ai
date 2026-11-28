# Rancada website v2

This is the Plant Desk rebuild of rancada.com, scaffolded from `rancada.com/v1/` under
`../technical-specs/59-landing-page-v2/` (spec 59): an umbrella + wedge homepage ("the work behind making and moving
goods, automated", with the free Floor Truth Check as the specific way in), plus `/warehouses` and `/partners`
sub-pages. `v1/` is untouched and stays live until this site passes QA and the Founder switches the domain. See
`CLAUDE.md` for the design system and where things live, and `BUSINESS-CONTEXT.md` for the positioning. Run it with
`pnpm install` then `npx next dev -p 3001` (v1 keeps port 3000, so both can run side by side); `npx tsc --noEmit` and
`npx next build` should both pass before and after any change.

**Version control:** not yet set up for this folder (Founder decision, 2026-11-20: deferred for now). `v1/`'s own
repo (branch `main`, remote `https://github.com/Rangkada/rangkada.com.git`) is unaffected and untouched.
