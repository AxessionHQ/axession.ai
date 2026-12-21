# Contact form backend: Google Sheets setup

The site's contact forms post to a Google Apps Script web app, which checks the reCAPTCHA token, appends a row to a
Google Sheet and emails a notification. The script is `google-apps-script/contact-form-v2.gs`; the form is
`components/homepage/ContactForm.tsx`. Their payload keys match exactly.

## The forms

| Where | Form | Sent as |
|---|---|---|
| Homepage (`/#contact`) | Short "I'm a…" form: name, work email, company, who you are, role, phone, message | `call`, with `[I'm a: …]` prefixed to the message |
| `/warehouses`, `/hospitality`, `/partners` | Two-option form: **Partner with us** (default) or **20-minute call** | `partner` or `call` |
| `/operators` | Application form (`components/operators/ApplyForm.tsx`) | `apply`, written to its own tab, **Applicants** (below) |

The `partner` option adds optional fields: partner type, site type, number of sites, region and whether the site has
CCTV.

Name, work email and company are required. The script rejects a submission without them or with an invalid email.

## 1. Create the sheet and the script

1. Create a Google Sheet (for example "Axession contacts").
2. **Extensions → Apps Script.** Delete the default code.
3. Paste the contents of `google-apps-script/contact-form-v2.gs`.
4. Set the configuration at the top:
   ```javascript
   const CONTACT_SHEET_NAME = 'Contacts v2';
   const CONTACT_EMAIL = 'you@example.com';          // where notifications go
   const ENABLE_CONTACT_NOTIFICATIONS = true;
   const RECAPTCHA_SECRET_KEY = 'your_secret_key';   // from the reCAPTCHA admin console (step 3)
   const RECAPTCHA_SCORE_THRESHOLD = 0.5;            // 0.0–1.0; raise it if spam gets through
   ```
5. Save.

The script creates the `Contacts v2` tab and its header row on the first submission (`ensureHeaders`).

## 2. Deploy it as a web app

1. **Deploy → New deployment**, type **Web app**.
2. **Execute as:** Me · **Who has access:** Anyone.
3. Deploy, authorise when asked (Advanced → Go to project → Allow), and copy the Web App URL.

After any later change to the script: **Deploy → Manage deployments → Edit → New version → Deploy.** The URL stays
the same.

## 3. reCAPTCHA

1. At https://www.google.com/recaptcha/admin, create a **reCAPTCHA v3** site with the site's domain(s) and
   `localhost`.
2. Put the **site key** in `.env.local` (below) and the **secret key** in the script (step 1), then redeploy the
   script.

## 4. Configure the site

In `.env.local` (copied from `.env.local.example`):

```bash
NEXT_PUBLIC_CONTACT_FORM_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key
NEXT_PUBLIC_GOOGLE_MEAS_ID=G-XXXXXXX     # optional: Google Analytics
```

Restart the dev server after changing `.env.local`. On the host, set the same variables in its environment settings.

## Sheet structure (tab: Contacts v2)

| Column | Header | Notes |
|---|---|---|
| A | Timestamp | Asia/Manila |
| B | Request type | `partner` or `call` (the homepage form sends `call`) |
| C | Name | |
| D | Email | |
| E | Company | |
| F | Role | Optional |
| G | Phone | Optional, PH format allowed |
| H | Message | Optional. Homepage rows start with `[I'm a: …]` |
| I | Site type | `partner` only: Hotel or resort, Warehouse, Plant, Training centre, Other |
| J | Sites | `partner` only: number of sites |
| K | Region | `partner` only: NCR, CALABARZON, Central Luzon, Visayas, Mindanao, Outside PH |
| L | Has CCTV | `partner` only: Yes, No, Not sure |
| M | Partner type | `partner` only: Robotics or AI team, Hotel or hospitality operator, Warehouse or logistics operator, Training centre or agency, Other |
| N | Page | The page the form was sent from |

## Applications (tab: Applicants)

The `/operators` form sends `request_type: "apply"`. The script checks it with its own rules (roles, name, email,
mobile, city, the English sample and consent are required) and appends it to the **Applicants** tab, which it creates
with its header row on the first application. Contact requests are not affected.

Settings at the top of the script:

```javascript
const APPLICANT_SHEET_NAME = 'Applicants';
const APPLICANT_SPREADSHEET_ID = '';         // blank = a tab in this spreadsheet
const APPLICANT_EMAIL = '';                  // blank = CONTACT_EMAIL
const ENABLE_APPLICANT_NOTIFICATIONS = true;
const ENABLE_APPLICANT_AUTO_REPLY = false;   // thanks email to the applicant; off at launch
```

