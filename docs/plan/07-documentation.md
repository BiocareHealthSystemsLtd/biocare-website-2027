# 7. Documentation

The documents that let anyone at Biocare, or Claude Code, run, change and fix the site without asking the person who built it.

## Which documents, for whom

| Document | Reader | Lives in | Written in phase |
| --- | --- | --- | --- |
| `CLAUDE.md` | Claude Code | Repo root | 0, kept up to date every phase |
| `README.md` | Developer (Alex or a future one) | Repo root | 0 |
| `docs/plan/01–07` | Everyone working on the project | Repo, exported from this plan | 0 |
| `.env.example` | Developer | Repo root (names only, never values) | 0 |
| `docs/admin-guide.md` | Staff who add products and articles | Repo, plus a PDF for staff | 5 |
| `docs/enquiries.md` | Sales team | Repo, plus a one-page PDF printed for the sales desk | 3 |
| `docs/runbooks.md` | Whoever is on duty when something breaks | Repo | 6 |
| `docs/decisions.md` | Developer | Repo | Every phase |
| `docs/redirects.csv` | Developer, SEO | Repo (the source the Redirects collection is loaded from) | 5 |

Staff never need GitHub: the admin and enquiry guides are also saved as PDFs in the company shared drive.

## CLAUDE.md

Claude Code reads this file at the start of every session. It goes in the repo root as written here, and is updated at the end of each phase.

```markdown
# Biocare Health Systems website

Company website and product catalogue for Biocare Health Systems Limited, a Nairobi supplier of
laboratory diagnostics, hospital equipment and surgical supplies. Replaces the old WordPress site
at biocarehealthsystems.co.ke. Goal: rank first in Kenya for the equipment Biocare sells and turn
visitors into quote requests on WhatsApp and Gmail.

Full plan: docs/plan/01-prd.md to 07-documentation.md. Read the PRD and the phase you are on
in 06-development-plan.md before starting work.

## Stack
- Next.js 16 (App Router, Server Components, TypeScript strict) with Payload CMS 3 in the same app
  (admin at /admin)
- Neon Postgres (Payload Postgres adapter); search with Postgres full-text + pg_trgm
- Tailwind CSS v4, tokens in app/globals.css (from docs/plan/05-ui-design.md); no other UI kit
- Fonts via next/font: Archivo (headings, width 87.5) and IBM Plex Sans (body)
- Media on Cloudflare R2 through Payload's S3 storage adapter
- Forms: React Hook Form + Zod, Cloudflare Turnstile, Upstash rate limit
- Email: Nodemailer over Gmail SMTP (app password) to the company Gmail. Never Resend or SendGrid.
- WhatsApp: wa.me links with the enquiry prefilled
- Hosting: Vercel; DNS and CDN: Cloudflare; errors: Sentry; analytics: GA4 + Clarity via Tag Manager

## Commands
- npm run dev            local site at http://localhost:3000, admin at /admin
- npm run build          production build (must pass before any merge)
- npm run lint           ESLint
- npm run typecheck      tsc --noEmit
- npm test               Vitest unit tests
- npm run test:e2e       Playwright end-to-end tests
- npm run payload migrate         run database migrations
- npm run import:products -- data/products.csv   import or update products from the sheet
- npm run import:redirects -- docs/redirects.csv load the redirect map

## Folder map
- app/(site)/            public pages
- app/(payload)/         Payload admin and API routes (generated; do not hand-edit)
- collections/           Payload collections: Products, Categories, Brands, Solutions, Posts, Pages,
                         Enquiries, Redirects, Media, Users; globals/Settings.ts
- components/            site components (SpecTable, ProductCard, QuoteForm, StockBadge, TopBar...)
- lib/enquiry/           message builder, Gmail sender, WhatsApp link, reference numbers (BHS-YYYY-NNNN)
- lib/seo/               metadata helpers and JSON-LD builders
- middleware.ts          redirects from the Redirects collection (301), www to apex
- scripts/               product and redirect import scripts
- docs/                  plan, admin guide, enquiry guide, runbooks, decisions

## URLs (never change once live)
- /equipment/<category>/<product-slug>     e.g. /equipment/hematology-analyzers/dymind-dh36
- /consumables/<range-slug>
- /brands/<brand-slug>, /solutions/<slug>, /insights/<post-slug>
- /about, /service, /contact, /quote, /privacy, /terms
Any URL change needs a 301 in the Redirects collection in the same change.

## Rules
- Server-render every public page; pages must read fully with JavaScript off.
- Every public page has a unique title and description from lib/seo; products also get Product
  and BreadcrumbList JSON-LD. Never output a price unless the product's showPrice is true.
- Spec tables are real <table> markup with <th scope="row"> labels and end with the sign-off line
  from the product's specCheckedBy and specCheckedOn fields. No sign-off, no spec table.
- Every enquiry is saved to the Enquiries collection first, then emailed, then the WhatsApp link
  is shown. A failed email must never lose the enquiry.
- Colours only from the tokens. Plum for the one main action per screen. Sky, lavender and
  ecg-red never carry text on white.
- No stock photos, no AI images, no gradients, no carousels that move on their own, no emoji.
- Copy: sentence case, plain words, buttons say what happens. Banned: cutting-edge, state-of-the-art,
  seamless, elevate, empower, world-class, one-stop shop.
- Accessibility: WCAG 2.2 AA, 44 px tap targets, visible focus, alt text naming model and view,
  lang="en-KE".
- Images through next/image with sizes set; LCP image has priority. Target LCP < 2.5 s on 4G.

## Secrets
- Keys and passwords live only in .env.local (local) and Vercel environment variables.
  Never commit them, print them, put them in client code, or paste them into chat.
- Variables that reach the browser start with NEXT_PUBLIC_ and must never hold a secret.

## Working style
- Work one phase at a time from 06-development-plan.md; finish its "Done when" before moving on.
- Branch per phase (phase-2-catalogue), small commits, open a pull request, wait for review.
- Before saying a task is done: npm run lint, typecheck, test and build all pass.
- Database changes only through Payload migrations, tried on the Neon dev branch first.
- Record any decision that changes the plan in docs/decisions.md (date, decision, reason).
- Ask before adding a dependency, changing a URL pattern or touching production data.

## Current status
Phase: 0 (setup). Update this line at the end of every phase.
```

