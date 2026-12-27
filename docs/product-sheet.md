# The product sheet

How products get from the sales team onto the website.

1. Open `docs/product-sheet-template.csv` in Google Sheets (File, Import). It already lists the 345
   machines, instruments and furniture items from the old website, with a suggested category.
   Consumables are not in it; those are added to their range in the admin.
2. Sales picks the first 100 to 150 products that are still sold and fills their lines.
3. The engineer checks the specifications against the manufacturer's datasheet. The few that are
   already filled in came from the old website and have not been checked.
4. Download the sheet as CSV (File, Download, Comma-separated values) and save it as
   `data/products.csv`. Put photos in `data/photos`. Neither goes to GitHub, which is public.
5. Check it, then import it:

       npm run import:products -- data/products.csv --check
       npm run import:products -- data/products.csv

   The check lists every mistake with its product and saves nothing. The import saves nothing either
   until all mistakes are fixed.
6. The engineer opens each product in the admin and ticks the spec sign-off. The import cannot do
   this. Until then the page says our engineers are checking the specifications.

Correct the sheet and import again whenever needed. An empty cell never removes what is in the
admin, and specifications that are signed off are never changed by the import.

## Columns

| Column | What to write |
| --- | --- |
| status | `draft` (saved, not public) or `publish`. Leave empty to skip the line |
| name | As buyers search for it: brand and model, e.g. Dymind DH36. It becomes the web address, so do not change it after publishing |
| brand | Leave empty for furniture and items without a brand |
| model | Maker's model number |
| category | Keep the suggested one, or use another from `content/categories.ts` |
| type | Short description, e.g. 3-part hematology analyzer |
| summary | One or two plain sentences. Needed to publish |
| stock | `in stock`, `on order` or `discontinued`. Needed to publish |
| lead time | e.g. 3 to 4 weeks |
| key specs | Up to three, one per line in the cell: `samples/hr: 60` |
| specifications | One per line: `Throughput: 60 samples per hour`. Start a group with `# Performance` |
| best for, included, warranty, installation | Plain text |
| show price | `yes` only if management agrees to show it |
| price from | Number in shillings |
| consumables | Matching ranges, separated by `;`, e.g. `hematology-reagents; spare-parts` |
| photos | File names, separated by `;`. The first is the main photo |
| brochure | PDF file name |
| google title, google description | Optional. At most 70 and 170 characters |
| old address | Leave as it is. It sends the old page to the new one when the product is published |

In Google Sheets, Ctrl+Enter starts a new line inside a cell.
