# 6. Development plan

How the new site gets built, migrated and launched without losing the Google rankings the old site already has.

## How we build

**Principles**

- **The old site stays live until the new one is ready.** Customers and Google keep seeing biocarehealthsystems.co.ke as it is today. We switch DNS only on launch day.
- **Fewer, better products at launch.** The top 150 machines go live with full, checked spec tables. The rest of the catalogue comes in batches afterwards, never as templated filler.
- **Every old URL gets a home.** No link that Google or a customer has saved may end on a 404.
- **Ship in small pieces.** Each phase ends with something you can click on the staging site and approve.
- **Keys never go in the code or the chat.** Gmail app password, database URL and API keys live only in environment variables.

**Who does what**

| Role | Person | Does |
| --- | --- | --- |
| Product owner and developer | Alex (IT) | Runs Claude Code in VS Code, reviews each phase, owns hosting and DNS |
| Builder | Claude Code | Writes the code phase by phase from these seven documents |
| Product data | Sales and biomedical team | Confirms models, specs, stock status and the top 150 list |
| Sign-off on specs | Biocare biomedical engineer | Checks each spec table before it goes live (the sign-off line) |
| Approval | Management | Approves the design, the content and the launch date |

**Environments**

| Environment | Where | Used for |
| --- | --- | --- |
| Local | Your PC, `npm run dev`, Neon dev branch | Building and testing each phase |
| Staging | Vercel preview, e.g. `staging.biocarehealthsystems.co.ke`, password-protected and set to `noindex` | Showing management and the sales team; checking on phones |
| Production | Vercel, `biocarehealthsystems.co.ke` behind Cloudflare | The live site, from launch day |

## Phases and timeline

Nine weeks from an empty folder to launch, working part-time alongside normal IT duties. Each phase ends with a review on staging before the next starts.

| Phase | Weeks | What gets built | Done when |
| --- | --- | --- | --- |
| 0. Setup | 1 | Next.js 16 + Payload 3 project, Neon database (dev and main branches), Cloudflare R2 bucket, GitHub repo, Vercel project, environment variables, `CLAUDE.md` | `npm run dev` opens the empty site and `/admin` locally; staging deploys on every push |
| 1. Foundations | 1–2 | Design tokens from Document 5, fonts, header with top bar and ECG line, footer, page layout, Payload collections: Products, Categories, Brands, Solutions, Posts, Pages, Enquiries, Redirects, Settings | Staging shows the real header and footer; an admin can add a product in `/admin` |
| 2. Catalogue | 3–4 | Category and brand pages, product page with spec table and sign-off, filters, search (Postgres full-text + trigram), related products, breadcrumbs, product and breadcrumb schema | Search for “DH36” returns it first; a product page passes Google’s Rich Results Test |
| 3. Enquiries | 5 | Quote form (React Hook Form + Zod), Turnstile, rate limit, Enquiries saved in Payload, email to the company Gmail by SMTP, WhatsApp link with details prefilled, quote basket for several items, service request form | A test quote arrives in Gmail within a minute and opens WhatsApp with the right text |
| 4. Content pages | 5–6 | Home, About (licences, clients, team), Solutions (lab packages, theatre set-ups), Service and support, Contact with map, Privacy policy, Terms, first 6 articles | Management has approved every page’s wording on staging |
| 5. Data and SEO migration | 6–7 | Import of the top 150 products, redirect map from old URLs, sitemap, robots.txt, Organization and LocalBusiness schema, Open Graph images, GA4 and Clarity through Tag Manager with cookie consent | Every old URL in the crawl list returns a 301 to the right new page on staging |
| 6. QA and speed | 8 | Testing on phones and desktop, accessibility checks, Lighthouse, broken-link scan, form tests, content proofreading | Quality gates in the next sections all pass |
| 7. Launch | 9 | DNS cutover, Search Console, Bing, Google Business Profile update, monitoring | The cutover checklist is complete and the old site is retired |
| After launch | 10 onwards | Remaining products in batches, two articles a month, ranking and enquiry reports | See “First 90 days” |

If product data or approvals run late, Phases 4 and 5 move; the code phases (0–3) do not depend on them.

## Product data migration

The old site has 1,646 products, and 1,332 of them are consumables. Many share templated text that is wrong for the item. Copying them across as they are would carry that problem into the new site, and thin, duplicate pages hold rankings back. So the catalogue moves in three tiers.