## README.md

```markdown
# Biocare Health Systems website

Next.js 16 + Payload CMS 3 site for biocarehealthsystems.co.ke.
Plan and decisions: docs/. Instructions for Claude Code: CLAUDE.md.

## You need
- Node.js 22 LTS and npm
- Git and a GitHub account with access to the repo
- Access to the Neon project, the Cloudflare account (DNS + R2) and the Vercel team
- VS Code with Claude Code, ESLint and Tailwind CSS IntelliSense

## First run
1. git clone <repo url> && cd biocare-website
2. npm install
3. cp .env.example .env.local and fill in the values (see "Environment variables" in
   docs/plan/07-documentation.md). Use the Neon dev branch, never main.
4. npm run payload migrate
5. npm run dev, then open http://localhost:3000/admin and create the first admin user
6. Optional: npm run import:products -- data/sample-products.csv for test data

## Day to day
- New work: git checkout -b phase-3-enquiries
- Before pushing: npm run lint && npm run typecheck && npm test && npm run build
- Push and open a pull request; Vercel posts a preview link on it
- Merge to main only after review; main deploys to production automatically

## Deploying
- Production: merge to main. Migrations run in the Vercel build step (payload migrate).
- Environment variables: Vercel > Project > Settings > Environment Variables
  (Production and Preview kept separate; Preview uses the Neon dev branch).
- Roll back: Vercel > Deployments > pick the last good one > Promote to Production.

## Where things are
- Public pages: app/(site)/   Admin: /admin   Content model: collections/
- Enquiry logic: lib/enquiry/   SEO helpers: lib/seo/   Redirects: middleware.ts

## Help
- Something broken: docs/runbooks.md
- Owner: Alex Mulwa, IT, Biocare Health Systems
```

## Environment variables

Names go in `.env.example`; values only in `.env.local` and Vercel. Variables starting `NEXT_PUBLIC_` reach the browser, so they never hold a secret.

