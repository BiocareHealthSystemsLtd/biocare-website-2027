# Product Requirements Document (PRD)

**Document 1 of 7 — Biocare Health Systems website rebuild**

## Overview

The new biocarehealthsystems.co.ke is a fast, search-first catalogue and quotation website. It should be the page Kenyan buyers land on when they search for laboratory, hospital or surgical equipment, and the page that persuades them to ask Biocare for a quote.

- **What it is:** a rebuilt website with a real page for every machine, department and guide, an enquiry system that never loses a lead, and an admin area where staff keep products and content up to date.
- **Who it serves:** lab managers, hospital and county procurement officers, clinic owners setting up facilities, NGO tender teams, and existing customers who need reagents, spares or service.
- **Positioning:** the authorised Nairobi supplier that proves what it claims: licences, named installations, engineers and stock, shown openly.
- **What makes it different from competitors:** full product pages with datasheet-quality specs, department guides for every facility level, published evidence of trust, and a design built from Biocare’s real people and premises, not templates.
- **Decided so far:** rebuild from scratch, aim for the top of Google in Kenya, and no AI look.

## Business goals and success metrics

The site succeeds if it brings in more qualified quote requests from search. Targets are measured 6 and 12 months after launch, against a baseline taken from Google Search Console and the enquiry log in the first month.

| Goal | Metric | Target at 6 months | Target at 12 months |
| --- | --- | --- | --- |
| Rank for supplier searches | Google position for “medical equipment suppliers in Kenya” and “laboratory equipment suppliers Kenya” | Top 10 | Top 3 |
| Rank for machine searches | Product pages in the top 3 for their model name + “Kenya” | 30 products | 100 products |
| Grow search traffic | Organic visits per month | 3 × baseline | 6 × baseline |
| Turn visits into enquiries | Quote requests (form + WhatsApp + calls tracked) per month | 2 × baseline | 4 × baseline |
| Answer every enquiry | Enquiries with a first reply within one working day | 95% | 98% |
| Earn trust | Google Business Profile reviews | 25 | 60 |
| Load fast | Largest Contentful Paint on a mid-range phone over 4G | Under 2.5 s | Under 2.5 s |

All targets are starting proposals and should be set against the real baseline once measured.

## Audiences and personas

Five buyer types and two internal roles. Every page should be useful to at least one of them.

| Persona | Situation | What they need from the site | What makes them leave |
| --- | --- | --- | --- |
| Grace, lab manager, private hospital in Nakuru | Replacing a 3-part hematology analyzer with a 5-part | Model comparison, specs, reagent costs and availability, installation and training details | Vague specs, no reagent information, no proof of local support |
| Otieno, procurement officer, county referral hospital | Preparing a tender for maternity and theatre equipment | Company documents (registration, PPB licence, tax compliance), datasheets, past installations, formal quotes | Missing licences, Gmail addresses, no client references |
| Dr. Wanjiku, opening a clinic in Thika | Equipping a new outpatient clinic and small lab on a budget | Department packages with what’s included, rough price ranges, financing or phased options | Having to ask for every price; unclear what she actually needs |
| Amina, NGO programme officer | Buying cold-chain fridges for several counties | Specs, certifications, delivery across counties, invoicing | No evidence of countrywide delivery |
| Peter, lab technologist, existing Biocare customer | Analyzer needs reagents and a service visit | Quick reorder for reagents and spares, service request, manuals | Calling several numbers to get help |
| Sales staff (internal) | Handling enquiries | Every enquiry in one place with product, facility and contact, status and owner | Leads scattered across WhatsApp, email and calls |
| Content editor (internal: IT and sales) | Keeping products and guides current | Simple admin to add products, photos, specs, brochures and articles with SEO fields | Needing a developer for every change |

## Site map and page types

The site is organised so every important search has a matching page with its own address. Counts are estimates at launch.

