# Setting up photos, statistics and the live database

Keys go only into Vercel (Project, Settings, Environment Variables) and `.env.local`. Never into
chat, email or GitHub. After changing variables in Vercel, redeploy for them to take effect.

## Photo storage: Backblaze B2

Needed before the first upload in the admin. Files uploaded without it are lost at the next deploy.

1. Create a Backblaze B2 account in the region EU Central. The region cannot be changed later.
2. Create a bucket, for example `biocare-media-ke`, and keep it **Private**. The website serves the
   files itself. Note the bucket's endpoint, which looks like `s3.eu-central-003.backblazeb2.com`.
3. Under Application Keys add a key for this bucket only, with Read and Write access. Backblaze shows
   the secret once.
4. Add these in Vercel for Production and Preview:

   | Variable | Value |
   | --- | --- |
   | `STORAGE_ENDPOINT` | the endpoint from step 2 |
   | `STORAGE_BUCKET` | the bucket name |
   | `STORAGE_KEY_ID` | the keyID |
   | `STORAGE_SECRET_KEY` | the applicationKey |

   Leave `NEXT_PUBLIC_MEDIA_URL` empty.
5. Redeploy, then upload one photo in the admin and check that it still shows after another redeploy.

Cloudflare R2 works with the same four variables if we ever move.

Vercel refuses uploads over 4.5 MB through the admin. Save photos smaller than that.

## Visit statistics: Google Tag Manager, Analytics and Clarity

1. Create a Google Analytics 4 property, a Microsoft Clarity project and a Google Tag Manager
   container of the type Web.
2. In Tag Manager add the Google tag with the Analytics ID and the Clarity tag with the project ID,
   both on "All Pages".
3. Add Analytics event tags for the events the site sends: `enquiry_sent`, `whatsapp_click` and
   `phone_click`. Publish the container.
4. In the admin add this to the privacy policy, under "What we collect":

   > If you agree, Google Analytics and Microsoft Clarity use cookies to count visits and show us how
   > pages are used. If you say no, they are not loaded. You can change your answer with "Cookie
   > choices" at the bottom of every page.

5. Add `NEXT_PUBLIC_GTM_ID` in Vercel for Production and redeploy.

Without that variable there is no notice and nothing is measured. With it, nothing loads from Google
until the visitor says yes.

## A separate database for the live site

Today the live site, previews and the computer used for development share one database. Split them
before real customers use the site, ideally after the first product import.

1. In Neon open the project and create a branch named `live` from the branch in use now. It starts
   as a full copy, so products, texts and logins are all there.
2. Copy the connection string of the `live` branch.
3. In Vercel edit `DATABASE_URI`: untick Production, keep Preview, save.
4. Add `DATABASE_URI` again with the new string, for Production only.
5. Redeploy production. Sign in to the live admin and send a test quote; it must appear there and
   not in the preview site's admin.

From then on, changes made in one database do not reach the other. Edit products in the live admin.
Import commands use the database named in `.env.local`, so check which one it is before running them.
