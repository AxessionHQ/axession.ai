/**
 * Contact form backend for rancada.com/v2 (technical-specs/59-landing-page-v2 task 06). A new file: v1's
 * contact-form.gs and its "Contact Form" tab are untouched, so v1 keeps working against its own script.
 *
 * Receives submissions from the homepage contact section (components/homepage/ContactForm.tsx), checks the
 * reCAPTCHA token, appends a row to the "Contacts v2" tab and emails a notification.
 *
 * Request types: floor_check (the free Floor Truth Check, the default), partner and call.
 *
 * SETUP INSTRUCTIONS: see docs/GOOGLE_SHEETS_SETUP.md, "v2 script" section.
 * 1. In the same (or a new) Google Sheet, go to Extensions > Apps Script
 * 2. Add this file as a new script file
 * 3. Update CONTACT_SHEET_NAME, CONTACT_EMAIL and RECAPTCHA_SECRET_KEY below
 * 4. Deploy as a new web app (Deploy > New deployment > Web app; Execute as "Me"; Who has access "Anyone")
 * 5. Copy the Web App URL into v2's .env.local as NEXT_PUBLIC_CONTACT_FORM_URL
 */

// Configuration
const CONTACT_SHEET_NAME = 'Contacts v2'; // A new tab; does not touch v1's "Contact Form" tab
const TIMEZONE = 'Asia/Manila';
const CONTACT_EMAIL = 'your-email@gmail.com'; // Change this to your Gmail address
const ENABLE_CONTACT_NOTIFICATIONS = true; // Set to false to disable email notifications

// reCAPTCHA Configuration
const RECAPTCHA_SECRET_KEY = 'your_recaptcha_secret_key_here'; // Get this from Google reCAPTCHA admin console
const RECAPTCHA_SCORE_THRESHOLD = 0.5; // Minimum score to accept submission (0.0 to 1.0)

// Sheet columns, in order: timestamp, then the form's payload keys (components/homepage/ContactForm.tsx).
const CONTACT_HEADERS = [
  'Timestamp',
  'Request type',
  'Name',
  'Email',
  'Company',
  'Role',
  'Phone',
  'Message',
  'Site type',
  'Sites',
  'Region',
  'Has CCTV',
  'Partner type',
  'Page',
];

/**
 * Verify reCAPTCHA token
 */
function verifyRecaptcha(token) {
  if (!token) {
    throw new Error('reCAPTCHA token is missing');
  }

  const url = 'https://www.google.com/recaptcha/api/siteverify';
  const payload = {
    secret: RECAPTCHA_SECRET_KEY,
    response: token
  };

  const options = {
    method: 'post',
    payload: payload,
    muteHttpExceptions: true
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const result = JSON.parse(response.getContentText());

    if (!result.success) {
      console.error('reCAPTCHA verification failed:', result);
      throw new Error('reCAPTCHA verification failed');
    }

    // Check score (reCAPTCHA v3 returns a score from 0.0 to 1.0)
    if (result.score < RECAPTCHA_SCORE_THRESHOLD) {
      console.error('reCAPTCHA score too low:', result.score);
      throw new Error('reCAPTCHA verification failed: score too low');
    }

    return result;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    throw new Error('reCAPTCHA verification failed');
  }
}

/**
 * Check the fields the sheet and the notification depend on. The browser checks the same things first; this is the
 * server-side guard.
 */
function validateSubmission(data) {
  const missing = ['name', 'email', 'company'].filter(function (key) {
    return !String(data[key] || '').trim();
  });
  if (missing.length) {
    throw new Error('Missing required fields: ' + missing.join(', '));
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email).trim())) {
    throw new Error('Email address is not valid');
  }
}

/**
 * Make sure row 1 holds the expected headers. A fresh tab, so there is no older layout to migrate from.
 */
function ensureHeaders(sheet) {
  const width = CONTACT_HEADERS.length;
  const firstRow = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  const matches = CONTACT_HEADERS.every(function (header, i) {
    return firstRow[i] === header;
  });
  if (matches) return;

  sheet.getRange(1, 1, 1, width)
    .setValues([CONTACT_HEADERS])
    .setFontWeight('bold')
    .setBackground('#000000')
    .setFontColor('#FFFFFF');
  sheet.setFrozenRows(1);
}

