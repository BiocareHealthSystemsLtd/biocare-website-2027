# UI design plan

**Document 5 of 7**

## Design direction

The look is called **Datasheet**: the site should feel like a well-made manufacturer’s specification sheet and a calibration certificate, not a marketing template. Precise, calm, factual and unmistakably Biocare, built from the exact plum, blues, indigo and ECG red of the Biocare logo.

- **The equipment is the hero.** Real photos of real machines on clean grey backgrounds; the interface stays out of the way.
- **Facts over adjectives.** Numbers, models, licence numbers, county names and engineer names do the persuading.
- **Engineered, not decorated.** Thin rules, tight grids, small corners and tabular numbers; no gradients, glows, blobs or floating 3D shapes.
- **One signature element: the spec sheet.** Every product page carries a full specification table set like a datasheet, ending in a sign-off line: “Specifications checked by Eng. \[name\], Biocare Biomedical, \[date\]”. No competitor has it, and it is the clearest proof that real engineers stand behind the site.
- **One motif, used once:** the thin ECG line from the logo appears as a single divider in the site header, nowhere else.

This rules out stock photos, icon-card grids, AI chat widgets and generic slogans everywhere on the site.

## Colour palette

Every colour is sampled from the logo file itself: plum from “BIOCARE”, mid blue from “HEALTH”, sky blue from “SYSTEMS”, red from the ECG line, indigo from the flask outline and lavender from the flask fill. Where a logo colour is too light for text, a deeper shade of the same hue takes its place for text, and the logo colour is kept for graphics. Every text and button pairing below passes WCAG AA (4.5:1 or better).

| Token | Hex | From the logo | Job | Contrast |
| --- | --- | --- | --- | --- |
| `plum` | #A54482 | “BIOCARE” wordmark, exact | Brand; primary buttons (“Request a quote”); active navigation | 5.6:1 with white text |
| `plum-deep` | #7E2F63 | Deeper plum | Primary button hover and pressed; plum text on tinted panels | 8.5:1 on white |
| `plum-tint` | #F6ECF3 | Lightest plum | Selected filters, sign-off band, quote panel background | Background only; plum text on it 4.9:1 |
| `lavender` | #C280B0 | Flask fill, exact | Selected chip borders, small graphic accents | Graphics only, never text |
| `blue` | #1974A6 | “HEALTH”, exact | Links, secondary buttons, focus ring, info notes | 5.1:1 on white |
| `sky` | #22AAE2 | “SYSTEMS”, exact | Icons and accents on indigo (top bar, footer), charts | Never text on white (2.7:1); 4.0:1 on indigo for icons |
| `ecg-red` | #ED1C24 | ECG line, exact | The single header ECG line | Graphic only (4.4:1) |
| `alert-red` | #C8161D | Deeper ECG red | “Machine down” urgency, errors (always with an icon and words) | 5.9:1 on white |
| `indigo` | #2E3192 | Flask outline, exact | Top bar and footer background, spec-table group titles | 10.7:1 with white text |
| `ink` | #1C1E3F | Indigo, darkened | Headings and body text | 16.1:1 on white |
| `slate` | #565A75 | Indigo, greyed | Secondary text, captions, spec-table labels | 6.7:1 on white |
| `steel` | #F5F6FA | Indigo, lightest | Product photo backgrounds, alternate spec-table rows | Background only |
| `rule` | #DCDDE8 | Indigo, light | Hairline borders and table rules | Borders only |
| `in-stock` | #1F7A4D | Status, not logo | “In stock” status text and dot | 5.3:1 on white |
| `on-order` | #8A5300 | Status, not logo | “On order, 3–4 weeks” status text | 6.3:1 on white |
| `whatsapp` | #25D366 | WhatsApp brand | WhatsApp button only, with ink text | 8.1:1 with ink |
| `white` | #FFFFFF | Logo background | Page background | — |

