# Admin guide

For anyone who adds or updates products and articles. Sign in at `/admin` on the website with your
own account. Never share logins. After five wrong passwords the account locks for 15 minutes.

Forgot your password? Ask IT to set a new one. The "Forgot password" link cannot send emails yet.

## Who can do what

| Role | Can |
| --- | --- |
| Admin (IT) | Everything, including users, settings, redirects and deleting |
| Editor (marketing, sales lead) | Add, edit and publish products, categories, brands, solutions, articles and pages |
| Engineer (biomedical) | Correct a product's full spec table and sign it off |
| Sales | Read, add and update enquiries |

Changes to published content show on the site the next time someone opens the page.

## Add a product

1. Open Products and choose Create New. On the Product tab fill in the name as buyers search for it
   (brand and model), then the brand, model and category. Furniture often has no brand; leave it empty.
2. The web address is made from the name. Do not change it after publishing; ask IT if you must.
3. Write a summary of one or two sentences: who it is for and the one thing that sets it apart. Use
   facts, not adjectives.
4. Add photos, front view first, at least 1600 px wide and smaller than 4.5 MB. Describe each one,
   for example "Dymind DH36, front view". Add the brochure if you have the PDF.
   **Do not upload photos or PDFs until IT confirms that photo storage (R2) is connected.** Files
   uploaded before then are lost.
5. On the Specifications tab add up to three key specs, which show on the product card, and the full
   spec table copied from the maker's datasheet.
6. On the Buying tab set the stock:
   - **In stock** shows "In stock, Nairobi". Use it only when we have the item here.
   - **On order** shows the delivery time you type, for example "3 to 4 weeks".
   - **Discontinued**: choose the replacement.
7. Leave "Show price" off unless management has approved a public price.
8. Save as a draft and ask an engineer to check the specs.
9. Publish, then open the page on your phone and read it once.

You can publish before the sign-off. The page then says our engineers are checking the
specifications, and the full table stays hidden. Key specs show at once, so check those yourself.

To add many products together, use the sheet: `docs/product-sheet.md`.

## Sign off specs (engineers)

1. Open the product and go to the Specifications tab.
2. Compare every row with the maker's datasheet, and with the machine if it is here. Correct what is
   wrong.
3. Tick "Specs checked against the datasheet" and save. Your name and the date fill in by themselves
   and show under the table on the site.

If an editor changes the table later, the sign-off is removed and the table is hidden until you sign
again. An engineer cannot publish a draft; an editor does that.

## Update stock

Open the product, go to the Buying tab, change the stock and publish. Do this the same day an item
runs out or arrives.

## Retire a product

Do not delete or unpublish a product that is live. Set it to Discontinued and choose the
replacement. The page stays in Google and points buyers to the new model.

## Items without their own page

Consumables, instruments and small items are listed by name on their category or range. Open
Categories, choose one, and add or remove lines under "Items without a page of their own". An empty
category does not show in the menu.

## Write an article

1. Open Articles and choose Create New. Pick one question a buyer really asks and use it as the title.
2. Answer it in the first paragraph. Aim for 800 to 1,500 words.
3. Fill in the author: a named Biocare engineer or specialist who has read it.
4. Choose two or three related products and fill in the Google title and description.
5. Publish. Two a month is a good pace.

Six guides are waiting as drafts. Each needs an engineer to read it and be named as the author.

## Settings (IT)

- **Contact details and hours**: phones, email, address and opening hours. They show on every page.
- **Licences, team and clients**: shown on the About page. An empty part does not show. A client can
  only be saved once they have agreed in writing.
- **Users**: one account per person with the smallest role that lets them do their work. To reset a
  password, open the user and choose Change Password.
- **Redirects**: the old path, for example `/products?product=old-model`, and the new path. Test the
  old address in a private browser window.
