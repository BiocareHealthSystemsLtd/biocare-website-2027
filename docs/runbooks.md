# When something goes wrong

Work through the steps in order. If a fix changes how something works, add a note to
`docs/decisions.md`. Keys go only into Vercel and `.env.local`.

Logs are in Vercel: open the project, then Logs. Sentry is planned but not installed.

## The site is down or very slow

1. Check the status pages of Vercel, Neon and Cloudflare.
2. If it began after a deploy, roll back: Vercel, Deployments, the last good one, Promote to
   Production.
3. If a provider is down, wait, and put the phone and WhatsApp numbers on Google Business Profile.

A rollback brings back old code, not old data.

## A deploy broke a page

1. Roll back as above.
2. Read the build log and Logs in Vercel.
3. Fix it on a branch, check the preview link, then merge.

## Enquiry emails stopped

1. Open Enquiries in the admin. If new ones are there, nothing is lost. Reply from there.
2. Look at "Email to sales". **Not set up** means `GMAIL_USER` or `GMAIL_APP_PASSWORD` is missing in
   Vercel. **Failed** means Gmail refused or could not be reached; search the logs for `SMTP`.
3. The usual cause is a revoked app password, or 2-step verification turned off. Make a new app
   password, update `GMAIL_APP_PASSWORD` in Vercel and redeploy.
4. Send a test quote and check that it arrives.

## Enquiries are not saved

Buyers see "We could not save your request" and are offered WhatsApp, so watch WhatsApp meanwhile.

1. Search the Vercel logs for `/api/enquiry`.
2. "Enquiry not saved" means the database: check Neon's status and usage limits.
3. "Turnstile check failed", or buyers seeing "The spam check did not finish": check both Turnstile
   keys in Vercel and that the website address is allowed in Turnstile.
4. "Several requests just came from your network" is the limit of 8 forms in 10 minutes from one
   address. It clears by itself.

## Spam enquiries

1. Check that the Turnstile and Upstash variables are set in Vercel. Without them the checks are off.
2. If they are set, lower the limit in `lib/enquiry/spam.ts`.
3. Once the domain runs through Cloudflare, block the sender's address there.

## Photos are missing

- **Uploaded in the admin**: check that all four `STORAGE_` variables are set in Vercel. Files
  uploaded before storage was connected are lost and must be uploaded again.
- **All uploaded photos at once**: the Backblaze key was deleted, or the account reached its free
  limit. Check both in Backblaze. Setup is in `docs/accounts-setup.md`.
- **Maker photos and backgrounds** are files in `public/photos`. If they are missing, roll back.

## Content was changed or loaded by mistake

All environments share one database, so commands run on a computer change the live site.

1. Stop the command. Write down the time and what it was.
2. One product, article, solution or page: open it in the admin, Versions, and restore the earlier one.
3. Many records: in Neon, make a branch from a time just before the mistake and compare. How far back
   Neon goes depends on the plan. Restoring the whole database also removes enquiries that arrived
   since, so copy those first.

To prevent it: separate the databases (`docs/accounts-setup.md`) and run imports with `--check` first.

## Google reports pages not found

1. Search Console, Pages, Not found. Note each address.
2. Add a redirect for each in the admin.
3. Choose Validate fix.

## Rankings dropped suddenly

1. Open `/robots.txt` and the source of the home page. After launch neither may block Google. The
   site is `noindex` unless `NEXT_PUBLIC_SITE_URL` is the biocarehealthsystems.co.ke address.
2. Search Console: Manual actions and Security issues.
3. Compare the pages that dropped with recent entries in `docs/decisions.md`.

A small dip for four to eight weeks after launch is normal.

## Someone is locked out, or leaves

- **Locked out**: wait 15 minutes, or an admin sets a new password under Users.
- **Leaves**: delete their account the same day. Remove them from GitHub, Vercel, Neon and Cloudflare,
  and change any shared password they knew.

Keep at least two admin accounts, so one lost password does not lock everyone out.

## The domain is about to expire

Renew it with the .co.ke registrar. Keep auto-renew on with a company card, and send reminders to a
shared IT mailbox. Vercel renews the HTTPS certificate by itself.

## Contacts

Keep these in the company password manager, not here: registrar, Cloudflare, Vercel, Neon, Google
account admin, and who holds each login.
