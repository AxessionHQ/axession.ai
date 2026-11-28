# Axession website

The marketing site for Axession: **"We teach machines real work."** Axession captures real work done by skilled
people, with consent, and uses it to capture, simulate, train and supervise robots for robotics and AI teams, starting
with hospitality, warehouses and logistics in the Philippines.

Pages: the homepage (`/`), two sector pages (`/warehouses`, `/hospitality`), `/partners` for robotics and AI teams,
plus `/terms` and `/privacy`.

- [`BUSINESS-CONTEXT.md`](BUSINESS-CONTEXT.md): positioning, audiences and the rules every line of copy follows.
- [`CLAUDE.md`](CLAUDE.md): where things live, the design system and the commands.
- [`docs/GOOGLE_SHEETS_SETUP.md`](docs/GOOGLE_SHEETS_SETUP.md): the contact form backend.

This folder is self-contained: everything needed to build, change and deploy the site is in it.

## Run it

```bash
pnpm install
npx next dev -p 3001     # http://localhost:3001
npx tsc --noEmit         # must pass before and after any change
npx next build           # must pass before and after any change
```

Copy `.env.local.example` to `.env.local` and fill in the keys first (see `CLAUDE.md`, "Environment").

Repository: `https://github.com/AxessionHQ/axession.ai` (branch `main`).
