# Tech stack, tools and APIs

**Document 2 of 7**

## Stack at a glance

The new site is one Next.js application with Payload CMS built in, a Postgres database and Cloudflare in front. It is chosen for one reason above all: every page arrives as full, fast HTML that Google can read instantly, while staff edit everything in a proper admin.

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript | Server-rendered and statically generated pages: the best base for SEO and speed |
| Content management | Payload CMS 3, installed inside the Next.js app | Admin at `/admin` for products, guides and enquiries; drafts, versions, roles; no separate server |
| Database | PostgreSQL (Neon) | Products, enquiries and content in one reliable database; branching for testing |
| Search | Postgres full-text search with trigram matching | Finds “dymind dh 36” or misspellings across 5,000 items without a paid search service |
| Styling | Tailwind CSS v4 with Biocare’s own design tokens | Full design control, so nothing looks like a template |
| Media | Cloudflare R2 (via Payload’s S3 adapter) and Next.js image optimisation | Cheap storage, no download fees, images served as WebP/AVIF at the right size |
| Forms and validation | React Hook Form + Zod | One validated quote form used across the site |
| Email | Gmail (biocarehealthsystems@gmail.com) through Gmail SMTP with an app password | Every enquiry lands in the sales Gmail inbox and on WhatsApp; no extra email service |
| Spam protection | Cloudflare Turnstile + rate limiting | Stops bots without annoying buyers |
| Hosting | Vercel (app) + Cloudflare (DNS, firewall, CDN) | Fast worldwide, preview links for every change, simple roll-backs |

## Architecture

One application serves the public pages, the admin and the forms, with one database behind it. Search engines get the same full HTML that buyers see.

![System architecture](diagrams/architecture.png)

```mermaid
flowchart TB
  B["Buyers: phones and desktops"] --> CF["Cloudflare: DNS, CDN, firewall, Turnstile spam check"]
  G["Search engines: Google and Bing"] --> CF
  S["Biocare staff: admin, sales, editors"] --> CF
  CF --> APP["Next.js 16 app on Vercel: pages, Payload CMS at /admin, quote and service APIs, sitemaps, schema, 301 redirects"]
  APP <--> DB[("Neon Postgres: products, enquiries, search, users, audit log")]
  APP --> R2["Cloudflare R2: photos, brochure PDFs"]
  APP --> GM["Gmail: every enquiry, sent by SMTP"]
  APP --> WA["WhatsApp: every enquiry, details prefilled"]
  APP --> GT["Google tools: Search Console, GA4, Maps"]
  APP --> MON["Monitoring: Sentry errors, Clarity heatmaps"]
```

Buyers · Phones and desktops\
Search engines · Google and Bing crawlers\
Biocare staff · Admin, sales, editors\
Cloudflare: DNS, CDN, firewall, Turnstile spam check\
Next.js 16 app on Vercel · Pages built ahead and refreshed on change · Payload CMS admin at /admin · Quote, service and reorder APIs · Sitemaps, schema, 301 redirects\
Neon Postgres · Products, consumables, guides · Enquiries and service requests · Full-text and typo-tolerant search · Users, roles, audit log\
Outside services the app calls\
Cloudflare R2 · Photos · Brochure PDFs\
Gmail · Every enquiry · Sent by SMTP\
WhatsApp · Every enquiry · Details prefilled\
Google tools · Search Console · GA4 and Maps\
Monitoring · Sentry errors · Clarity heatmaps

When staff publish a product or guide in the admin, only that page and its category are rebuilt, so changes go live within seconds while every page stays fast.

## Choosing the content management system

Payload CMS wins because it lives inside the same Next.js app, so pages stay fast and the admin needs no extra server or monthly licence. Staff get a clean admin; developers keep full control of the HTML that Google reads.