| Tier | What | How many | Page treatment | When |
| --- | --- | --- | --- | --- |
| A. Flagship machines | Analyzers, theatre and ICU equipment, imaging, sterilisation, cold chain | \~150 (sales picks the list) | Full product page: own photos, checked spec table, sign-off, brochure PDF, FAQ | Launch |
| B. Other equipment | Smaller devices, furniture, instruments | \~160 | Product page with short description and key specs; spec table added as each is checked | Weeks 10–16 |
| C. Consumables | Reagents, disposables, PPE, lab supplies | \~1,330 | Grouped into range pages (e.g. “Hematology reagents for Dymind”), with the items listed in a table and quotable by line | Weeks 10–20 |

**Steps**

1. **Export** the old catalogue from WordPress (WooCommerce CSV or a database export) and save the list of every old product URL.
2. **Clean** in a shared Google Sheet: one row per product with name, brand, model, category, short description, key specs, stock status, photo file name, old URL. Remove duplicates and the wrong templated text.
3. **Check**: sales confirms the product is still sold; the biomedical engineer confirms the specs and signs off.
4. **Import** with a script that reads the sheet and creates Products in Payload, uploading photos to R2. The script can be re-run, so corrections in the sheet flow through.
5. **Map** each old URL to its new product, range or category page in the Redirects collection.

Discontinued products get a page only if people still search for them, with a clear note and a link to the replacement model. The rest redirect to their category.

## SEO migration

A rebuild is the moment most sites lose rankings. These steps keep what Biocare has, then build on it.

**Before launch (Phase 5)**

- **Crawl the old site** with Screaming Frog (free up to 500 URLs; run it per section) or the WordPress sitemap, and export Search Console’s top pages and queries for the last 16 months. Note which pages bring traffic and enquiries now.
- **Build the redirect map**: old URL → new URL, one row each, in the Redirects collection. The site applies them as permanent 301s in Next.js middleware.

| Old URL pattern | New URL pattern |
| --- | --- |
| `/products?product=dymind-dh36` | `/equipment/hematology-analyzers/dymind-dh36` |
| `/product-category/laboratory/` | `/equipment/laboratory` |
| `/blog/<post>/` | `/insights/<post>` |
| `/about-us/`, `/contact-us/` | `/about`, `/contact` |
| Old product with no new page | Its category page, never the home page |

- **Write titles and descriptions** for every launch page, each one unique, with the model name and “Kenya” or the town where it fits, e.g. “Dymind DH36 Hematology Analyzer in Kenya | Biocare”.
- **Keep staging out of Google**: password, `noindex` header, and no staging link anywhere public.
- **Prepare Google Business Profile**: same name, address and phone as the site footer, categories “Medical equipment supplier” and “Laboratory equipment supplier”, showroom photos, opening hours.

**On launch day**