| Page type | URL pattern | Purpose | Approx. pages |
| --- | --- | --- | --- |
| Homepage | `/` | Rank for broad supplier searches; route to categories, departments, quotes | 1 |
| Equipment category | `/equipment/hematology-analyzers` | Rank for category searches; list and filter products | 25–35 |
| Product | `/equipment/hematology-analyzers/dymind-dh36` | Rank for model searches; full specs and quote | 250–350 machines and furniture |
| Consumables family | `/consumables/hematology-reagents` | Group reagents, tubes and kits by family with pack sizes | 40–60 |
| Brand | `/brands/dymind` | Rank for brand + Kenya; show authorisation and range | 10–15 |
| Department solution | `/solutions/laboratory`, `/solutions/maternity` | Equipment by department and facility level, with packages | 10 |
| Facility type | `/facilities/county-hospitals`, `/facilities/private-clinics` | Speak to each buyer type | 5 |
| Package | `/solutions/laboratory/level-3-lab-package` | Complete set-ups with contents and price range | 8–12 |
| Guide | `/guides/3-part-vs-5-part-hematology-analyzer` | Answer buying questions; link to products | 20 at launch, +2 a month |
| Case study | `/installations/<facility-and-equipment>` | Proof: what was installed, where, with photos | 6 at launch |
| Service and support | `/service`, `/service/request`, `/service/reagent-reorder` | Existing customers: service, reagents, manuals | 3 |
| Company and trust | `/about`, `/about/team`, `/about/licences-and-documents` | Tender-ready company profile and documents | 3 |
| Quote | `/quote` (also opened from any product or package) | Formal quotation request | 1 |
| Contact and showroom | `/contact` | Address, map, hours, people | 1 |
| Legal | `/privacy`, `/terms` | Data protection and terms | 2 |
| Search | `/search?q=` | Find any product by name, model or brand (not indexed) | 1 |

## Functional requirements

Ten modules. Document 3 (MVP scope) decides what launches first.

### 1. Catalogue and product pages

- Categories with filters: brand, type (for example 3-part or 5-part), facility level, throughput, in stock.
- Each product page: name and model, brand with authorisation note, 3–8 real photos, a one-paragraph summary, a full spec table, “best for” facility types, what’s included, warranty, installation and training, matching reagents and accessories, related products, brochure PDF, and a price display chosen by admin (quote only, “from KSh…”, or exact price).
- Two actions on every product: “Request a quote” (prefilled form) and “Ask on WhatsApp” (prefilled message with the product name and page link).
- Stock status set by admin: in stock, on order (with lead time), or discontinued (with a suggested replacement).

### 2. Consumables

- Grouped into families (hematology reagents, chemistry reagents, blood collection tubes, rapid test kits and so on), each family a single page listing items with code, pack size and compatible machines.
- A reorder list: customers tick items and quantities and send one request.

### 3. Departments, facilities and packages

- A page per department with equipment lists for each facility level (dispensary, health centre, level 4, level 5).
- Packages with a contents list, price range and “Request this package” action.
- A package builder: choose facility type, departments and options, review the list, send it as a quote request.

### 4. Enquiries and quotes

- One quote form used everywhere: name, facility, county, role, phone (WhatsApp), email, items (prefilled), quantities, timeline, budget range (optional), and a required privacy consent.
- Every enquiry gets a reference number (for example BHS-2027-0142) and goes to two places at once: the sales Gmail inbox (biocarehealthsystems@gmail.com) and WhatsApp 0723 835776, where the buyer’s chat opens with the enquiry details prefilled.
- WhatsApp and phone clicks are tracked as enquiries in analytics.

### 5. Enquiry dashboard (internal)

- List of all enquiries with status (new, contacted, quoted, won, lost), owner, product, value estimate and notes.
- Filters by status, owner, category and date; export to CSV.
- Overdue alert when an enquiry has no reply after one working day.

### 6. Service and support

- Service request form: facility, machine model and serial number, problem, urgency, photos.
- Reagent and spares reorder (see Consumables).
- Downloads: manuals, quick guides and brochures for supported machines.

### 7. Guides, case studies and news

- Guides with author (a named Biocare engineer or specialist), date, reviewed date, table of contents, and links to products.
- Case studies: facility, county, equipment, before and after, photos, and a quote from the client where permitted.

### 8. Company and trust

- About, team (names, roles, photos), licences and documents page (PPB licence, company registration, KRA compliance, manufacturer authorisation letters, ISO or CE where held), downloadable company profile PDF.
- Client logos or names only with permission.

### 9. Search

- Instant search across products, brands, model numbers, consumable codes and guides, tolerant of typos (“dymind dh 36”).

### 10. Admin (content management)

- Roles: owner, editor, sales.
- Create and edit products, categories, brands, consumables, packages, guides, case studies, team and documents.
- SEO fields on every page (title, description, social image), automatic redirects when a URL changes, and a preview before publishing.
- Bulk import and export of products by spreadsheet.

## SEO requirements

Search ranking is the main goal, so these rules apply to every page from day one.

