/**
 * LEGACY, not used by the site (see contact-form-v2.gs). Contact form backend: Shadow Desk requests, invoice audit requests and call requests.
 *
 * Receives submissions from the homepage contact section (components/homepage/AuditRequestForm.tsx), checks the
 * reCAPTCHA token, appends a row to the sheet and emails a notification.
 *
 * COLUMN LAYOUT: columns A–D are the original Timestamp, Name, Email, Message, kept in their original positions so rows
 * written before this change still line up. Columns E onward were added for the audit request form. Message holds the
 * answer to "What's costing you most right now?".
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet for contact form submissions (or use the same sheet)
 * 2. In the Google Sheet, go to Extensions > Apps Script
 * 3. Create a new file or add this to your existing script
 * 4. Update the CONTACT_SHEET_NAME, CONTACT_EMAIL and RECAPTCHA_SECRET_KEY variables below
 * 5. Click "Deploy" > "New deployment" (or manage existing deployment)
 *    - Choose type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Copy the Web App URL and add it to your .env.local file as NEXT_PUBLIC_CONTACT_FORM_URL
 * 7. Click "Deploy"
 */

// Configuration
const CONTACT_SHEET_NAME = 'Contact Form'; // Change this to your sheet name
const TIMEZONE = 'Asia/Manila';
const CONTACT_EMAIL = 'your-email@gmail.com'; // Change this to your Gmail address
const ENABLE_CONTACT_NOTIFICATIONS = true; // Set to false to disable email notifications

// reCAPTCHA Configuration
const RECAPTCHA_SECRET_KEY = 'your_recaptcha_secret_key_here'; // Get this from Google reCAPTCHA admin console
const RECAPTCHA_SCORE_THRESHOLD = 0.5; // Minimum score to accept submission (0.0 to 1.0)

// Sheet columns, in order. Keep in step with the rowData built in doPost().
const CONTACT_HEADERS = [
  'Timestamp',
  'Name',
  'Email',
  'Message',
  'Request type',
  'Company',
  'Role',
  'Shipments per month',
  'TMS or ERP',
  'Preferred times',
  'Source',
  'Page',
  'UTM source',
  'UTM medium',
  'UTM campaign',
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
 * Make sure row 1 holds the expected headers. Writes them when the sheet is new, or when row 1 is the older
 * four-column header. Rows below are not touched.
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
    if (data.recaptchaToken) {
      verifyRecaptcha(data.recaptchaToken);
    } else {
      throw new Error('reCAPTCHA token is required');
    }

    validateSubmission(data);

    // Request type: anything other than 'call' is treated as an audit request
    // Request types: 'shadow_desk' (the free 7-day trial, the default), 'invoice_audit' and 'call'.
    // The older value 'audit' (before the Shadow Desk existed) is treated as an invoice audit.
    if (data.request_type === 'audit') data.request_type = 'invoice_audit';
    if (['shadow_desk', 'invoice_audit', 'call'].indexOf(data.request_type) === -1) data.request_type = 'shadow_desk';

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
      data.name || '',
      data.email || '',
      data.challenge || data.message || '',
      data.request_type,
      data.company || '',
      data.role || '',
      data.shipments_band || '',
      data.tms_erp || '',
      data.preferred_times || '',
      data.source || '',
      data.page_url || '',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || '',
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
      message: 'Contact Form API is running'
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
 * Send email notification for an audit or call request
 */
function sendContactNotification(data, timestamp) {
  const isCall = data.request_type === 'call';
  const KINDS = {
    shadow_desk: { subject: 'Shadow Desk request', label: '7-day Shadow Desk' },
    invoice_audit: { subject: 'Invoice audit request', label: 'Free 48-hour invoice audit' },
    call: { subject: 'Call request', label: '20-minute call' },
  };
  const kindInfo = KINDS[data.request_type] || KINDS.shadow_desk;
  const kind = kindInfo.subject;
  const band = data.shipments_band || 'volume not given';
  const subject = kind + ': ' + (data.company || data.name) + ' (' + band + ')';
  const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const message = data.challenge || data.message || '';

  // Rows shown in the email. Optional rows are left out when empty.
  const rows = [
    ['Request', kindInfo.label],
    ['Name', data.name],
    ['Email', data.email],
    ['Company', data.company],
    ['Role', data.role],
    ['Shipments per month', data.shipments_band],
    ['TMS or ERP', data.tms_erp],
    ['Preferred times', isCall ? data.preferred_times : ''],
    ['Source page', data.page_url],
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
        <h1 style="margin: 0; font-size: 24px; font-weight: 300;">Axession</h1>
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
          <h2 style="margin-top: 0; font-size: 18px; font-weight: 400; color: #000000;">What's costing them most</h2>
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
            <strong>Quick reply:</strong> <a href="mailto:${escapeHtml(data.email)}?subject=${encodeURIComponent('Re: Your Axession request')}" style="color: #000000;">Reply to ${escapeHtml(data.name)}</a>
          </p>
        </div>
      </div>

      <div style="background-color: #2b1804; color: #d9c7a6; padding: 20px; text-align: center; font-size: 12px;">
        <p style="margin: 0;">This is an automated notification from the Axession website.</p>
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
    message ? 'What\'s costing them most:\n' + message : '',
    '',
    'Submitted: ' + timestamp,
    'View in Google Sheets: ' + sheetUrl,
    'Reply to: ' + data.email,
    '',
    'This is an automated notification from the Axession website.',
  ].join('\n');

  MailApp.sendEmail({
    to: CONTACT_EMAIL,
    subject: subject,
    body: plainTextBody,
    htmlBody: htmlBody
  });
}