- Submit the new `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Use URL Inspection to request indexing for the home page, the main categories and the 20 most important products.
- Spot-check 50 old URLs from the crawl list: each must return 301 to the right page, and no chains.

**After launch**

- Watch Search Console’s Pages and Crawl stats reports daily for two weeks: fix any 404 by adding a redirect.
- Keep the redirect map for at least a year, ideally forever.
- Track 40 target keywords weekly (e.g. “hematology analyzer Kenya”, “autoclave supplier Nairobi”, “vaccine fridge price Kenya”) against Chemoquip and the other benchmark sites.

## Git workflow, testing and quality gates

**Git workflow**

- One private GitHub repo. `main` is production; every phase or feature is a branch, e.g. `phase-2-catalogue`.
- Each branch gets its own Vercel preview link, so a change can be shown before it is merged.
- Small commits with plain messages (“Add spec table to product page”). Merge to `main` only after the phase review.
- Database changes go through Payload migrations, tried on the Neon dev branch first.

**Automated checks (run on every push by GitHub Actions)**

- TypeScript and ESLint with no errors.
- Unit tests (Vitest) for the enquiry message builder, WhatsApp link, redirect lookup and price display rules.
- End-to-end tests (Playwright) for: search → product → quote; quote basket with three items; service request; an old URL redirecting.

**Quality gates before launch**

| Check | Target | Tool |
| --- | --- | --- |
| Speed on a mid-range Android over 4G | LCP under 2.5 s, INP under 200 ms, CLS under 0.1 | PageSpeed Insights, Lighthouse |
| Lighthouse scores, home and a product page | 90+ for Performance, Accessibility, Best practices, SEO | Lighthouse |
| Accessibility | WCAG 2.2 AA: keyboard use, labels, contrast, alt text | axe DevTools, a keyboard-only run-through |
| Structured data | No errors on Product, Organization, LocalBusiness, Breadcrumb, FAQ | Google Rich Results Test |
| Links | No broken internal links; every old URL redirects | Screaming Frog on staging |
| Forms | 10 test quotes reach Gmail; WhatsApp text is right on Android and iPhone; spam blocked by Turnstile | Manual |
| Phones | Looks right at 360 px and on a small iPhone | Real devices, Chrome DevTools |
| Content | Every page proofread; no lorem ipsum or \[placeholders\] left | Manual, plus a search for “\[” in the content |

## Launch day cutover

Launch on a Tuesday or Wednesday morning, never a Friday, so problems surface while the office is open.

**The week before**

- [ ] Full backup of the old WordPress site (files and database), kept for at least six months
- [ ] Lower the DNS TTL to 300 seconds so the switch spreads quickly
- [ ] Final product import and redirect map loaded on production
- [ ] Management sign-off on staging
- [ ] Note which email (MX) records exist, so the DNS change does not break company email

**Cutover (about two hours)**

- [ ] Point the domain’s A/CNAME records to Vercel through Cloudflare; leave MX and other email records untouched
- [ ] Confirm HTTPS works on both `biocarehealthsystems.co.ke` and `www`, and one redirects to the other
- [ ] Remove `noindex` and the password from production; check `robots.txt` allows crawling
- [ ] Send a test quote and a service request; confirm Gmail and WhatsApp
- [ ] Check 50 old URLs redirect correctly
- [ ] Submit the sitemap to Google Search Console and Bing
- [ ] Update the website link on Google Business Profile, LinkedIn, Facebook and email signatures

**The two weeks after**

- [ ] Daily: Search Console errors, Sentry errors, enquiries arriving
- [ ] Fix any 404 with a redirect the same day
- [ ] Week 2: retire the old hosting only after traffic and enquiries look normal

**Rollback:** if something serious breaks in the first 48 hours, point DNS back to the old host (still running) and fix on staging.

## First 90 days after launch

Ranking first in Kenya comes from what happens after launch: more good pages, local signals and links from trusted sites. The build only makes it possible.

| Period | Content | Local and links | Measure |
| --- | --- | --- | --- |
| Days 1–30 | Tier B products, 40 a week; 2 articles (e.g. “Choosing a hematology analyzer for a Level 3 lab”) | Google Business Profile posts weekly; ask 5 happy hospital and lab clients for Google reviews | Search Console: no new errors; pages indexed rising |
| Days 31–60 | Consumable range pages; 2 articles; one installation case study with photos (with the client’s permission) | List Biocare on Pharmchoices, the Kenya Healthcare Federation member list and other supplier directories with the same name, address, phone | Enquiries per week compared with the old site |
| Days 61–90 | Remaining consumables; 2 articles; a buyer’s guide page per main category | Ask brand principals (Dymind and others) to link to Biocare as their Kenyan distributor | Positions for the 40 target keywords; first monthly report to management |

**Monthly report** (one page, from GA4 and Search Console): enquiries by source (form, WhatsApp, phone click), top pages, keywords gained, and what to write next.

**Who keeps it going**: Alex owns the site and reports; sales sends one installation story a month; the biomedical team checks new spec tables before they go live.

## Risks and how we handle them

| Risk | Likelihood | What we do |
| --- | --- | --- |
| Product data and photos arrive late | High | Launch with fewer products (100 is fine) rather than slip; code phases don’t wait for data |
| Rankings dip after the switch | Medium | Full redirect map, daily Search Console checks for two weeks; a short dip is normal and recovers in 4–8 weeks |
| Approvals take weeks | Medium | Review on staging at the end of each phase, not all at the end |
| Gmail SMTP limits or blocks sending | Low | Use a Google Workspace address with an app password, keep sending low (enquiries only), and every enquiry is also saved in Payload and sent to WhatsApp |
| Spam floods the quote form | Medium | Turnstile, rate limit per IP, honeypot field |
| DNS change breaks company email | Low | Record MX records first and change only the website records |
| Licence numbers, client names or authorisation letters can’t be published | Medium | Show only what management approves; the pages work without them |
| Hosting costs grow | Low | Vercel, Neon and R2 free or entry tiers cover a site this size; review after 3 months |
| One person holds all the knowledge | Medium | Document 7 and `CLAUDE.md` record how everything works; admin logins in the company password manager |