| Area | Requirement |
| --- | --- |
| URLs | Clean, lowercase, hyphenated paths; one URL per page; no query strings for content |
| Titles and descriptions | Unique per page, written by people; products follow “Model – Type \| Price & Supplier in Kenya \| Biocare” |
| Headings | One H1 per page matching the main search phrase; logical H2s |
| Rendering | Full HTML from the server on first load; no content that appears only after JavaScript |
| Structured data | Organization and LocalBusiness on the site; Product (with brand, model, availability, offers where priced) on products; BreadcrumbList everywhere; FAQPage where FAQs appear; Article on guides |
| Redirects | Every old URL, including all `/products?product=…` and `/blog/…` addresses, redirects (301) to its new page, so existing rankings carry over |
| Sitemaps | Split sitemaps for products, categories, guides and pages, updated automatically |
| Internal links | Guides link to products; products link to reagents, related products, department pages and guides; breadcrumbs on every page |
| Images | Real photos, compressed (WebP/AVIF), descriptive file names and alt text |
| Speed | Core Web Vitals in the “good” range on mobile |
| Thin content | No page published without a real description and specs; consumables grouped into families |
| Local SEO | Google Business Profile for Ngara, consistent name, address and phone everywhere, showroom page with map |
| Measurement | Google Search Console and Google Analytics 4 from launch; enquiry clicks tracked as conversions |

## Content and product data standards

A product page is published only when it meets the minimum standard below. This rule is what fixes the copy-pasted descriptions on the current site.

| Field | Machines and furniture | Consumables |
| --- | --- | --- |
| Name, brand, model | Required | Required, with product code |
| Photos | At least 3 real photos (front, side, in use) | 1 clear pack photo |
| Summary | 60–120 words, specific to the item, written by a person | One line per item in the family table |
| Spec table | At least 8 rows from the manufacturer datasheet | Pack size, storage, shelf life, compatible machines |
| Best for | Facility types and test volumes | — |
| Warranty, installation, training | Required | — |
| Brochure PDF | Required where the manufacturer provides one | Optional |
| Price display | Admin choice: quote only, “from KSh…” or exact | Same |
| Reviewed by | Name of the Biocare person who checked the specs | Same |

**Who maintains it (default until you decide otherwise):** the IT officer manages the site and SEO; sales staff add and update products, stock status and prices; a named engineer reviews specs and writes or checks guides.

**Price display (default):** quote only for all products at launch, with admin able to switch popular machines to “from KSh…” one by one.

**Trust material to collect before launch:** licence and registration numbers, manufacturer authorisation letters, 6 installation case studies with photos and client permission, team photos and roles, showroom and workshop photos.

## Non-functional requirements

The site must load fast on a mid-range Android phone, stay up during working hours, and treat buyers’ contact details carefully.

| Area | Requirement |
| --- | --- |
| Speed | Core Web Vitals “good” on mobile: LCP under 2.5 s, INP under 200 ms, CLS under 0.1; pages under 150 KB of JavaScript |
| Devices | Works from 360 px phones to large desktops; tested on Chrome for Android, Safari on iPhone, desktop Chrome and Edge |
| Accessibility | WCAG 2.2 AA: contrast, keyboard use, labels, alt text |
| Availability | 99.9% monthly uptime; daily backups kept 30 days |
| Security | HTTPS, admin two-factor sign-in, role-based access, rate limits and bot protection on forms, audit log of admin changes |
| Data protection | Privacy notice and consent on every form; enquiry data kept only as long as needed; staff access by role, in line with Kenya’s Data Protection Act, 2019 |
| Email | Enquiries delivered to biocarehealthsystems@gmail.com through Gmail SMTP with an app password, and to WhatsApp 0723 835776 |
| Scale | Comfortably handles 5,000 products and 100,000 visits a month |
| Maintainability | Staff update content without a developer; code documented for future developers |

## Out of scope, risks and open questions

**Not in this project**

- Online payment and checkout (buyers request quotes; payment stays offline by invoice, LPO, M-Pesa or bank transfer).
- Customer accounts and order tracking.
- A mobile app.
- An AI chatbot.

**Risks**

| Risk | Impact | Response |
| --- | --- | --- |
| Product data takes longer to clean than to code | Launch delayed or thin pages go live | Launch with the top 150 machines done properly; add the rest in weekly batches |
| Trust material not collected (licences, case studies, photos) | Site looks like every competitor | Start collecting in week 1; launch pages only when content is real |
| Rankings drop when the old site is replaced | Lost enquiries for weeks | Full 301 redirect map, same domain, submit new sitemaps on launch day |
| No one keeps writing guides | Rankings stall after launch | Two guides a month assigned to named people, with a content calendar |
| Enquiries still handled ad hoc | Leads lost despite more traffic | Enquiry dashboard and one-working-day reply rule from launch |

**Open questions**

- [ ] Who adds products and articles? (default: sales add products, IT manages SEO, an engineer reviews specs)
- [ ] Which licences, client names, photos and authorisation letters can be published?
- [ ] Show “from KSh…” prices on popular machines? (default: quote only at launch, switchable per product)
- [ ] Which 150 machines matter most for launch?
- [ ] Enquiry channels: WhatsApp and Gmail (decided)
