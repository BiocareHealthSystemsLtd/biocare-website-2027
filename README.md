# Biocare Health Systems website

Next.js 16 + Payload CMS 3 site for biocarehealthsystems.co.ke.
Plan and decisions: `docs/`. Instructions for Claude Code: `CLAUDE.md`.

## You need

- Node.js 24 LTS and npm
- Git and a GitHub account with access to the repo
- Access to the Neon project, Cloudflare (DNS), Backblaze (photos) and the Vercel team
- VS Code with Claude Code, ESLint and Tailwind CSS IntelliSense

## First run

1. Clone the repo and open the folder
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in `DATABASE_URI` and `PAYLOAD_SECRET` (see
   "Environment variables" in `docs/plan/07-documentation.md`). Use the Neon dev branch, never main.
4. `npm run payload migrate`
5. `npm run dev`, then open http://localhost:3000/admin and create the first user, who becomes an admin

Uploads are kept in a local `media/` folder until the four `STORAGE_` variables are set.

## Day to day

- New work: `git checkout -b phase-3-enquiries`
- Before pushing: `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`
- Browser tests: `npm run test:e2e` (uses Edge on Windows; elsewhere run
  `npx playwright install chromium` first)
- After changing a collection: `npm run generate:types`, then
  `npm run payload migrate:create <name>` and `npm run payload migrate`
- Push and open a pull request; merge to main only after review

## Where things are

- Public pages: `app/(site)/`. Admin: `/admin`. Content model: `collections/`
- Enquiry logic: `lib/enquiry/`. SEO helpers: `lib/seo/`. Media storage: `lib/storage/`

## Guides

- Adding products and articles: `docs/admin-guide.md`
- Handling enquiries: `docs/enquiries.md`
- When something breaks: `docs/runbooks.md`
- Connecting photo storage and statistics: `docs/accounts-setup.md`

## Help

Owner: Alex Mulwa, IT, Biocare Health Systems
