Paste everything below the line into Claude Code, from the project folder in VS Code.

---

We're rebuilding the Biocare Health Systems website (biocarehealthsystems.co.ke) from scratch. The full plan is in this folder: read CLAUDE.md first, then docs/01-prd.md, docs/02-tech-stack.md, docs/05-ui-design.md and docs/06-development-plan.md. Skim the audit, benchmark, MVP scope and user flows so you know the goals: rank first in Kenya for the equipment Biocare sells, send every enquiry to Gmail and WhatsApp, and never look like a template or an AI-made site.

Do Phase 0 (Setup) only, then stop for my review.

Phase 0 tasks:

1. Move the planning files into place: docs/00-audit.md to docs/07-documentation.md and docs/diagrams/ go to docs/plan/; design/ goes to docs/design/; design/biocare-logo.png is also copied to public/brand/biocare-logo.png. Keep CLAUDE.md in the root.
2. Create the app in this folder: Next.js 16 (App Router, TypeScript strict, src-less layout as in CLAUDE.md's folder map) with Payload CMS 3 installed into the same app, using the Postgres adapter. Admin at /admin. Use the current stable versions and tell me which you installed.
3. Set up Tailwind CSS v4 with the exact tokens from docs/plan/05-ui-design.md in app/globals.css, and load Archivo (width 87.5, weights 600 and 700) and IBM Plex Sans (400, 500, 600) with next/font as --font-archivo and --font-plex. Set lang="en-KE".
4. Create a placeholder home page that proves the setup: the indigo top bar, the header with the real logo and the full-width ECG line under it, one plum "Request a quote" button and one spec table row, all using the tokens. No other pages yet.
5. Payload: only a Users collection (with roles admin, editor, engineer, sales) and the Media collection wired to Cloudflare R2 through the S3 storage adapter, switched off until R2 variables exist so local work runs without them. The other collections come in Phase 1.
6. Create .env.example with every variable name from the "Environment variables" table in docs/plan/07-documentation.md, values left empty. Add .env.local to .gitignore. Then tell me which variables I must fill in .env.local to run locally (at least DATABASE_URI for the Neon dev branch and PAYLOAD_SECRET), and wait while I fill them in myself. Never ask me to paste a key, password or connection string into this chat.
7. Add the npm scripts listed in CLAUDE.md (dev, build, lint, typecheck, test, test:e2e, payload migrate). Set up ESLint, Vitest with one passing test, and Playwright with one test that the home page loads and shows "Request a quote".
8. Add a GitHub Actions workflow that runs lint, typecheck, test and build on every push and pull request.
9. Create docs/decisions.md and copy in the decisions already made (listed at the end of docs/plan/07-documentation.md), dated today.
10. git init, a sensible .gitignore, and a first commit on main. Don't push anywhere; I'll create the GitHub repo and Vercel project and give you the remote.

Before you say Phase 0 is done: run npm run lint, typecheck, test and build and show me they pass; start npm run dev and confirm the home page and /admin load; update "Current status" in CLAUDE.md. Then give me a short summary of what you built, anything you changed from the plan and why, and what I need to do before Phase 1 (create the GitHub repo, Neon branches, Vercel project, Cloudflare R2 bucket).

Rules for the whole project: follow CLAUDE.md. Ask before adding any dependency the plan doesn't name, changing a URL pattern, or touching anything outside this folder.
