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
