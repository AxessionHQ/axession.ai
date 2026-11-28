# Google Sheets Integration Setup Guide

This guide will help you set up both the Alpha Partner application form and the Contact Form (Talk to Us) to save data directly to Google Sheets using Google Apps Script.

## Overview

You'll be setting up two forms:
1. **Alpha Partner Application Form** (`/alpha-partners/apply`) - Full application with 9 fields
2. **Contact Form** (Talk to Us section on homepage) - Simple contact form with 3 fields

You can use the **same Google Sheet** with different tabs, or create separate sheets. This guide covers both options.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it "Rancada Alpha Partner Applications" (or any name you prefer)
4. Keep this tab open - you'll need it in the next steps

## Step 2: Set Up Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. You'll see a default `Code.gs` file with some code
3. **Delete all the existing code**
4. Copy the entire code from `google-apps-script/alpha-partner-form.gs` in this project
5. Paste it into the Apps Script editor
6. **Update the configuration variables** at the top of the script:
   ```javascript
   const SHEET_NAME = 'Alpha Partners'; // Change this if needed
   const NOTIFICATION_EMAIL = 'your-email@gmail.com'; // Change to YOUR Gmail address
   const ENABLE_EMAIL_NOTIFICATIONS = true; // Set to false to disable emails
   ```
7. Click the **Save** icon (💾) or press `Cmd+S` / `Ctrl+S`
8. Give your project a name (e.g., "Alpha Partner Form Handler")

## Step 3: Deploy the Script as a Web App

1. In the Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Configure the deployment:
   - **Description**: "Alpha Partner Form API" (or any description)
   - **Execute as**: Select **"Me" (your email)**
   - **Who has access**: Select **"Anyone"**
5. Click **Deploy**
6. You may be asked to authorize the script:
   - Click **Review permissions**
   - Choose your Google account
   - Click **Advanced** → **Go to [Your Project Name] (unsafe)**
   - Click **Allow**
7. **Copy the Web App URL** - it should look like:
   ```
   https://script.google.com/macros/s/AKfycbz.../exec
   ```
8. **Important**: Keep this URL safe and private!

## Step 4: Configure Your Website

