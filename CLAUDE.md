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
- Media on Backblaze B2 (private bucket) through Payload's S3 storage adapter; see lib/storage/media.ts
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
- npm run content:load   first texts, item lists and articles from content/ into the admin (skips what exists)
- npm run import:products -- data/products.csv   import or update products from the sheet (first 45: content/products.csv)
- npm run import:redirects -- docs/redirects.csv load the redirect map

## Folder map
- app/(site)/            public pages
- app/(payload)/         Payload admin and API routes (generated; do not hand-edit)
- collections/           Payload collections: Products, Categories, Brands, Solutions, Posts, Pages,
                         Enquiries, Redirects, Media, Users; globals/Settings.ts
- components/            site components (SpecTable, ProductCard, QuoteForm, StockBadge, TopBar...)
- lib/enquiry/           message builder, Gmail sender, WhatsApp link, reference numbers (BHS-YYYY-NNNN)
- lib/seo/               metadata helpers and JSON-LD builders
- lib/redirects.ts       old addresses from the Redirects collection; used by app/products, app/blog,
                         app/faq (301) and the catch-all page (308). www to apex is set in Vercel
- lib/import/            reads and checks the product sheet
- lib/photos.ts          background photographs per page and department (docs/photo-credits.md)
- public/photos/         backgrounds, and makers' product photos used until the admin has our own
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
- Real photographs only: no AI images. Licensed background photos are allowed (docs/photo-credits.md), no gradients, no carousels that move on their own, no emoji.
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
Phase: 6. Products, articles, photographs, first QA round and the staff guides are done and live at
https://biocare-website-2027.vercel.app. Left in phase 6: testing on real phones, proofreading, and
10 test quotes on the live site (check there that Gmail and Turnstile are on).
Photo storage (Backblaze) works on the live site; .env.local has no storage keys. Sentry is not
installed yet.
Update this at the end of every phase.
The owner reviews on Vercel, not localhost. The GitHub repo is public. All environments share one
database for now, so migrations and test data affect the live site (see docs/decisions.md).