**Rules for colour:** plum is the only colour for the main action, once per screen; blue is for links and secondary actions; indigo frames the page at the top and bottom, as it frames the flask in the logo; sky blue and lavender are accents only and never carry text on white; the bright logo red appears only as the ECG line, and never decorates. There is no dark mode: buyers use the site at work in daylight, and one well-tuned light theme keeps product photos accurate.

## Typography

Two typefaces with clearly different jobs, both free on Google Fonts and loaded with `next/font`. Archivo, set semi-condensed and bold, gives headings and model names the firm, engineered voice of an equipment nameplate. IBM Plex Sans gives body text and spec tables a precise, technical calm with true tabular numbers.

| Role | Typeface | Settings |
| --- | --- | --- |
| Headings, model names, prices | Archivo | Width 87.5 (semi-condensed), weights 600 and 700 |
| Body, navigation, forms, buttons | IBM Plex Sans | Weights 400, 500, 600 |
| Spec tables, codes, quantities | IBM Plex Sans | Tabular figures (`font-variant-numeric: tabular-nums`) |

**Type scale** (ratio 1.2, base 16 px on phones, 17 px on desktop)

| Token | Size / line height | Typeface | Used for |
| --- | --- | --- | --- |
| `display` | 44 / 48 px | Archivo 700 | Homepage headline only |
| `h1` | 36 / 42 px | Archivo 700 | Page titles, product model names |
| `h2` | 28 / 34 px | Archivo 600 | Section titles |
| `h3` | 22 / 28 px | Archivo 600 | Card titles, spec-table group titles |
| `lead` | 19 / 30 px | Plex Sans 400 | Product summary, page intros |
| `body` | 16–17 / 26 px | Plex Sans 400 | Paragraphs, guides |
| `label` | 14 / 20 px | Plex Sans 500 | Spec labels, form labels, breadcrumbs |
| `small` | 13 / 18 px | Plex Sans 400 | Captions, legal lines |

**Rules for type:** sentence case everywhere, never all-caps labels; body text no wider than 70 characters; left-aligned throughout; model numbers are never broken across lines.

## Layout, grid, spacing and corners

A 12-column grid, 1280 px maximum width, everything left-aligned, on a 4 px spacing scale. Corners are small and borders are hairlines, the way instrument panels and datasheets look.

| Token | Value | Use |
| --- | --- | --- |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96 px | 16 px phone margins, 32 px desktop gutters, 64–96 px between homepage sections |
| Corners | 4 px inputs and tags, 6 px buttons, 8 px cards and photos | Never fully rounded, except status dots |
| Borders | 1 px `rule` lines | Separate cards and table rows instead of shadows |
| Shadow | One only: dropdown menus and the mobile filter sheet | Nothing else floats |
| Breakpoints | 360, 768, 1024, 1280 px | Phone, tablet, laptop, desktop |

**Product page** (desktop)

```
+----------------------------------------------------------------+
| Sales 0723 835776 | WhatsApp | Ngara showroom, open until 5 pm |
| BIOCARE  Equipment Consumables Solutions Service About [search] [Request a quote] |
| ~~~~~~~~~~~~~~~~~~~~ thin ECG line ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ |
| Equipment / Hematology analyzers / Dymind DH36                  |
|                                                                |
| +--------------------------+  Dymind DH36                      |
| |                          |  3-part auto hematology analyzer   |
| |   real product photo     |  Authorised Dymind distributor     |
| |   on steel grey          |  * In stock, Nairobi               |
| |                          |                                    |
| +--------------------------+  60 tests/hr | 21 parameters | 9 uL|
| [ ] [ ] [ ] [ ]  thumbnails   [ Request a quote ] [ WhatsApp ]   |
|                               Warranty 12 months, installation   |
|                               and training included             |
|----------------------------------------------------------------|
| Specifications                              [Download brochure] |
| Throughput ............................. 60 samples per hour   |
| Parameters ............................. 21 + 3 histograms     |
| Sample volume ......................... 9 uL whole blood       |
| ...                                                            |
| Specifications checked by Eng. [name], Biocare Biomedical, [date] |
|----------------------------------------------------------------|
| Reagents for this analyzer | Related analyzers | Guides        |
+----------------------------------------------------------------+
```