**Who can see applications.** Google Sheets shares a whole spreadsheet, not a tab: anyone who can open the
spreadsheet can read **Applicants**. Applications should be visible only to the Founder and the Operations Lead. If
anyone else can open the contacts spreadsheet, create a separate spreadsheet, share it with those two only, share it
with the account the script runs as, and put its ID (the long part of its URL) in `APPLICANT_SPREADSHEET_ID`. Delete
rejected applicants' rows within 6 months, as the form and `/privacy` promise.

| Column | Header | Notes |
|---|---|---|
| A | Timestamp | Asia/Manila |
| B | Roles | One or more, comma-separated: Proving Ground and Operations Lead, Demonstrator, Student, Remote robot operator (later) |
| C–F | Name, Email, Mobile, City | Required |
| G | Current job | Optional |
| H | Background | Comma-separated ticks |
| I | Remote experience | Optional, 2–3 sentences |
| J | English sample | Required, 4–6 sentences; score it by hand (0–3) |
| K | Internet | Provider and speed, optional |
| L | Internet backup | Yes / No |
| M | Shifts | Day PH (Asia-Pacific hours) / Night PH (US hours) / Weekends |
| N | Languages | Japanese / Korean / Mandarin / None of these |
| O | Self-learning OK | Yes / No |
| P | NBI clearance | Yes / No |
| Q | Heard from | Free text |
| R | Referred by | Free text |
| S | Source | The page's `?src=` value (e.g. `axession.ai/operators?src=fb-bpo`), kept for the visit |
| T | Consent | `Yes` (required) |
| U | Page | `/operators` |
| V | Status | Blank; for the hiring team |
| W | Notes | Blank; for the hiring team |

Text that starts with `=`, `+`, `-` or `@` (such as a `+63` mobile number) is stored with a leading apostrophe, so
Sheets keeps it as text instead of reading it as a formula. The same applies to contact requests.

There's no automatic scoring yet. If you want it, add a formula column to the right of **Notes**, so the script's
columns stay as they are.

## Email notifications

Each submission emails `CONTACT_EMAIL` with the subject "Partner request: <company>" or "Call request: <company>", a
table of the filled-in fields and a one-click reply link. Set `ENABLE_CONTACT_NOTIFICATIONS = false` to turn them off.
Apps Script's daily email quota applies.

Each application emails `APPLICANT_EMAIL` (or `CONTACT_EMAIL`) with the subject "Application: <name> (<roles>)",
every answer, and the English sample and remote experience as their own paragraphs. With
`ENABLE_APPLICANT_AUTO_REPLY = true`, the applicant also gets a plain thanks email that says we review weekly and
will contact them about the next step. A personal Gmail account can send about 100 emails a day from Apps Script; check volume before
switching it on.

## Test it

1. Run the site locally (`npx next dev -p 3001`) and send the homepage form.
2. Open `/partners`, try both options; `partner` shows its extra fields.
3. Each send shows the "Thanks…" message, adds a row to **Contacts v2** and sends an email.
4. Open `/operators?src=test`, apply with at least one role ticked: a row lands on **Applicants** with Source `test`,
   and an email arrives. Contacts v2 gets no row.
5. With `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` unset, the form shows a readable error rather than failing silently.

## Troubleshooting

- **Success message, but no row:** the form posts with `mode: "no-cors"`, so the browser can't see script errors,
  and runs by anonymous visitors often show "Completed" in **Executions** with no log lines. Open the **Form errors**
  tab (created on the first rejection; `ERROR_SHEET_NAME`): each row gives the reason. `invalid-input-secret` means
  the secret key in the script is wrong; `browser-error` or a hostname problem means the site's domain (or
  `localhost`) isn't listed on the reCAPTCHA site; `score too low` means reCAPTCHA scored the visit below
  `RECAPTCHA_SCORE_THRESHOLD`. If no Form errors tab appears either, check that the URL in `.env.local` is this
  script's deployment, and that you're looking at the spreadsheet the script is attached to.
- **"Script requires authorisation":** run any function once in the Apps Script editor and accept the permissions.
- **reCAPTCHA failures:** the site key and secret key must come from the same reCAPTCHA site, and the domain must be
  listed there.

## Legacy scripts

`google-apps-script/contact-form.gs` and `alpha-partner-form.gs` belong to earlier versions of the site and aren't
used by any page. Delete them once no deployment depends on them.

## Data privacy

Submissions live in the sheet owner's Google account and are handled under the Philippine Data Privacy Act, as stated
on `/privacy`. Share the sheet only with people who need it. Applications carry more personal data than contact
requests; see "Who can see applications" above.