| Variable | What it is | Where to get it | Secret |
| --- | --- | --- | --- |
| `DATABASE_URI` | Neon Postgres connection string (dev branch locally and on Preview, main on Production) | Neon console > Connection details | Yes |
| `PAYLOAD_SECRET` | Signs admin sessions; 32+ random characters | Generate once: `openssl rand -hex 32` | Yes |
| `NEXT_PUBLIC_SITE_URL` | `https://biocarehealthsystems.co.ke` (or the staging address) | — | No |
| `R2_ACCOUNT_ID`, `R2_BUCKET` | Cloudflare account and media bucket | Cloudflare > R2 | No |
| `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | R2 API token limited to the media bucket | Cloudflare > R2 > Manage API tokens | Yes |
| `NEXT_PUBLIC_MEDIA_URL` | Public address of the media bucket, e.g. `https://media.biocarehealthsystems.co.ke` | Cloudflare > R2 > custom domain | No |
| `GMAIL_USER` | The sales address that sends and receives enquiries | Company Gmail / Google Workspace | No |
| `GMAIL_APP_PASSWORD` | 16-character app password for that account (2-step verification must be on) | Google Account > Security > App passwords | Yes |
| `ENQUIRY_TO` | Where enquiries are delivered; comma-separate several addresses | Sales team | No |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Sales WhatsApp in international form, no plus: `254723835776` | Sales team | No |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile widget key | Cloudflare > Turnstile | No |
| `TURNSTILE_SECRET_KEY` | Turnstile server check | Cloudflare > Turnstile | Yes |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Rate limiting for forms | Upstash console | Token: yes |
| `SENTRY_DSN`, `SENTRY_AUTH_TOKEN` | Error reporting and source maps | Sentry > Project settings | Token: yes |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container (loads GA4 and Clarity after consent) | Tag Manager | No |

**If a secret leaks** (pasted in chat, committed, emailed): change it at its source straight away, update Vercel and `.env.local`, redeploy. Deleting the message or commit is not enough.

## Admin guide for staff

For anyone who adds or updates products and articles. Sign in at `biocarehealthsystems.co.ke/admin` with your own account; never share logins.

**Who can do what**

| Role | Can |
| --- | --- |
| Admin (IT) | Everything, including users, settings and redirects |
| Editor (marketing, sales lead) | Add and edit products, categories, articles and pages; publish |
| Engineer (biomedical) | Edit specs and sign them off; cannot publish other content |
| Sales | Read enquiries and mark them handled |

**Add a product**

1. Products → Create new. Fill in name, brand, model and category. The web address is made from the name; leave it unless IT asks.
2. Write a two-sentence summary: who it is for and the one thing that sets it apart. Use facts, not adjectives.
3. Add three key specs (they show on the product card) and the full spec table, grouped (Performance, Operation, Biocare service).
4. Upload photos: front view first, at least 1600 px wide, on the grey sweep. Fill in the alt text, e.g. “Dymind DH36, front view”.
5. Set stock status (In stock, On order with weeks, Discontinued with its replacement). Leave “Show price” off unless management has approved a public price.
6. Attach the brochure PDF if there is one.
7. Save as draft. The engineer then checks the specs and signs off.
8. Publish once the sign-off shows. Open the live page and check it on your phone.

**Sign off specs (engineers)**

Open the product, compare every row with the manufacturer’s datasheet and the unit itself, correct anything wrong, then tick “Specs checked”. Your name and today’s date fill in automatically and appear at the bottom of the spec table. Re-check whenever the manufacturer changes the model.

**Change or retire a product**

Never delete a product page that is live. Set it to Discontinued and pick the replacement; the page stays findable and points buyers to the new model. If it truly has to go, ask IT to add a redirect first.

**Add a redirect (IT)**

Redirects → Create new: old path (e.g. `/products?product=old-model`), new path, type 301. Test the old address in a private browser window.

**Write an article**

Posts → Create new. Pick one question a buyer actually asks (“Which autoclave size does a Level 4 hospital need?”), answer it in the first paragraph, link to 2–3 relevant products, add a real photo, and fill in the SEO title and description. Aim for 800–1,500 words. Publish two a month.

## Enquiry handling guide

A one-page guide for the sales desk. Every website enquiry arrives in two places: an email in the sales Gmail, and usually a WhatsApp message from the buyer, both carrying the same reference number (for example BHS-2027-0142).

**What arrives**

- **Gmail**: subject “\[Quote\] Dymind DH36 – St. Mary’s Hospital, Nakuru – BHS-2027-0142”, with the products, quantities, buyer’s name, phone, facility, county and message. Service requests start “\[Service\]”, and “\[Urgent\]” when a machine is down.
- **WhatsApp**: the buyer’s own message with the same details and reference, sent from their phone after the form. Some buyers skip the form and just tap “Ask on WhatsApp”; those messages name the product page they came from.

**Gmail set-up (once)**

