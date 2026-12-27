# Decisions

Newest phase at the bottom. Format: date and title, decision, why, and when to revisit if it matters.

## Decided in the plan

### 2026-12-26: Rebuild from scratch
Decision: build a new site on Next.js with Payload CMS; do not patch the old one.
Why: every product needs its own fast page that Google can read, and staff need a proper admin.

### 2026-12-26: Enquiries go to Gmail and WhatsApp
Decision: email by Gmail SMTP, plus a prefilled WhatsApp chat. No Resend.
Why: the sales team already works in both, and no extra email service is needed.

### 2026-12-26: Quote-only prices by default
Decision: no public prices at launch; each product can be switched on its own.
Why: pricing is handled per quote.
Revisit: when management wants "from KSh" prices on popular machines.

### 2026-12-26: Top 150 products at launch
Decision: launch with about 150 fully checked machines; the rest follow in tiers.
Why: thin, copied product pages hold rankings back.

### 2026-12-26: Datasheet design
Decision: the site looks like a specification sheet, with colours sampled from the Biocare logo.
Why: it should look like Biocare, not a template.

### 2026-12-26: No dark mode
Decision: one light theme only.
Why: buyers use the site at work in daylight, and product photos stay accurate.

### 2026-12-26: Old URLs stay alive
Decision: every old address gets a 301 redirect to its new page.
Why: keeps the rankings and links the old site already has.

## Phase 0

### 2026-12-26: Node.js 24 instead of 22
Decision: use Node.js 24 LTS on the PC, in GitHub Actions and on Vercel.
Why: support for Node 22 ends in April 2027, around launch.

### 2026-12-26: TypeScript 6, ESLint 9 and GraphQL 16, not the newest majors
Decision: stay one major version behind on these three.
Why: the lint tools for Next.js 16.5 need TypeScript below 6.1, Payload 3.97 needs GraphQL 16, and
ESLint 9 is the conservative match for the lint plugins Next.js uses.
Revisit: ESLint 9 no longer gets updates, so check at each phase whether version 10 works.

### 2026-12-26: The database changes only through migrations
Decision: Payload's automatic schema push is off, including on a developer's PC.
Why: what is tested on the Neon dev branch is then exactly what runs on production.

### 2026-12-26: Review on Vercel, with one shared database for now
Decision: work is pushed to GitHub and reviewed on the Vercel address, not on localhost. Local,
Preview and Production share one Neon database, and each Vercel build runs the migrations
(`vercel.json`).
Why: simpler while there is no real product data.
Revisit: before real products or enquiries go in. From then on a test or a branch's migration would
change live data, so Production needs its own database.

### 2026-12-26: Public GitHub repo
Decision: the repo is public, not private as planned.
Why: owner's choice. No secret may ever be committed; the planning files are publicly readable.

### 2026-12-26: Site hidden from Google until launch
Decision: public pages carry `noindex`, set in `app/(site)/layout.tsx`.
Why: the unfinished site will be reachable on a Vercel address. Remove it on launch day.

## Phase 1

### 2026-12-26: Consumable ranges are a type of category
Decision: a category is either an equipment category or a consumables range; a range lists its items
(name, code, pack size, compatible machines) in the same record.
Why: the plan has no separate collection for ranges, and items never get a page of their own.

### 2026-12-26: Spec sign-off is enforced by the site
Decision: only an engineer or admin can tick "Specs checked"; the name and date fill in on saving,
and a change to the specs by anyone else removes the sign-off. Engineers cannot publish.
Why: the sign-off line is the site's main proof of trust, so it must not be possible to type it in.

### 2026-12-26: Only admins and sales can open enquiries
Decision: editors and engineers cannot read the Enquiries collection.
Why: it holds buyers' contact details (Data Protection Act, 2019). A sales lead who edits products
and answers enquiries needs the admin role or a second account.

