# User flow map

**Document 4 of 7**

## Navigation

The header has five items and one button, so buyers reach any product in three clicks or fewer. On phones, search and the quote button stay visible and the rest folds into a menu.

| Place | Items |
| --- | --- |
| Top bar | Sales 0723 835776 (tap to call) · WhatsApp · Ngara showroom, open today until 5 pm |
| Header | Logo · Equipment · Consumables · Solutions · Service · About · search box · “Request a quote” button |
| Equipment mega-menu | Categories in columns (Laboratory, Imaging, Theatre and ICU, Maternity, Furniture, Dental) with brands listed beside them |
| Solutions menu | Departments (6) and facility types (5), plus “Packages” |
| Service menu | Request a service visit · Reorder reagents (later) · Manuals (later) |
| About menu | Company · Team · Licences and documents · Installations · Guides · Contact and showroom |
| Footer | All categories, departments, brands, guides, company pages, address and hours, WhatsApp, privacy and terms |
| Floating on phones | WhatsApp button (bottom right), never covering the quote button |

## Search to quote

This is the flow the whole site is built around: a buyer searches for a machine, lands on its page, and asks for a price. Grace, the Nakuru lab manager, is the example.

![Search to quote flow](diagrams/search-to-quote.png)

```mermaid
flowchart TD
  A["Searches Google: Dymind DH36 Kenya"] --> B["Lands on the product page"]
  B --> C{"Has what they need?"}
  C -- no --> D["Reads a guide or related model"]
  D -- "back to products" --> B
  C -- yes --> E{"How do they ask?"}
  E -- WhatsApp --> F["WhatsApp chat opens, product name and page link prefilled"]
  E -- "quote form" --> G["Quote form, product prefilled"]
  G --> H["Reference shown; saved in admin"]
  H --> I["Sent to Gmail; WhatsApp opens"]
  I --> J["Sales reply within one working day"]
  F --> J
```

Searches Google: Dymind DH36 Kenya\
Lands on the product page\
Has what they need?\
Reads a guide or related model\
How do they ask?\
WhatsApp chat opens · Product name and page link prefilled\
Quote form, product prefilled\
Reference shown; saved in admin\
Sent to Gmail; WhatsApp opens\
Sales reply within one working day\
no\
yes\
WhatsApp\
quote form\
back to products

Whichever way she asks, the enquiry carries the product name and page link, so sales know exactly what she was looking at.

## Equipping a new facility

Dr. Wanjiku is opening a clinic with a small lab in Thika. She thinks in departments and budgets, not model numbers, so the flow starts from what she is building.

1. **Lands on a department or facility page** from Google (“how to start a medical laboratory in Kenya”) or the Solutions menu.
2. **Picks her facility level** (dispensary, health centre, level 4, level 5); the equipment list updates to what that level needs.
3. **Opens a package**, such as “Level 3 laboratory package”, and sees every item with a link to its product page, the price range or “quote”, and what installation and training are included.
4. **Adjusts the list** by noting items to add or remove in the quote form (the full package builder comes in release 1.1).
5. **Taps “Request this package”**: the quote form opens with the package and facility already filled in.
6. **Sends it**: she sees her reference number, the enquiry goes to Gmail, and WhatsApp opens with the package details ready to send to 0723 835776.

## Tender and procurement officer

Otieno is preparing a county tender. His first question is whether Biocare is eligible, so the trust evidence must be two clicks from anywhere.

1. **Arrives on a product or the homepage** and opens About → Licences and documents.
2. **Checks the documents**: company registration, PPB licence number and expiry, tax compliance, manufacturer authorisation letters, each viewable or downloadable as PDF.
3. **Downloads the company profile PDF** for the tender file.
4. **Opens Installations** to see named county and private hospitals Biocare has equipped, with photos.
5. **Builds his list** from product pages, downloading each brochure.
6. **Requests a formal quote** with the tender reference in the form; the enquiry is tagged “tender” so sales see it first.

## Existing customer: service request

Peter’s analyzer is showing an error. He needs help today, so the service form is short and goes straight to the same WhatsApp and Gmail channels.

1. **Opens Service → Request a service visit** (or taps “Need service?” on the product page of his machine).
2. **Fills in** facility, county, machine model (searchable list), serial number, the problem, urgency (machine down, working with errors, routine maintenance), and up to 3 photos.
3. **Sends it**: he gets a reference number (for example SRV-2027-0058); the request goes to Gmail and WhatsApp opens with the details ready to send.
4. **Biocare replies** on WhatsApp to confirm a visit or remote help; urgent “machine down” requests are marked at the top of the admin list.

## Enquiry handling inside Biocare

More traffic only pays off if no enquiry is lost. Every enquiry, from any channel, ends up in one list in the admin and is followed until it is won or lost.

![Enquiry handling flow](diagrams/enquiry-handling.png)

```mermaid
flowchart TD
  Q["Quote form"] --> L
  SV["Service form"] --> L
  W["WhatsApp chat"] --> L
  P["Phone call"] --> L
  L["Logged in admin, status New (forms log themselves; sales log chats and calls)"] --> R["Sales reply within one working day"]
  R --> D{"Formal quote needed?"}
  D -- no --> C["Answered and closed"]
  D -- yes --> QS["Quote sent; status Quoted"]
  QS --> F["Follow up after 3 and 7 days"]
  F --> O{"Outcome?"}
  O --> LOST["Lost: reason recorded"]
  O --> WON["Won: delivery, install, training"]
```

Quote form\
Service form\
WhatsApp chat\
Phone call\
Logged in admin, status New · Forms log themselves; sales log chats and calls\
Sales reply within one working day\
Formal quote needed?\
Answered and closed\
Quote sent; status Quoted\
Follow up after 3 and 7 days\
Outcome?\
Lost · Reason recorded\
Won · Delivery, install, training\
no\
yes

Form enquiries arrive in Gmail and on WhatsApp and log themselves in the admin. Enquiries that start directly on WhatsApp or by phone are added by sales in under a minute, so the monthly report shows the true number of enquiries and where they came from.

## Staff publishing a product

A product goes live only after it meets the data standard, and Google hears about it straight away.

1. **Sales creates a draft** in the admin: name, brand, model, category, photos, summary, spec table, warranty and installation, brochure, price display and stock status.
2. **The admin checks the minimum standard** and shows what is missing (for example “2 more photos needed”, “spec table has 5 rows, needs 8”).
3. **An engineer reviews** the specs and adds their name as reviewer.
4. **Preview** shows exactly how the page will look on phone and desktop, including its Google title and description.
5. **Publish**: the product page and its category, brand and related pages refresh within seconds, and the sitemap updates.
6. **If a product’s URL ever changes**, the admin creates the 301 redirect automatically so no ranking is lost.