- Filters that label `[Quote]`, `[Service]` and `[Urgent]` emails, and star `[Urgent]`.
- Labels for status: Quoted, Won, Lost.
- The WhatsApp Business app on the sales phone, with a greeting message for out-of-hours and quick replies for common answers.

**Reply times we promise on the site**

| Type | First reply |
| --- | --- |
| Urgent (machine down) | Within 2 working hours, by phone |
| Quote | Within one working day |
| Service request | Within one working day |
| Outside office hours | Next working morning; the WhatsApp greeting says so |

**Handling one enquiry**

1. Reply on the channel the buyer used (WhatsApp first if they sent one), quoting the reference.
2. Send the quote as a PDF from the usual quotation system; put the reference in it.
3. Label the email Quoted. When it closes, label Won or Lost, and in the admin mark the enquiry handled with the outcome.
4. A buyer asking for a product not on the site: tell IT, so it can be added.

**Never** ask buyers for payment details over WhatsApp, and never send a quote to a number or email different from the one in the enquiry without calling to confirm.

## Runbooks

What to do, in order, when something goes wrong. Each runbook ends with a note in `docs/decisions.md` if the fix changed anything.

| Problem | Check first | Fix |
| --- | --- | --- |
| **Enquiry emails stopped arriving** | Admin → Enquiries: are new ones saved? Sentry for “SMTP” errors | Saved but no email: the Gmail app password was revoked or 2-step verification turned off. Make a new app password, update `GMAIL_APP_PASSWORD` in Vercel, redeploy. Reply to the saved enquiries by hand meanwhile |
| **Enquiries not saved at all** | Sentry; Vercel function logs for `/api/enquiry`; Neon status page | Database down or out of quota: wait or raise the Neon plan. Form blocked: check Turnstile keys and the rate limit |
| **Site down or very slow** | Vercel status, Cloudflare status, Neon status | Last deploy to blame: Vercel → Deployments → promote the previous good one. Outage at a provider: wait, and post the phone and WhatsApp numbers on Google Business Profile |
| **A deploy broke a page** | Vercel build log, Sentry | Roll back as above, fix on a branch, check on the preview link, merge again |
| **Product photos missing** | Open a photo address directly; R2 dashboard | Wrong or expired R2 token: new token, update Vercel. Custom domain off in Cloudflare: turn it back on |
| **Search Console shows new 404s** | Search Console → Pages → Not found | Add a redirect for each (admin → Redirects); click “Validate fix” |
| **Rankings dropped suddenly** | Search Console Manual actions and Security issues; recent changes in `decisions.md`; robots.txt and `noindex` | Undo an accidental `noindex` or robots block at once. Otherwise compare dropped pages with what changed and restore it |
| **Spam enquiries flood in** | Admin → Enquiries | Tighten the rate limit, make sure Turnstile is on, add the sender’s IP to the block list in Cloudflare |
| **An admin user left the company** | Admin → Users | Remove their account the same day, change any shared passwords they knew |
| **Domain or SSL about to expire** | Cloudflare and the domain registrar (.co.ke via KENIC registrar) | Keep auto-renew on with a company card; renewal reminders go to the IT mailbox, not a personal one |

**Contacts to keep in the shared drive** (not in the repo): registrar account, Cloudflare, Vercel, Neon, Google Workspace admin, and who holds each login.

## Keeping the documentation current

- **End of every phase:** update “Current status” in `CLAUDE.md`, tick the phase in `docs/plan/06-development-plan.md`, add any decision to `docs/decisions.md`. Ask Claude Code to do it as the last step of the phase.
- **Every pull request** that changes how something works also changes its doc in the same pull request (a new environment variable means `.env.example` and the table above; a new admin field means the admin guide).
- **Every quarter:** IT re-reads the runbooks and the enquiry guide with the sales lead, removes what’s out of date and re-exports the staff PDFs.

**decisions.md format**

```markdown
## 2027-02-10: Quote-only prices at launch
Decision: no public prices; "Show price" stays off for all products.
Why: management wants pricing handled per quote while tenders are open.
Revisit: after 3 months of enquiry data.
```

**Already decided in this plan** (copy into `decisions.md` at Phase 0): rebuild from scratch on Next.js + Payload; enquiries to Gmail by SMTP and WhatsApp, no Resend; quote-only prices by default, switchable per product; top 150 products at launch, the rest in tiers; Datasheet design with colours sampled from the logo; no dark mode; old URLs kept alive by 301 redirects.
