# MVP scope

**Document 3 of 7**

## MVP goal

The first launch replaces the current site without losing any search ranking, and puts in place the parts that drive rankings and enquiries: real product pages, department pages, trust evidence and an enquiry flow to WhatsApp and Gmail.

The launch has to prove three things within 90 days:

1. **Google indexes the new pages.** At least 90% of submitted product, category and department pages are indexed in Search Console.
2. **Rankings rise.** Organic visits are at least 1.5 times the pre-launch baseline, with no drop in the first month after the switch.
3. **Enquiries rise.** Quote requests (form, WhatsApp and calls) are at least 1.5 times the baseline, and every one arrives on WhatsApp and in Gmail with a reference number.

**Fixed for the MVP:** same domain, rebuilt from scratch on Next.js and Payload CMS, quote-only pricing (admin can switch products later), enquiries to WhatsApp 0723 835776 and biocarehealthsystems@gmail.com, no AI look.

## Features in and out

Everything that affects rankings or enquiries ships at launch. Convenience tools for existing customers and internal workflow extras follow.

| Module | In the MVP | Waits for a later release |
| --- | --- | --- |
| Catalogue and product pages | Categories with brand and type filters; full product pages (photos, summary, spec table, best for, warranty and installation, brochure, related products); stock status; price display switch per product | Product comparison tool; “recently viewed” |
| Consumables | Family pages with item tables (code, pack size, compatible machines) | Multi-item reorder list |
| Departments, facilities, packages | 6 department pages, 5 facility-type pages, 6 packages with contents and “Request this package” | Interactive package builder |
| Enquiries and quotes | One quote form (prefilled from any product or package), reference number, delivery to WhatsApp and Gmail, Turnstile spam check | WhatsApp Business Platform automatic alerts |
| Enquiry dashboard | Every enquiry saved in the admin with status and notes | Owners, overdue alerts, CSV export |
| Service and support | Service request form (also delivered to WhatsApp and Gmail) | Manuals library, reagent reorder list |
| Guides and case studies | 10 guides and 3 case studies at launch | Regular publishing calendar continues after launch |
| Company and trust | About, team, licences and documents, company profile PDF | Client logo wall (once permissions are collected) |
| Search | Site search across products, models, brands and guides with typo tolerance | Search suggestions as you type |
| Admin | Roles (owner, editor, sales), all content types, SEO fields, redirects, drafts and preview, spreadsheet import | Scheduled publishing, bulk editing tools |
| SEO and analytics | Clean URLs, structured data, sitemaps, full 301 redirect map, Search Console, GA4 with conversion tracking, Clarity, Google Business Profile | Rank tracker reports in the admin |
| Legal | Privacy policy, terms, consent on every form | — |

## Content that must be ready at launch

Content, not code, is the longest job. The MVP launches with a smaller catalogue done properly rather than 1,646 thin pages; the rest is added in weekly batches.

| Content | Amount at launch | Owner (default) |
| --- | --- | --- |
| Machine and furniture product pages meeting the PRD standard | Top 150 (analyzers, imaging, theatre, ICU, maternity, furniture) | Sales add, engineer reviews specs |
| Consumable family pages | 20 families covering the reagents and items that sell most | Sales |
| Department pages | 6: laboratory, maternity, theatre, ICU, imaging, dental | IT officer with an engineer |
| Facility-type pages | 5: county and referral hospitals, private hospitals, clinics, laboratories, NGOs and programmes | IT officer |
| Packages | 6, each with contents and a price range or “quote” | Sales |
| Buyer guides | 10, including the existing Dymind guide (rewritten) | Engineer writes, IT officer edits |
| Case studies | 3 installations with photos and client permission | Sales |
| Trust page | Licences, registration, authorisation letters, team photos, company profile PDF | Management |
| Photos | Showroom, workshop, team, and each of the top 150 products | IT officer (photo day at Ngara) |
| Redirect map | Every old URL mapped to its new page (or to the nearest category) | IT officer |

The remaining products return in batches of about 50 a week after launch, each meeting the same standard.

## Launch criteria

The new site replaces the old one only when every item below is ticked. Until then it runs locally and on a hidden staging link.

- [ ] Every old URL from the current sitemap redirects (301) to a live new page; a full crawl shows no 404s from old links
- [ ] All launch content in the table above is published and meets the product data standard
- [ ] Each page has a unique title, description and H1; structured data passes Google’s Rich Results Test on a product, a category, a guide and the homepage
- [ ] Core Web Vitals “good” on mobile for the homepage, a category, a product and a guide (PageSpeed Insights)
- [ ] A test quote from a product page arrives in biocarehealthsystems@gmail.com and opens WhatsApp to 0723 835776 with the details and reference number prefilled
- [ ] A test service request does the same
- [ ] Every enquiry appears in the admin dashboard
- [ ] Turnstile blocks a bot test; the form still works on a budget Android phone
- [ ] Privacy policy and terms published; consent box required on every form
- [ ] Search Console and Bing verified; new sitemaps ready to submit on launch day
- [ ] GA4 records quote submits, WhatsApp clicks and phone clicks as conversions
- [ ] Google Business Profile verified with the same name, address and phone as the site
- [ ] Staff trained: sales can add a product and update stock; the IT officer can add redirects and guides
- [ ] Playwright tests pass on phone and desktop for search, product page, quote and service request
- [ ] Accessibility check (WCAG 2.2 AA) passed on the main templates

## After the MVP

Later work is split into two releases, in the order most likely to bring more enquiries and keep rankings growing.

**Release 1.1 (months 1–3 after launch): fill out and convert**

- Remaining products in weekly batches of about 50
- Interactive package builder for new facilities
- Reagent and spares reorder list for existing customers
- Enquiry dashboard upgrades: owners, overdue alerts, CSV export
- Two new buyer guides a month, plus one case study a month

**Release 1.2 (months 4–6): deepen and automate**

- WhatsApp Business Platform alerts sent automatically to sales
- Manuals and downloads library for supported machines
- Product comparison tool (for example, analyzer models side by side)
- Remaining 4 department pages and more packages
- Client logo wall and more case studies as permissions come in
- “From KSh…” prices on popular machines, if management agrees
