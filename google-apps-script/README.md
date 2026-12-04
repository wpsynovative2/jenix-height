# Enquiry form → Google Sheet + email

The website's enquiry forms post to `/api/enquiry` (Next.js), which validates the
details and forwards them to a Google Apps Script web app. The script appends a row
to a Google Sheet and emails the sales team (and, optionally, thanks the visitor).

## 1. Create the sheet and script

1. Create a new Google Sheet, for example **Jenix Heights – Website Enquiries**.
2. In the sheet, open **Extensions → Apps Script**.
3. Replace the contents of `Code.gs` with [`Code.gs`](./Code.gs) from this folder.
4. At the top of the file, set `NOTIFY_EMAILS` to the address(es) that should get
   each enquiry, for example `'sales@yourdomain.com, manager@yourdomain.com'`.
5. Save.

## 2. Add the shared secret

The secret stops anyone who finds the script URL from posting fake rows.

1. In Apps Script, open **Project Settings** (gear icon) → **Script properties** →
   **Add script property**.
2. Property `SHARED_SECRET`, value: a long random string, for example the output of
   `openssl rand -hex 24`.
3. Save. Use the same value for `GAS_SHARED_SECRET` in step 4.

## 3. Grant permissions and deploy

1. In the editor, choose `testSetup` from the function menu and press **Run**.
   Approve the permissions (Sheets and Gmail). This creates the header row, adds one
   test row and sends one test email. Delete the test row afterwards.
2. **Deploy → New deployment** → type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
3. Press **Deploy** and copy the **Web app URL** (it ends in `/exec`).

> After any later change to `Code.gs`, use **Deploy → Manage deployments → Edit →
> Version: New version** so the same URL serves the new code.

## 4. Configure the website

Create `.env.local` in the project root (see `.env.example`):

```bash
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec
GAS_SHARED_SECRET=the-same-value-as-SHARED_SECRET
```

Add the same two variables to your hosting provider (for example Vercel →
Project → Settings → Environment Variables) and redeploy.

Without `GOOGLE_SCRIPT_URL`, the development server logs each enquiry to the
terminal instead of saving it, and production shows visitors a "call us" message.

## What gets saved

| Column | Notes |
| --- | --- |
| Received (IST), Name, Mobile, Email | Mobile is stored as `+91XXXXXXXXXX` |
| Interested in, Request, Unit / details | Request is call back, brochure, price or site visit |
| Message, Form | Form shows which button or section the visitor used |
| UTM source/medium/campaign/term/content, GCLID, FBCLID, Referrer, Landing page | From the visitor's first page view |
| Submitted from, Device, Consent | |
| Status | Starts as `New`; use it to track follow-ups |

## Limits

Gmail accounts can send about 100 emails a day from Apps Script (Google Workspace
accounts about 1,500). Each enquiry uses one email, plus one more when the auto-reply
is on. Turn off `SEND_AUTO_REPLY` if you expect heavy traffic on a Gmail account.