1. In your project root directory, create a `.env.local` file (if it doesn't exist)
2. Add the Google Apps Script URL:
   ```bash
   NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
   Replace `YOUR_SCRIPT_ID` with the URL you copied in Step 3

3. Save the file
4. Restart your development server:
   ```bash
   npm run dev
   ```

## Step 5: Configure reCAPTCHA (Required)

Both forms now include Google reCAPTCHA v3 protection to prevent spam and bot submissions. You must configure reCAPTCHA for the forms to work.

### Get reCAPTCHA Keys

1. Visit [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin)
2. Click the **+** button to register a new site
3. Fill in the registration form:
   - **Label**: "Rancada Forms" (or any name)
   - **reCAPTCHA type**: Select **reCAPTCHA v3**
   - **Domains**: 
     - Add `localhost` (for development)
     - Add your production domain (e.g., `rancada.com`)
   - Check **"Accept the reCAPTCHA Terms of Service"**
4. Click **Submit**

You'll receive two keys:
- **Site Key** (public) - Used in your frontend
- **Secret Key** (private) - Used in Google Apps Script

### Configure Frontend

Add the site key to your `.env.local` file:

```bash
# Google Apps Script URLs
NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
NEXT_PUBLIC_CONTACT_FORM_URL=https://script.google.com/macros/s/YOUR_CONTACT_SCRIPT_ID/exec

# Google reCAPTCHA v3
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
```

### Configure Backend (Google Apps Script)

#### For Alpha Partner Form:

In `google-apps-script/alpha-partner-form.gs`, update the reCAPTCHA configuration:

```javascript
// reCAPTCHA Configuration
const RECAPTCHA_SECRET_KEY = 'your_recaptcha_secret_key_here'; // Paste your SECRET key
const RECAPTCHA_SCORE_THRESHOLD = 0.5; // Adjust if needed (0.0 to 1.0)
```

#### For Contact Form:

In `google-apps-script/contact-form.gs`, update the same configuration:

```javascript
// reCAPTCHA Configuration
const RECAPTCHA_SECRET_KEY = 'your_recaptcha_secret_key_here'; // Use the SAME secret key
const RECAPTCHA_SCORE_THRESHOLD = 0.5;
```

**Important**: Use the **same secret key** for both scripts.

### Redeploy Scripts

After updating the reCAPTCHA keys:

1. In Apps Script editor, click **Deploy** → **Manage deployments**
2. Click the **pencil icon** (✏️) next to your deployment
3. Change **Version** to **"New version"**
4. Click **Deploy**
5. Repeat for the contact form script if using separate files

### Understanding reCAPTCHA Score Threshold

- **0.5** (default): Moderate security - good balance
- **0.7**: Higher security - may reject some legitimate users
- **0.3**: Lower security - more lenient, fewer false positives

Monitor your [reCAPTCHA Dashboard](https://www.google.com/recaptcha/admin) to see submission scores and adjust the threshold as needed.

## Step 6: Test the Form

1. **Restart your development server**:
   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:3000/alpha-partners/apply`
3. Fill out the form with test data
4. Click "Submit Application"
5. You should see "Submitting..." while the form processes
6. Check your Google Sheet - you should see the data appear in a new row!
7. Check your email for the notification (if enabled)

## Sheet Structure

The script will automatically create a sheet with the following columns:

| Timestamp | Full Name | Email | Phone | Role | Company Name | Country | Industry | Fleet Size | Message |
|-----------|-----------|-------|-------|------|--------------|---------|----------|------------|---------|

- The header row will be **bold** with a **black background** and **white text**
- The header row will be **frozen** so it stays visible when scrolling
- Columns will **auto-resize** for better readability
- Timestamps will be in **Asia/Manila timezone** (configurable in the script)

## Email Notifications

Email notifications are **enabled by default**! Every time someone submits the Alpha Partner application form, you'll receive a beautifully formatted email with:

### Email Features:
- 🎨 **Professional HTML design** with Rancada branding
- 📋 **Complete applicant information** organized in sections
- 📧 **Clickable email links** to respond directly
- 📊 **Direct link to Google Sheet** to view all applications
- ⏰ **Timestamp** of submission
- 📱 **Mobile-friendly** layout

### Email Preview:
The email includes:
- **Personal Information**: Name, Email, Phone, Role
- **Company Information**: Company Name, Country, Industry, Fleet Size
- **Additional Information**: Custom message (if provided)
- **Metadata**: Submission timestamp and link to spreadsheet

### Customize Email Settings:

To change the notification email or disable notifications:

1. Open your Apps Script editor
2. Find the configuration section at the top:
   ```javascript
   const NOTIFICATION_EMAIL = 'your-email@gmail.com'; // Change this
   const ENABLE_EMAIL_NOTIFICATIONS = true; // Set to false to disable
   ```
3. Update the values as needed
4. Save and redeploy the script (Deploy → Manage deployments → Edit → New version)

### Troubleshooting Email Issues:

**Not receiving emails?**
1. Check your spam/junk folder
2. Verify the `NOTIFICATION_EMAIL` is set correctly in the script
3. Make sure `ENABLE_EMAIL_NOTIFICATIONS` is set to `true`
4. Check Apps Script execution logs for errors

**Email appears as plain text?**
- Most email clients will display the HTML version automatically
- Gmail, Outlook, and other modern clients support HTML emails
- The script includes both HTML and plain-text versions for compatibility

## Troubleshooting

### Issue: "Google Apps Script URL not configured" error

**Solution**: Make sure you've added `NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL` to your `.env.local` file and restarted your dev server.

### Issue: Form submits but no data appears in Google Sheet

**Solution**: 
1. Check the Apps Script execution logs:
   - Go to Apps Script editor
   - Click **Executions** (⏱️ icon on the left)
   - Look for errors
2. Make sure the script is deployed as a **Web app** with **"Anyone"** access
3. Verify the `SHEET_NAME` variable matches your sheet name

### Issue: "Script requires authorization" error

**Solution**: 
1. In Apps Script, click **Run** → **doPost**
2. Complete the authorization process
3. Then redeploy the script

### Issue: CORS errors in browser console

**Solution**: This is normal! The form uses `mode: 'no-cors'` which is required for Google Apps Script. The form will still work correctly.

## Security Notes

- The Web App URL should be kept private (don't commit it to public repositories)
- Only deploy with **"Execute as: Me"** to use your permissions
- The script only accepts POST requests with form data
- Consider adding additional validation in the Apps Script if needed

## Updating the Script

If you need to make changes to the script:

1. Edit the code in the Apps Script editor
2. Click **Save**
3. Click **Deploy** → **Manage deployments**
4. Click the **pencil icon** (✏️) next to your deployment
5. Change "Version" to **"New version"**
6. Click **Deploy**
7. The URL will stay the same, so you don't need to update your `.env.local`

---

## Setting Up the Contact Form (Talk to Us)

The contact section on the homepage (`#contact`) is the **free audit request**, and it also takes **20-minute call requests** (one form, a choice at the top). It asks for name, work email and company, and optionally role, shipments per month, TMS or ERP, preferred call times and what is costing the most. You can add it to the **same Google Sheet** as a separate tab, or use a different sheet.

### Option A: Same Sheet (Recommended)

1. In your existing Apps Script editor, click the **+** next to Files
2. Choose **Script** and name it `ContactForm`
3. Copy the code from `google-apps-script/contact-form.gs`
4. Paste it into the new file
5. **Update the configuration**:
   ```javascript
   const CONTACT_SHEET_NAME = 'Contact Form'; // Different tab name
   const CONTACT_EMAIL = 'your-email@gmail.com'; // Same or different email
   const ENABLE_CONTACT_NOTIFICATIONS = true;
   ```
6. Click **Deploy** → **Manage deployments**
7. Click **New deployment**
8. Add description: "Contact Form API"
9. Copy the new Web App URL
10. Add to your `.env.local`:
    ```bash
    NEXT_PUBLIC_CONTACT_FORM_URL=https://script.google.com/macros/s/YOUR_CONTACT_SCRIPT_ID/exec
    ```

### Option B: Separate Sheet

1. Create a new Google Sheet for Contact Form submissions
2. Go to Extensions → Apps Script
3. Follow the same steps as the Alpha Partner form setup
4. Use the `contact-form.gs` script instead

### Contact Form Sheet Structure

Columns A–D are the original layout, kept in place so older rows still line up. Columns E–O were added for the audit
request form.

| Column | Header | Notes |
|---|---|---|
| A | Timestamp | |
| B | Name | |
| C | Email | |
| D | Message | Answer to "What's costing you most right now?" |
| E | Request type | `shadow_desk` (the free 7-day trial, the default), `invoice_audit` or `call`. Rows from before the Shadow Desk may say `audit`, which means an invoice audit |
| F | Company | |
| G | Role | |
| H | Shipments per month | Band: Under 500 · 500–1,500 · 1,500–4,000 · 4,000+ |
| I | TMS or ERP | |
| J | Preferred times | Call requests only |
| K | Source | `homepage-audit` |
| L | Page | Page URL without the query string |
| M–O | UTM source, medium, campaign | From the URL the visitor arrived on |

When the script first runs against a sheet whose row 1 is the old four-column header, it rewrites row 1 with the
headers above and leaves the data rows alone. If you rename a header by hand, the script rewrites it again on the next
submission, so keep the names as they are.

### Contact Form Email Notifications

Each submission sends an HTML email. The subject is `Shadow Desk request: {company} ({shipments band})`, `Invoice audit request: …`, or
`Call request: …` for a call request. The email contains:
- 📋 **Request details**: the request type, name, email, company and any optional fields that were filled in (clickable email)
- 📝 **What's costing them most**, when it was answered
- 🔗 **Quick reply**: one click to reply
- 📊 **Link to the spreadsheet**

All submitted text is escaped before it goes into the email.

### Testing the Contact Form

1. Navigate to `http://localhost:3000/#contact`
2. Choose "Free 48-hour audit" or "20-minute call". For a call, a "Preferred times" field appears
3. Fill in Name, Work email and Company, then submit
4. The page shows "Thanks. We'll reply within one business day…"
5. Check your Google Sheet: the row appears in the Contact Form tab with the request type set
6. Check your email for the notification with the correct subject
7. Check that the script rejects bad input. Send a request with an invalid email (for example with `curl`, or by running
   `doPost` in the Apps Script editor). The browser's own email check stops invalid addresses before they reach the script

---

## Setting Up the v2 Contact Form (rancada.com/v2)

The v2 site (technical-specs/59-landing-page-v2) has its own contact section, with three request types: `floor_check`
(the free Floor Truth Check, the default), `partner` and `call`. It uses a **new script file and a new sheet tab**,
so v1's form, tab and deployment are untouched and keep working against `contact-form.gs`.

### Add the v2 script

1. In the same Apps Script project (or a new one), click the **+** next to Files
2. Choose **Script** and name it `ContactFormV2`
3. Copy the code from `google-apps-script/contact-form-v2.gs` and paste it in
4. Update the configuration at the top:
   ```javascript
   const CONTACT_SHEET_NAME = 'Contacts v2'; // A new tab; don't reuse v1's "Contact Form" tab
   const CONTACT_EMAIL = 'your-email@gmail.com';
   const ENABLE_CONTACT_NOTIFICATIONS = true;
   const RECAPTCHA_SECRET_KEY = 'your_recaptcha_secret_key_here'; // Same secret key as v1 is fine
   ```

### Deploy it as its own web app

1. **Deploy** → **New deployment** (a separate deployment from v1's, even in the same Apps Script project)
2. Type: **Web app** · **Execute as**: "Me" · **Who has access**: "Anyone"
3. Description: "Contact Form v2 API"
4. Click **Deploy**, then copy the new Web App URL
5. In `rancada.com/v2/.env.local`, set:
   ```bash
   NEXT_PUBLIC_CONTACT_FORM_URL=https://script.google.com/macros/s/YOUR_V2_SCRIPT_ID/exec
   ```
   This is a different URL from v1's `NEXT_PUBLIC_CONTACT_FORM_URL` — each site's `.env.local` points at its own
   deployment.

### v2 sheet structure (tab: Contacts v2)

| Column | Header | Notes |
|---|---|---|
| A | Timestamp | |
| B | Request type | `floor_check` (the default), `partner` or `call` |
| C | Name | |
| D | Email | |
| E | Company | |
| F | Role | Optional |
| G | Phone | Optional, PH format allowed |
| H | Message | Optional |
| I | Site type | `floor_check` only: Warehouse, Plant or Both |
| J | Sites | `floor_check` only: number of sites |
| K | Region | `floor_check` only: NCR, CALABARZON, Central Luzon, Visayas, Mindanao or Outside PH |
| L | Has CCTV | `floor_check` only: Yes, No or Not sure |
| M | Partner type | `partner` only: Robotics, AI or data, CCTV or integrator, Broker or forwarder, or Other |
| N | Page | The page path the form was submitted from |

A brand-new tab, so there's no older column layout to migrate — `ensureHeaders` just writes the header row once.

### Testing the v2 form

1. Run `rancada.com/v2` locally and go to `/#contact`
2. Try each request type; `floor_check` and `partner` each show their own extra fields
3. Submit with valid Name, Work email and Company — the page shows the type's own "Thanks…" message
4. Check the **Contacts v2** tab for the new row, and your email for the notification
5. Confirm reCAPTCHA failure is handled: with no `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` set, or the key removed, the form
   should show the readable error state, not a silent failure

---

## Data Privacy

- Data is stored in your personal Google Sheet
- Only you (the sheet owner) have access to the data
- Google Apps Script runs under your Google account permissions
- Consider Google's data retention and privacy policies

## Support

For issues specific to Google Apps Script, refer to:
- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Spreadsheet Service Reference](https://developers.google.com/apps-script/reference/spreadsheet)

For issues with the form or website, check the browser console for errors.
