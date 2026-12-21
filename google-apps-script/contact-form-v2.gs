/**
 * Contact form backend for the Axession site.
 *
 * Receives submissions from the site's two forms, checks the reCAPTCHA token, appends a row and emails a notification:
 * - the contact section (components/homepage/ContactForm.tsx) goes to the "Contacts v2" tab;
 * - the /operators application form (components/operators/ApplyForm.tsx), request type "apply", goes to the
 *   "Applicants" tab, in this spreadsheet unless APPLICANT_SPREADSHEET_ID names another one.
 *
 * Contact request types: partner and call (the homepage's short form sends call). floor_check is a retired type that
 * the script still accepts, and still uses as the fallback, so older deployments keep working.
 *
 * SETUP INSTRUCTIONS: see docs/GOOGLE_SHEETS_SETUP.md.
 * 1. In the same (or a new) Google Sheet, go to Extensions > Apps Script
 * 2. Add this file as a new script file
 * 3. Update CONTACT_SHEET_NAME, CONTACT_EMAIL, RECAPTCHA_SECRET_KEY and the applicant settings below
 * 4. Deploy as a new web app (Deploy > New deployment > Web app; Execute as "Me"; Who has access "Anyone")
 * 5. Copy the Web App URL into .env.local as NEXT_PUBLIC_CONTACT_FORM_URL
 */

// Configuration
const CONTACT_SHEET_NAME = 'Contacts v2'; // Created with its header row on the first submission
const TIMEZONE = 'Asia/Manila';
const CONTACT_EMAIL = 'your-email@gmail.com'; // Change this to your Gmail address
const ENABLE_CONTACT_NOTIFICATIONS = true; // Set to false to disable email notifications

// reCAPTCHA Configuration
const RECAPTCHA_SECRET_KEY = 'your_recaptcha_secret_key_here'; // Get this from Google reCAPTCHA admin console
const RECAPTCHA_SCORE_THRESHOLD = 0.5; // Minimum score to accept submission (0.0 to 1.0)

// Rejected submissions are recorded on this tab (time, request type, page, reason; no personal data). The form posts
// with no-cors and can't read the script's reply, and logs of anonymous web-app runs often don't show in Executions,
// so this tab is where to look when the form says "Thanks" but no row appears. Set to '' to turn it off.
const ERROR_SHEET_NAME = 'Form errors';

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

// Applications (/operators). Blank APPLICANT_SPREADSHEET_ID = the Applicants tab in this spreadsheet. Anyone who can
// open the spreadsheet can read every tab, so set an ID if applicants must be visible to fewer people than contacts.
const APPLICANT_SHEET_NAME = 'Applicants';
const APPLICANT_SPREADSHEET_ID = '';
const APPLICANT_EMAIL = ''; // Blank = CONTACT_EMAIL
const ENABLE_APPLICANT_NOTIFICATIONS = true;
const ENABLE_APPLICANT_AUTO_REPLY = false; // Thanks email to the applicant. Off at launch.

