# Contact form: Google Apps Script setup

The website's contact form posts to a Google Apps Script web app. The script
saves each enquiry as a row in a Google Sheet and emails it to
engagements@threatory.io. Replying to that email goes straight to the visitor.

Do this once, signed in to a company Google account (ideally the one that owns
engagements@threatory.io), not a personal one. Whoever owns the Sheet owns the
enquiries.

## 1. Create the Sheet and paste the script

1. Go to https://sheets.new and name the spreadsheet **Website enquiries**.
2. In the Sheet, open **Extensions > Apps Script**.
3. Delete the starter code in `Code.gs` and paste in the whole of
   [`Code.gs`](Code.gs) from this folder. Press **Save** (disk icon).

## 2. Run setup once

1. In the toolbar's function menu pick **setup**, then press **Run**.
2. Google asks for permission. Choose your account, then
   **Advanced > Go to (project name) (unsafe) > Allow**. The warning appears
   because the script is yours and not reviewed by Google.
3. Check that an **Enquiries** tab appeared in the Sheet and that a
   "Contact form is set up" email arrived at engagements@threatory.io.

## 3. Publish it as a web app

1. Press **Deploy > New deployment**. Click the gear next to "Select type" and
   choose **Web app**.
2. Set:
   - Description: `Website contact form`
   - Execute as: **Me**
   - Who has access: **Anyone**
3. Press **Deploy** and copy the **Web app URL**. It looks like
   `https://script.google.com/macros/s/AKfy.../exec`.
4. Put that URL in `site.formEndpoint` in `lib/content.ts`. The URL is
   meant to be public.

## Changing the script later

Edit the code, save, then **Deploy > Manage deployments**, press the pencil on
the existing deployment, choose **Version: New version** and **Deploy**. This
keeps the same URL. Creating a *new* deployment would give a new URL that the
website does not know about.

## Limits

- Google allows about 1,500 script emails a day on Workspace accounts and 100
  on free Gmail accounts.
- The script accepts at most 30 enquiries an hour (`MAX_PER_HOUR`) so a bot
  cannot use up that allowance. Visitors past the limit are asked to email
  directly.
- Submissions that fill in the hidden `website` field are treated as spam and
  dropped without an email.