### 2026-12-26: Search box and Equipment menu panel move to phase 2
Decision: the header has plain links for now.
Why: both need categories, products and the search page, which phase 2 builds.

## Phase 2

### 2026-12-26: Category pages filter in the browser
Decision: a category page contains all its products, and the filters hide the ones that do not match.
Why: the page is prepared in advance, so it opens at once and reads fully without JavaScript.
Revisit: if one category passes about 150 products.

### 2026-12-26: Any catalogue change refreshes the whole site
Decision: publishing a product, category, brand or photo rebuilds each page on its next visit, not
only that product's page. Pages also refresh every five minutes.
Why: names and categories appear in the menu and on each other's pages, so nothing goes stale.

### 2026-12-26: No offer data for Google on quote-only products
Decision: a product without a public price has no price or offer in its structured data.
Why: showing Google a price we do not show buyers breaks its rules and our own. The effect is that
Google can read the product but will not show it as a rich result until a "from" price is public.

### 2026-12-26: Site code runs in Frankfurt
Decision: Vercel functions run in Frankfurt (`fra1` in `vercel.json`), not the default in the US.
Why: the Neon database is in Frankfurt, and it is closer to Kenya.

## Phase 3

### 2026-12-26: The database counts reference numbers
Decision: a small table, `enquiry_counters`, holds the last number used each year. It was added by
hand to the enquiry migration because Payload does not manage it.
Why: two enquiries sent at the same moment can never get the same number.

### 2026-12-26: Spam checks and email switch on when their keys are set
Decision: without Gmail, Turnstile or Upstash keys the forms still save the enquiry and offer
WhatsApp. The admin shows "Gmail not set up yet" on those enquiries.
Why: a missing key must never lose an enquiry. All three must be set before launch.

### 2026-12-26: The quote list stays in the buyer's browser
Decision: items collected for a quote are kept on the buyer's device until the form is sent.
Why: no account or cookie notice is needed, and no personal details are stored there.

## Phase 4

### 2026-12-27: First texts live in `content/` and are loaded once
Decision: `npm run content:load` copies the privacy policy, terms, packages and articles from
`content/` into the admin. After that staff edit them in the admin; the loader skips anything that
already exists.
Why: the wording can be reviewed in the repo first, and running it again never undoes a staff edit.

### 2026-12-27: Articles load as drafts without an author
Decision: an article cannot be published until a named Biocare person is entered as its author.
Why: the plan wants guides checked and signed by a real engineer.

### 2026-12-27: Licences, team and clients are a settings page
Decision: these lists sit under Settings in the admin, and an empty list does not show on the site.
Clients can only be saved once permission is ticked.
Why: only facts management can prove are published. Claims on the old site without proof, such as
licences without a number and "exclusive supplier", were not carried over.

## Phase 5

### 2026-12-27: Old addresses are handled by their own routes, not middleware
Decision: `/products`, `/blog` and `/faq` look up the Redirects collection and answer 301. An old
address that is not in the list goes to its section, never to a 404. Pages that move inside the new
site answer 308, which Google treats the same. The www to apex redirect is a domain setting in Vercel.
Why: middleware would check the database on every page view; only old addresses need the check.

### 2026-12-27: The old site was not WordPress
Decision: the redirect map in `docs/redirects.csv` was built from the old sitemap: 1,646 product
addresses, 10 categories and 11 articles. Each product goes to its category or range now, and to its
own page once that product is imported and published.
Why: product pages do not exist until sales and the engineer have checked them.

### 2026-12-27: Brand and model are optional
Decision: a product can be saved without a brand or model.
Why: most furniture, trolleys and instruments have neither, and we do not invent them.

### 2026-12-27: Empty categories stay out of menus, lists and the sitemap
Decision: a category is listed once it has a published product, and a range once it has items. Its
page works before then, but is marked `noindex`.
Why: old addresses need somewhere to go now, without showing visitors a menu of empty pages.