// Applicant columns: [header, payload key]. A null key is a column for the hiring team (left blank). Headers follow
// the candidate-pool tracker's columns where they overlap, so rows copy across.
const APPLICANT_FIELDS = [
  ['Timestamp', null],
  ['Roles', 'roles'],
  ['Name', 'name'],
  ['Email', 'email'],
  ['Mobile', 'mobile'],
  ['City', 'city'],
  ['Current job', 'current_job'],
  ['Background', 'background'],
  ['Remote experience', 'remote_experience'],
  ['English sample', 'english_sample'],
  ['Internet', 'internet'],
  ['Internet backup', 'internet_backup'],
  ['Shifts', 'shifts'],
  ['Languages', 'languages'],
  ['Self-learning OK', 'self_learning'],
  ['NBI clearance', 'nbi_clearance'],
  ['Heard from', 'heard_from'],
  ['Referred by', 'referred_by'],
  ['Source', 'source'],
  ['Consent', 'consent'],
  ['Page', 'page'],
  ['Status', null],
  ['Notes', null],
];
const APPLICANT_HEADERS = APPLICANT_FIELDS.map(function (field) { return field[0]; });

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

  let result;
  try {
    result = JSON.parse(UrlFetchApp.fetch(url, options).getContentText());
  } catch (error) {
    throw new Error('reCAPTCHA verification failed: could not reach Google (' + error + ')');
  }

  // Keep Google's reason (e.g. invalid-input-secret = wrong secret key; browser-error or a hostname problem = the
  // site's domain isn't listed on the reCAPTCHA site), so the Form errors tab says what to fix.
  if (!result.success) {
    throw new Error('reCAPTCHA verification failed: ' + (result['error-codes'] || []).join(', ') +
      (result.hostname ? ' (hostname ' + result.hostname + ')' : ''));
  }

  // Check score (reCAPTCHA v3 returns a score from 0.0 to 1.0)
  if (result.score < RECAPTCHA_SCORE_THRESHOLD) {
    throw new Error('reCAPTCHA score too low: ' + result.score + ' (threshold ' + RECAPTCHA_SCORE_THRESHOLD +
      ', hostname ' + result.hostname + ')');
  }

  return result;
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
 * Check an application. Name, email, mobile, city, the English sample and consent are required; the form checks
 * the same things first.
 */