| Option | Good | Not so good | Verdict |
| --- | --- | --- | --- |
| [Payload CMS 3](https://payloadcms.com/blog/payload-30-the-first-cms-that-installs-directly-into-any-nextjs-app) | Installs into the Next.js app; open source; Postgres support; drafts, versions, roles, redirects and SEO plugins; bulk import possible | Needs a developer to set up the content models | Chosen |
| WordPress + WooCommerce | Familiar; many plugins | The old site’s problems: plugin licences, slow pages, security updates, template look | Rejected |
| Sanity | Excellent editor; hosted | Separate service and monthly cost as editors and usage grow | Good alternative |
| Strapi | Open source | Runs as a separate server to host and maintain | Rejected |

Payload 3 moved onto Next.js itself, and its own docs describe the CMS sharing the app’s server, routes and build process, which is exactly what this rebuild needs.

## Third-party services and APIs

Most services are free or cheap at Biocare’s size. The main recurring costs are hosting, the database and a rank-tracking tool. Costs marked approximate should be confirmed when each account is opened.

| Service | Used for | How it is billed |
| --- | --- | --- |
| Vercel | Hosting the Next.js app | Pro plan per team member per month (approximate) |
| Neon | Postgres database with branches for testing | Free tier, then usage-based |
| Cloudflare | DNS, firewall, CDN, Turnstile spam protection, R2 media storage | Free plan; R2 billed per GB stored, no download fees |
| Gmail (SMTP with an app password) | Sends every quote, service and reorder enquiry to biocarehealthsystems@gmail.com | Free; Gmail allows roughly 500 emails a day (approximate) |
| Google Workspace or Zoho Mail (optional, later) | Company-domain mailboxes, only if Biocare later moves off Gmail | Per mailbox per month |
| WhatsApp (wa.me links) | Every enquiry handed to WhatsApp 0723 835776 with the details and reference number prefilled; “Ask on WhatsApp” on every product | Free |
| WhatsApp Business Platform (later) | Instant WhatsApp alerts to sales for new enquiries | Per message conversation (approximate) |
| Google Maps embed | Showroom map | Free |
| Sentry | Error tracking | Free tier |
| Upstash Redis | Rate limits on forms | Free tier |
| Postgres full-text search | Site search | Included in the database |
| Meilisearch (optional, later) | Faster typo-tolerant search if the catalogue grows past \~10,000 items | Free to self-host or from about $15 a month in the cloud ([pricing notes](https://pricingsaas.com/companies/meilisearch)) |

## SEO and analytics tooling

Ranking is the goal, so measurement and search tooling are set up before launch, not after.

| Tool | Used for | Cost |
| --- | --- | --- |
| Google Search Console | Indexing, search queries, rankings, errors; sitemap submission | Free |
| Google Analytics 4 (via Google Tag Manager) | Visits, sources, and conversions: quote submits, WhatsApp and phone clicks | Free |
| Microsoft Clarity | Heatmaps and session recordings to see where buyers get stuck | Free |
| Google Business Profile | Ngara showroom in Maps and local search; reviews | Free |
| Bing Webmaster Tools | Bing and Copilot search visibility | Free |
| Ahrefs Webmaster Tools | Backlinks and site health for your own site | Free |
| Rank tracker (Semrush, Ahrefs or SE Ranking) | Weekly positions for the 100 most important searches in Kenya | Monthly subscription (approximate) |
| PageSpeed Insights and Lighthouse | Core Web Vitals checks on every release | Free |
| Built into the code | Sitemaps, robots.txt, JSON-LD structured data, canonical URLs, Open Graph images, a 301 redirect map from the old site | — |

## Hosting, environments, domain and email

The site keeps the same domain, biocarehealthsystems.co.ke, so its existing search history carries over. Building happens locally first; staging and production follow.

| Environment | Where | Database | Purpose |
| --- | --- | --- | --- |
| Local | Your PC in VS Code (localhost:3000) | Local Postgres in Docker | Building with Claude Code |
| Staging | Vercel preview at staging.biocarehealthsystems.co.ke, password-protected and hidden from Google | Neon branch with a copy of real products | Reviewing pages and content before launch |
| Production | Vercel, behind Cloudflare, at www.biocarehealthsystems.co.ke | Neon main database, daily backups | The live site |

**Why not cPanel or Firebase hosting:** shared cPanel hosting can’t run a modern server-rendered Next.js site well, and Firebase hosting adds complexity for this setup. Vercel gives server rendering, image optimisation and instant roll-backs with no server to maintain.

**Domain and email:**

- Keep the .co.ke domain with its current registrar; move DNS management to Cloudflare.
- All enquiries go to biocarehealthsystems@gmail.com and WhatsApp 0723 835776. The website sends email through Gmail with an app password, so no extra email service is needed.
- Company-domain mailboxes (sales@, info@) can be added later without changing the website.

## Development tools

The same working set-up as the Nginyo plan: VS Code with Claude Code, Git and automatic checks on every change.

| Tool | Purpose |
| --- | --- |
| VS Code + Claude Code | Writing and changing code from the planning documents |
| Node.js (current LTS) + pnpm | Running the project and installing packages |
| Docker Desktop | Local Postgres database |
| Git + GitHub (private repo) | Version history, pull requests, preview links on Vercel |
| ESLint, Prettier, TypeScript strict | Consistent, error-checked code |
| Vitest | Unit tests: slugs, redirects, structured data, price display rules |
| Playwright | End-to-end tests on phone and desktop: search, product page, quote request, admin edits |
| Lighthouse CI | Fails a change that makes pages slow or breaks SEO basics |
| GitHub Actions | Runs lint, types, tests and Lighthouse on every push |

## Accounts to set up

All accounts should be opened in the company’s name, with the IT officer as administrator and a second director as backup owner.

- [ ] GitHub organisation and private repository
- [ ] Vercel team linked to GitHub
- [ ] Neon project (production and staging branches)
- [ ] Cloudflare account; move DNS for biocarehealthsystems.co.ke; create an R2 bucket for media
- [ ] Gmail: turn on 2-step verification and create an app password for the website
- [ ] WhatsApp Business app on 0723 835776, with business profile, catalogue and quick replies set up
- [ ] Google Search Console (domain property), Google Analytics 4 and Tag Manager
- [ ] Google Business Profile for the Ngara showroom (claim or verify)
- [ ] Bing Webmaster Tools, Microsoft Clarity, Ahrefs Webmaster Tools
- [ ] Sentry and Upstash free accounts
- [ ] Rank-tracking tool trial (choose after one month)
- [ ] Export of the current site’s URLs and products (for the redirect map and data clean-up)

## Sources

- [Payload 3.0: installs directly into any Next.js app](https://payloadcms.com/blog/payload-30-the-first-cms-that-installs-directly-into-any-nextjs-app)
- [Payload 3.0 release notes](https://newreleases.io/project/npm/payload/release/3.0.0)
- [Railway guide: self-host Payload CMS 3 with Postgres](https://docs.railway.com/guides/payload-cms.md)
- [Payload release v3.90.2](https://payloadcms.com/posts/releases/new-in-payload-nextjs-compatibility-uploads-and-mcp-fixes)
- [Meilisearch pricing history](https://pricingsaas.com/companies/meilisearch)