### 2026-12-27: Statistics load only after a yes
Decision: Tag Manager is not loaded until the visitor agrees, and the site shows no notice until
`NEXT_PUBLIC_GTM_ID` is set.
Why: the Data Protection Act asks for consent, and no request to Google is the clearest "no".

### 2026-12-27: Google is let in by the domain, not by hand
Decision: the site is `noindex` unless it is the production site and `NEXT_PUBLIC_SITE_URL` is
biocarehealthsystems.co.ke.
Why: nobody has to remember to remove the block on launch day, and previews can never be indexed.

## Phase 6

### 2026-12-27: Background photographs on the main pages
Decision: the home page, section pages, categories, articles, about and contact have a photograph
behind their title, under one flat layer of ink so white text stays readable. The owner asked for
this; it replaces "no stock photos" for backgrounds only. They are real, licensed photographs, listed
in `docs/photo-credits.md`, and are never captioned as Biocare's own premises.
Why: the site looked flat. The quote form, search and legal pages stay plain.

### 2026-12-27: Products from the old site are published, their spec tables are not
Decision: 45 machines with a known brand and model were published from `content/products.csv`, with a
new summary and up to three key figures from the maker. Full spec tables are saved but hidden until an
engineer signs them; `docs/spec-sources.md` says where each came from. Machines without a maker's
document have no figures. Stock says "On order" for all until sales confirms.
Why: the old site had wrong figures (it gave the DH76 60 tests an hour; Dymind says 90).

### 2026-12-27: Everything else is listed by name
Decision: about 1,400 consumables, instruments and unbranded items from the old site are listed on
their category or range page, from `content/catalogue-items.json`. Medicines, vaccines, fees and
non-medical goods were left out. Staff edit the lists in the admin.
Why: a page for each with one line of text would be thin, and thin pages hurt the whole site in search.

### 2026-12-27: Manufacturer photos are stored with the site until R2 is connected
Decision: `public/photos/products` holds the maker's picture of 29 models. A photo in the admin wins.
Why: media storage is not set up yet, and products without pictures get fewer enquiries.

### 2026-12-27: Eleven old articles became seven
Decision: the four near-identical "suppliers" articles became one, and "supplies in Nairobi CBD" was
joined with the wholesale guide. All keep their date and the Biocare Editorial Team byline, and the
old addresses go to the new articles. Claims without proof were removed: exclusive supplier, KEBS
certified, best price, and remarks about competitors. The six new guides stay drafts until an
engineer puts their name to them.
Why: pages that say the same thing compete with each other in Google.

### 2026-12-27: Part of the product sheet reached the live database by accident
What happened: `npm run import:products -- content/products.csv --check` was run against the shared
database. Payload dropped `--check`, so it imported for real until it was stopped: 29 of the 45
products, 15 brands and 29 redirects. Until then the live database held no products, brands or item
lists from phase 6, although the entries above describe them as published.
Decision: the import commands now end with `--`, which makes Payload pass options on, and a unit test
guards it. The owner then approved finishing it: all 45 products, 23 brands, 1,391 listed items and 7
articles were loaded the same day and match the tested copy.

### 2026-12-27: Content is tried on a temporary local Postgres
Decision: imports and quality checks run against a throwaway Postgres on the developer's computer.
Why: all environments share one database, so a test there changes the live site.

### 2026-12-27: All products say "In stock, Nairobi"
Decision: the owner asked for all 45 products to be marked in stock, in the admin and in
`content/products.csv`. This replaces "On order for all until sales confirms".
Next: staff change a product in the admin when it runs out.

### 2026-12-27: Photos go to Backblaze B2 instead of Cloudflare R2
Decision: uploads are stored in a private Backblaze bucket and served by the website. The `R2_`
variables became `STORAGE_` ones, which work with any S3 service.
Why: R2 asks for a payment card before it can be turned on; Backblaze does not.
Revisit: if photo traffic gets near Backblaze's free limits.
