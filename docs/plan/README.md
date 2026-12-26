# Biocare Health Systems website: planning package

Everything needed to rebuild biocarehealthsystems.co.ke from scratch with Claude Code in VS Code.

## What's inside

| File | What it is |
| --- | --- |
| `CLAUDE-CODE-PROMPT.md` | The prompt to paste into Claude Code to start Phase 0 |
| `CLAUDE.md` | Standing instructions Claude Code reads every session (goes in the project root) |
| `docs/00-audit.md` | Audit of the current website |
| `docs/00b-benchmark.md` | Benchmark against Chemoquip and other Kenyan medical equipment suppliers |
| `docs/01-prd.md` | Product requirements |
| `docs/02-tech-stack.md` | Tech stack, third-party tools and APIs |
| `docs/03-mvp-scope.md` | What launches first and what waits |
| `docs/04-user-flows.md` | User flow maps |
| `docs/05-ui-design.md` | UI design plan: Datasheet look, logo colours, typography, spacing, Tailwind tokens |
| `docs/06-development-plan.md` | Nine-week phased plan, data and SEO migration, launch checklist |
| `docs/07-documentation.md` | README, environment variables, admin and sales guides, runbooks |
| `docs/diagrams/` | Architecture and flow diagrams (PNG; the docs also hold Mermaid versions) |
| `design/style-preview.html` | Style tile: palette, type, buttons, product cards, spec table, quote form, phone view. Open in a browser (needs internet for the fonts) |
| `design/biocare-logo.png` | Company logo |

## How to start

1. Create an empty folder, e.g. `C:\Projects\biocare-website`, and unzip this package into it.
2. Create a free Neon project with a `dev` branch, and copy its connection string. You'll put it
   in `.env.local` yourself when Claude Code asks; never paste it into the chat.
3. Open the folder in VS Code, start Claude Code in the terminal, and paste the prompt from
   `CLAUDE-CODE-PROMPT.md`.
4. Review Phase 0 when Claude Code stops, then ask it to continue with Phase 1, and so on
   through `docs/06-development-plan.md`.

## Decisions already made

- Rebuild from scratch on Next.js 16 + Payload CMS 3, hosted on Vercel, database on Neon
- All enquiries go to the company Gmail (SMTP) and WhatsApp; no Resend
- Quote-only prices by default, switchable per product
- Top 150 machines at launch with signed-off spec tables; the rest of the catalogue in tiers
- Datasheet design with every colour sampled from the Biocare logo; no dark mode
- Every old URL kept alive with a 301 redirect

Open questions (product list, licence numbers, client names, photos) are listed in `docs/01-prd.md`.