/**
 * Handle POST requests from the contact form
 */
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);

    // Verify reCAPTCHA token
    if (data.recaptcha_token) {
      verifyRecaptcha(data.recaptcha_token);
    } else {
      throw new Error('reCAPTCHA token is required');
    }

    validateSubmission(data);

    // Request types: 'floor_check' (the default), 'partner' and 'call'. Anything else is treated as floor_check.
    if (['floor_check', 'partner', 'call'].indexOf(data.request_type) === -1) data.request_type = 'floor_check';

    // Get the active spreadsheet and sheet
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(CONTACT_SHEET_NAME);

    // Create the sheet if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(CONTACT_SHEET_NAME);
    }
    ensureHeaders(sheet);

    // Prepare the row data
    const timestamp = new Date();
    const formattedTimestamp = Utilities.formatDate(timestamp, TIMEZONE, 'yyyy-MM-dd HH:mm:ss');

    const rowData = [
      formattedTimestamp,
      data.request_type,
      data.name || '',
      data.email || '',
      data.company || '',
      data.role || '',
      data.phone || '',
      data.message || '',
      data.site_type || '',
      data.sites || '',
      data.region || '',
      data.has_cctv || '',
      data.partner_type || '',
      data.page || '',
    ];

    // Append the data to the sheet
    sheet.appendRow(rowData);

    // Auto-resize columns for better readability
    sheet.autoResizeColumns(1, rowData.length);

    // Send email notification if enabled
    if (ENABLE_CONTACT_NOTIFICATIONS && CONTACT_EMAIL) {
      try {
        sendContactNotification(data, formattedTimestamp);
      } catch (emailError) {
        console.error('Email notification error:', emailError);
        // Continue execution even if email fails
      }
    }

    // Send success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Request received'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Log error
    console.error('Error:', error);

    // Send error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Failed to send request',
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (optional - for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      message: 'Contact Form v2 API is running'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Escape text before it goes into the HTML email. Submitted text is never trusted as markup.
 */
function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Send email notification for a floor_check, partner or call request
 */
function sendContactNotification(data, timestamp) {
  const KINDS = {
    floor_check: { subject: 'Floor Truth Check request', label: 'Free Floor Truth Check' },
    partner: { subject: 'Partner request', label: 'Partner enquiry' },
    call: { subject: 'Call request', label: '20-minute call' },
  };
  const kindInfo = KINDS[data.request_type] || KINDS.floor_check;
  const subject = kindInfo.subject + ': ' + (data.company || data.name);
  const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const message = data.message || '';

  // Rows shown in the email. Optional rows are left out when empty.
  const rows = [
    ['Request', kindInfo.label],
    ['Name', data.name],
    ['Email', data.email],
    ['Company', data.company],
    ['Role', data.role],
    ['Phone', data.phone],
    ['Site type', data.site_type],
    ['Number of sites', data.sites],
    ['Region', data.region],
    ['CCTV at the dock', data.has_cctv],
    ['Partner type', data.partner_type],
    ['Page', data.page],
  ].filter(function (row) {
    return String(row[1] || '').trim() !== '';
  });

  const tableRows = rows.map(function (row) {
    return '<tr>' +
      '<td style="padding: 8px 0; color: #666666; width: 160px; vertical-align: top;">' + escapeHtml(row[0]) + ':</td>' +
      '<td style="padding: 8px 0; color: #000000; font-weight: 500;">' + escapeHtml(row[1]) + '</td>' +
      '</tr>';
  }).join('');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #2b1804; color: #fbfaf5; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 300;">Rancada</h1>
        <p style="margin: 10px 0 0 0; font-size: 14px; color: #f0b46a;">${escapeHtml(subject)}</p>
      </div>

      <div style="padding: 30px; background-color: #f9f9f9;">
        <div style="background-color: #ffffff; padding: 20px; margin: 0 0 20px 0; border-left: 4px solid #b45309;">
          <h2 style="margin-top: 0; font-size: 18px; font-weight: 400; color: #000000;">Request details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            ${tableRows}
          </table>
        </div>

        ${message ? `
        <div style="background-color: #ffffff; padding: 20px; margin: 20px 0; border-left: 4px solid #b45309;">
          <h2 style="margin-top: 0; font-size: 18px; font-weight: 400; color: #000000;">Message</h2>
          <p style="margin: 0; color: #333333; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>` : ''}

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dddddd;">
          <p style="font-size: 12px; color: #999999; margin: 0;">
            <strong>Submitted:</strong> ${escapeHtml(timestamp)}<br>
            <strong>View in Google Sheets:</strong> <a href="${escapeHtml(sheetUrl)}" style="color: #000000;">Open Spreadsheet</a>
          </p>
        </div>

        <div style="margin-top: 20px; padding: 15px; background-color: #f0f0f0; border-radius: 4px;">
          <p style="margin: 0; font-size: 14px; color: #666666;">
            <strong>Quick reply:</strong> <a href="mailto:${escapeHtml(data.email)}?subject=${encodeURIComponent('Re: Your Rancada request')}" style="color: #000000;">Reply to ${escapeHtml(data.name)}</a>
          </p>
        </div>
      </div>

      <div style="background-color: #2b1804; color: #d9c7a6; padding: 20px; text-align: center; font-size: 12px;">
        <p style="margin: 0;">This is an automated notification from the Rancada website (v2).</p>
      </div>
    </div>
  `;

  const textRows = rows.map(function (row) {
    return row[0] + ': ' + row[1];
  }).join('\n');

  const plainTextBody = [
    subject,
    '',
    textRows,
    '',
    message ? 'Message:\n' + message : '',
    '',
    'Submitted: ' + timestamp,
    'View in Google Sheets: ' + sheetUrl,
    'Reply to: ' + data.email,
    '',
    'This is an automated notification from the Rancada website (v2).',
  ].join('\n');

  MailApp.sendEmail({
    to: CONTACT_EMAIL,
    subject: subject,
    body: plainTextBody,
    htmlBody: htmlBody
  });
}