**Category page on a phone:** title and one-line intro, then a “Filters (3)” button that opens a bottom sheet, then the product list. The list always starts within the first screen, which fixes the current site’s problem of filters pushing products out of view.

## Core components

About fifteen components carry the whole site. Each has default, hover, focus, disabled and loading states.

| Component | Look | Notes |
| --- | --- | --- |
| Primary button | Plum fill, white text, 48 px tall, 6 px corners | “Request a quote”; once per screen |
| Secondary button | Blue 1.5 px outline, blue text | “Download brochure”, “View all” |
| WhatsApp button | WhatsApp green with ink text and the WhatsApp icon | “Ask on WhatsApp”; opens a prefilled chat |
| Top bar | Indigo band, white text and sky-blue icons: sales number, WhatsApp, showroom hours that show open or closed now | Present on every page |
| Header | White, logo left, menus, search, plum quote button; the thin ECG red line beneath | Sticky on scroll at reduced height |
| Product card | Photo on steel grey, model in Archivo, brand, 3 key specs with tabular numbers, stock status, “Quote” and WhatsApp icons | 4 per row desktop, 2 tablet, 1 phone |
| Spec table | Two columns, label in slate, value in ink, alternate steel rows, group titles in indigo, sign-off line | The signature element |
| Stock badge | Dot plus words: “In stock, Nairobi” (green), “On order, 3–4 weeks” (amber), “Discontinued, see DH36 replacement” (slate) | Never colour alone |
| Filter panel | Checkbox groups on desktop sidebar; bottom sheet on phones | Shows result count live |
| Breadcrumbs | Slate text with chevrons | Every page except home |
| Quote form | Steel panel, labels above fields, 48 px inputs, required consent box, reference number on success | Same form everywhere, prefilled by context |
| Department tile | Real department photo, title, facility levels covered, “See equipment” | Solutions pages |
| Package card | Title, facility level, item count, price range or “Quote”, “Request this package” |  |
| Document row | File icon, document name, number and expiry, “View PDF” | Licences page |
| Installation card | Facility photo, facility and county, equipment installed, date | Case studies |

## Photography, icons and motion

Real photography is the single biggest difference between a trusted supplier site and an AI-looking one, so it is planned like any other part of the build.

- **Product photos:** shot in the Ngara showroom on a plain light-grey sweep, same angle and lighting for every machine: front, three-quarter, screen close-up, and one in use. Manufacturer photos only until Biocare’s own are ready, never stock.
- **People and places:** engineers installing and calibrating, the workshop, the warehouse, deliveries to facilities, all with permission and names where people agree.
- **Department pages:** real photos from installations Biocare has done, with the facility’s permission.
- **Never:** stock photos of smiling doctors, AI-generated images, or illustrations of people.
- **Icons:** Lucide line icons at 20–24 px, 1.5 px stroke, used only where they help scanning (phone, WhatsApp, download, stock status).
- **Motion:** almost none. Menus and the filter sheet slide in over 150–200 ms; photos swap without effects. No scroll animations, no auto-playing carousels. Reduced-motion settings are respected.

## Voice and copy

Biocare writes like an experienced Kenyan biomedical engineer talking to a lab manager: direct, specific and respectful, never salesy. Buttons say exactly what happens.