function validateApplication(data) {
  const missing = ['roles', 'name', 'email', 'mobile', 'city', 'english_sample', 'consent'].filter(function (key) {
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
 * Text from the form is stored as text. Without this, a value starting with = + - or @ (a phone number like
 * "+63 917…", or a deliberate formula) would be read by Sheets as a formula.
 */
function asCell(value) {
  const text = String(value == null ? '' : value).slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

/**
 * Get a tab by name, creating it if needed, and make sure row 1 holds the expected headers. Fresh tabs, so there is
 * no older layout to migrate from.
 */
function getSheet(spreadsheet, name, headers) {
  const sheet = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
  ensureHeaders(sheet, headers);
  return sheet;
}

function ensureHeaders(sheet, headers) {
  const width = headers.length;
  const firstRow = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  const matches = headers.every(function (header, i) {
    return firstRow[i] === header;
  });
  if (matches) return;

  sheet.getRange(1, 1, 1, width)
    .setValues([headers])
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

    // Applications (/operators) have their own fields, tab and notification.
    if (data.request_type === 'apply') {
      handleApplication(data);
      return jsonResponse({ success: true, message: 'Application received' });
    }

    validateSubmission(data);

    // Request types: 'partner' and 'call' (plus the retired 'floor_check'). Anything else is treated as floor_check.
    if (['floor_check', 'partner', 'call'].indexOf(data.request_type) === -1) data.request_type = 'floor_check';

    const sheet = getSheet(SpreadsheetApp.getActiveSpreadsheet(), CONTACT_SHEET_NAME, CONTACT_HEADERS);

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

    // Append the data to the sheet (timestamp and request type are ours; the rest is stored as text)
    sheet.appendRow(rowData.map(function (value, i) { return i < 2 ? value : asCell(value); }));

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

    return jsonResponse({ success: true, message: 'Request received' });

  } catch (error) {
    console.error('Error:', error);
    recordError(error, e);
    return jsonResponse({ success: false, message: 'Failed to send request', error: error.toString() });
  }
}

/**
 * Write a rejected submission's reason to the Form errors tab. Only the request type and page are kept from the
 * submission, never names or answers. Never throws: a failure here must not hide the original error.
 */
function recordError(error, e) {
  if (!ERROR_SHEET_NAME) return;
  try {
    let requestType = '';
    let page = '';
    try {
      const data = JSON.parse(e.postData.contents);
      requestType = String(data.request_type || '');
      page = String(data.page || '');
    } catch (parseError) {
      requestType = '(unreadable request)';
    }
    const sheet = getSheet(SpreadsheetApp.getActiveSpreadsheet(), ERROR_SHEET_NAME, ['Timestamp', 'Request type', 'Page', 'Error']);
    sheet.appendRow([
      Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss'),
      asCell(requestType),
      asCell(page),
      asCell(String(error)),
    ]);
  } catch (logError) {
    console.error('Could not record the error:', logError);
  }
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Store an application on the Applicants tab, then notify the hiring team (and, if switched on, thank the applicant).
 * Email failures are logged and never lose the row.
 */
function handleApplication(data) {
  validateApplication(data);

  const spreadsheet = APPLICANT_SPREADSHEET_ID
    ? SpreadsheetApp.openById(APPLICANT_SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getSheet(spreadsheet, APPLICANT_SHEET_NAME, APPLICANT_HEADERS);
  const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');

  const row = APPLICANT_FIELDS.map(function (field) {
    if (field[0] === 'Timestamp') return timestamp;
    return field[1] ? asCell(data[field[1]]) : '';
  });
  sheet.appendRow(row);

  const notifyTo = APPLICANT_EMAIL || CONTACT_EMAIL;
  if (ENABLE_APPLICANT_NOTIFICATIONS && notifyTo) {
    try {
      sendApplicantNotification(data, timestamp, notifyTo, spreadsheet.getUrl());
    } catch (emailError) {
      console.error('Applicant notification error:', emailError);
    }
  }
  if (ENABLE_APPLICANT_AUTO_REPLY) {
    try {
      sendApplicantAutoReply(data);
    } catch (emailError) {
      console.error('Applicant auto-reply error:', emailError);
    }
  }
}

/**
 * Handle GET requests (optional - for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      message: 'Contact Form v2 API is running (contact and apply)'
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
 * Send email notification for a partner or call request (or the retired floor_check)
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

  const email = renderNotification({
    subject: subject,
    detailsHeading: 'Request details',
    rows: rows,
    blocks: message ? [['Message', message]] : [],
    timestamp: timestamp,
    sheetUrl: sheetUrl,
    replyTo: data.email,
    replyName: data.name,
    replySubject: 'Re: Your Axession request',
  });

  MailApp.sendEmail({
    to: CONTACT_EMAIL,
    subject: subject,
    body: email.text,
    htmlBody: email.html
  });
}

/**
 * Email the hiring team about a new application. All answers are included; long answers get their own block.
 */
function sendApplicantNotification(data, timestamp, to, sheetUrl) {
  const subject = 'Application: ' + data.name + ' (' + data.roles + ')';
  const rows = [
    ['Roles', data.roles],
    ['Name', data.name],
    ['Email', data.email],
    ['Mobile', data.mobile],
    ['City', data.city],
    ['Current job', data.current_job],
    ['Background', data.background],
    ['Internet', data.internet],
    ['Internet backup', data.internet_backup],
    ['Shifts', data.shifts],
    ['Languages', data.languages],
    ['Self-learning OK', data.self_learning],
    ['NBI clearance', data.nbi_clearance],
    ['Heard from', data.heard_from],
    ['Referred by', data.referred_by],
    ['Source', data.source],
  ].filter(function (row) {
    return String(row[1] || '').trim() !== '';
  });
  const blocks = [
    ['English sample', data.english_sample],
    ['Remote experience', data.remote_experience],
  ].filter(function (block) {
    return String(block[1] || '').trim() !== '';
  });

  const email = renderNotification({
    subject: subject,
    detailsHeading: 'Application',
    rows: rows,
    blocks: blocks,
    timestamp: timestamp,
    sheetUrl: sheetUrl,
    replyTo: data.email,
    replyName: data.name,
    replySubject: 'Re: Your application to Axession',
  });

  MailApp.sendEmail({ to: to, subject: subject, body: email.text, htmlBody: email.html });
}

/**
 * Thanks email to the applicant (ENABLE_APPLICANT_AUTO_REPLY). Plain text. Personal Gmail accounts can send about
 * 100 emails a day from Apps Script, so watch volume before switching this on.
 */
function sendApplicantAutoReply(data) {
  MailApp.sendEmail({
    to: String(data.email).trim(),
    replyTo: APPLICANT_EMAIL || CONTACT_EMAIL,
    subject: 'Thanks for applying to Axession',
    body: [
      'Hi ' + data.name + ',',
      '',
      'Thanks for applying to join the Axession team. We review applications weekly and will contact you about the next step.',
      '',
      'To be clear: this is a candidate pool, not a job offer today.',
      '',
      'Axession',
    ].join('\n'),
  });
}

/**
 * The notification email layout shared by contact requests and applications. All submitted text is escaped.
 * rows: [label, value] pairs for the details table. blocks: [heading, text] pairs shown as their own paragraphs.
 */
function renderNotification(opts) {
  const tableRows = opts.rows.map(function (row) {
    return '<tr>' +
      '<td style="padding: 8px 0; color: #666666; width: 160px; vertical-align: top;">' + escapeHtml(row[0]) + ':</td>' +
      '<td style="padding: 8px 0; color: #000000; font-weight: 500;">' + escapeHtml(row[1]) + '</td>' +
      '</tr>';
  }).join('');

  const blockHtml = opts.blocks.map(function (block) {
    return `
        <div style="background-color: #ffffff; padding: 20px; margin: 20px 0; border-left: 4px solid #b45309;">
          <h2 style="margin-top: 0; font-size: 18px; font-weight: 400; color: #000000;">${escapeHtml(block[0])}</h2>
          <p style="margin: 0; color: #333333; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(block[1])}</p>
        </div>`;
  }).join('');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #2b1804; color: #fbfaf5; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 300;">Axession</h1>
        <p style="margin: 10px 0 0 0; font-size: 14px; color: #f0b46a;">${escapeHtml(opts.subject)}</p>
      </div>

      <div style="padding: 30px; background-color: #f9f9f9;">
        <div style="background-color: #ffffff; padding: 20px; margin: 0 0 20px 0; border-left: 4px solid #b45309;">
          <h2 style="margin-top: 0; font-size: 18px; font-weight: 400; color: #000000;">${escapeHtml(opts.detailsHeading)}</h2>
          <table style="width: 100%; border-collapse: collapse;">
            ${tableRows}
          </table>
        </div>
        ${blockHtml}

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dddddd;">
          <p style="font-size: 12px; color: #999999; margin: 0;">
            <strong>Submitted:</strong> ${escapeHtml(opts.timestamp)}<br>
            <strong>View in Google Sheets:</strong> <a href="${escapeHtml(opts.sheetUrl)}" style="color: #000000;">Open Spreadsheet</a>
          </p>
        </div>

        <div style="margin-top: 20px; padding: 15px; background-color: #f0f0f0; border-radius: 4px;">
          <p style="margin: 0; font-size: 14px; color: #666666;">
            <strong>Quick reply:</strong> <a href="mailto:${escapeHtml(opts.replyTo)}?subject=${encodeURIComponent(opts.replySubject)}" style="color: #000000;">Reply to ${escapeHtml(opts.replyName)}</a>
          </p>
        </div>
      </div>

      <div style="background-color: #2b1804; color: #d9c7a6; padding: 20px; text-align: center; font-size: 12px;">
        <p style="margin: 0;">This is an automated notification from the Axession website (v2).</p>
      </div>
    </div>
  `;

  const text = [
    opts.subject,
    '',
    opts.rows.map(function (row) { return row[0] + ': ' + row[1]; }).join('\n'),
    '',
    opts.blocks.map(function (block) { return block[0] + ':\n' + block[1]; }).join('\n\n'),
    '',
    'Submitted: ' + opts.timestamp,
    'View in Google Sheets: ' + opts.sheetUrl,
    'Reply to: ' + opts.replyTo,
    '',
    'This is an automated notification from the Axession website (v2).',
  ].join('\n');

  return { html: html, text: text };
}