| Situation | Write | Not |
| --- | --- | --- |
| Homepage headline | Laboratory, hospital and theatre equipment, installed and serviced by our own engineers | Elevating healthcare with cutting-edge solutions |
| Product summary | A 3-part analyzer for clinics and small labs running up to 200 samples a day. Needs only 9 µL of blood, so it suits children. | Kenya’s choice for daily hematology diagnostics |
| Quote button | Request a quote | Submit, Get started |
| Form sent | Request BHS-2027-0142 received. It’s in our sales inbox, and WhatsApp is open so you can send it to us there too. We reply within one working day. | Thank you for your submission! |
| Out of stock | On order, 3–4 weeks. Ask us about the DH33, which is in stock. | Unavailable |
| Error | Enter a phone number we can reach you on, for example 0712 345 678. | Invalid input |
| Trust claim | Pharmacy and Poisons Board licence no. \[number\], valid to \[date\]. | Fully certified and compliant |

**Banned words:** cutting-edge, state-of-the-art, seamless, elevate, empower, revolutionary, world-class, one-stop shop, “Kenya’s choice”. Every claim on the site must be something Biocare can show proof of.

## Accessibility rules

Every template meets WCAG 2.2 AA before launch.

- [ ] Text and buttons meet the contrast ratios in the palette table
- [ ] Tap targets at least 44 × 44 px
- [ ] Visible focus ring on everything keyboard-reachable: 2 px blue ring with a 2 px gap
- [ ] Every product photo has alt text naming the model and view (“Dymind DH36, front view”)
- [ ] Spec tables use real table markup with header cells, so screen readers read label and value together
- [ ] Errors written in words beside the field, never colour alone; stock status always has words
- [ ] Text can be enlarged to 200% without anything cut off
- [ ] Page language set to English (Kenya): `lang="en-KE"`
- [ ] Reduced-motion setting respected

## Design tokens for Tailwind CSS v4

This goes into `app/globals.css` as it stands. Tailwind’s default spacing unit is 4 px, which matches the spacing scale.

```css
@import "tailwindcss";

@theme {
  /* sampled from the Biocare logo */
  --color-plum: #A54482;
  --color-plum-deep: #7E2F63;
  --color-plum-tint: #F6ECF3;
  --color-lavender: #C280B0;
  --color-blue: #1974A6;
  --color-sky: #22AAE2;
  --color-ecg-red: #ED1C24;
  --color-alert-red: #C8161D;
  --color-indigo: #2E3192;
  --color-ink: #1C1E3F;
  --color-slate: #565A75;
  --color-steel: #F5F6FA;
  --color-rule: #DCDDE8;
  /* status and WhatsApp */
  --color-in-stock: #1F7A4D;
  --color-on-order: #8A5300;
  --color-whatsapp: #25D366;

  /* set by next/font: variable "--font-archivo" and "--font-plex" */
  --font-display: var(--font-archivo), "Arial Narrow", sans-serif;
  --font-sans: var(--font-plex), system-ui, sans-serif;

  --text-display: 2.75rem;
  --text-display--line-height: 3rem;
  --text-h1: 2.25rem;
  --text-h1--line-height: 2.625rem;
  --text-h2: 1.75rem;
  --text-h2--line-height: 2.125rem;
  --text-h3: 1.375rem;
  --text-h3--line-height: 1.75rem;
  --text-lead: 1.1875rem;
  --text-lead--line-height: 1.875rem;
  --text-body: 1rem;
  --text-body--line-height: 1.625rem;
  --text-label: 0.875rem;
  --text-label--line-height: 1.25rem;
  --text-small: 0.8125rem;
  --text-small--line-height: 1.125rem;

  --radius-tag: 4px;
  --radius-button: 6px;
  --radius-card: 8px;

  --shadow-menu: 0 8px 24px rgb(28 30 63 / 0.12);
}

body {
  background: #FFFFFF;
  color: var(--color-ink);
  font-family: var(--font-sans);
}

h1, h2, h3, .font-display {
  font-family: var(--font-display);
  font-stretch: 87.5%;
}

:focus-visible { outline: 2px solid var(--color-blue); outline-offset: 2px; }

.tabular { font-variant-numeric: tabular-nums; }
```
