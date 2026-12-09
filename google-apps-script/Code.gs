/**
 * Jenix Heights — website enquiry receiver.
 *
 * Saves each enquiry from the website as a row in this Google Sheet and
 * emails the sales team. Optionally sends the visitor a thank-you email.
 *
 * Setup: see google-apps-script/README.md in the website repository.
 */

const CONFIG = {
  /** Sheet tab that receives the enquiries (created automatically). */
  SHEET_NAME: 'Enquiries',

  /** Who gets the new-enquiry email. Separate several addresses with commas. */
  NOTIFY_EMAILS: 'sales@example.com',

  /** Send a short thank-you email to visitors who give an email address. */
  SEND_AUTO_REPLY: true,

  PROJECT_NAME: 'Jenix Heights',
  PHONE_DISPLAY: '+91 99871 77955 / +91 77386 65389',
  TIME_ZONE: 'Asia/Kolkata',
};

/** Columns in the sheet, in order. `key` is the field sent by the website. */
const COLUMNS = [
  { key: 'submittedAt', title: 'Received (IST)' },
  { key: 'name', title: 'Name' },
  { key: 'phone', title: 'Mobile' },
  { key: 'email', title: 'Email' },
  { key: 'configuration', title: 'Interested in' },
  { key: 'intent', title: 'Request' },
  { key: 'context', title: 'Unit / details' },
  { key: 'message', title: 'Message' },
  { key: 'source', title: 'Form' },
  { key: 'utm_source', title: 'UTM source' },
  { key: 'utm_medium', title: 'UTM medium' },
  { key: 'utm_campaign', title: 'UTM campaign' },
  { key: 'utm_term', title: 'UTM term' },
  { key: 'utm_content', title: 'UTM content' },
  { key: 'gclid', title: 'GCLID' },
  { key: 'fbclid', title: 'FBCLID' },
  { key: 'referrer', title: 'Referrer' },
  { key: 'landingPage', title: 'Landing page' },
  { key: 'page', title: 'Submitted from' },
  { key: 'device', title: 'Device' },
  { key: 'consent', title: 'Consent' },
  { key: 'status', title: 'Status' },
];

const INTENT_LABELS = {
  general: 'Call back',
  brochure: 'Brochure download',
  price: 'Price request',
  visit: 'Site visit',
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    const secret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
    if (secret && data.secret !== secret) {
      return json_({ ok: false, error: 'unauthorized' });
    }

    // Re-check the essentials; the website validates too, this guards direct calls.
    if (!data.name || !/^\+91[6-9]\d{9}$/.test(String(data.phone || ''))) {
      return json_({ ok: false, error: 'invalid name or phone' });
    }

    const lead = Object.assign({}, data, {
      submittedAt: Utilities.formatDate(
        data.submittedAt ? new Date(data.submittedAt) : new Date(),
        CONFIG.TIME_ZONE,
        'dd MMM yyyy, hh:mm a'
      ),
      intent: INTENT_LABELS[data.intent] || 'Call back',
      status: 'New',
    });
    delete lead.secret;

    const sheet = getSheet_();
    sheet.appendRow(COLUMNS.map(function (col) {
      return safeCell_(lead[col.key]);
    }));

    notifyTeam_(lead);
    if (CONFIG.SEND_AUTO_REPLY && lead.email) sendAutoReply_(lead);

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

/** Lets you open the web-app URL in a browser to check it is live. */
function doGet() {
  return json_({ ok: true, service: CONFIG.PROJECT_NAME + ' enquiry endpoint' });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(function (col) { return col.title; }));
    sheet.getRange(1, 1, 1, COLUMNS.length)
      .setFontWeight('bold')
      .setBackground('#7f2c17')
      .setFontColor('#f6ede0');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Stops spreadsheet formula injection: text starting with = + - @ is stored as plain text. */
function safeCell_(value) {
  if (value === undefined || value === null) return '';
  const text = String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function notifyTeam_(lead) {
  const rows = [
    ['Name', lead.name],
    ['Mobile', lead.phone],
    ['Email', lead.email || '—'],
    ['Interested in', lead.configuration || '—'],
    ['Request', lead.intent],
    ['Unit / details', lead.context || '—'],
    ['Message', lead.message || '—'],
    ['Form', lead.source || '—'],
    ['Campaign', [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(String).join(' / ') || '—'],
    ['Received', lead.submittedAt],
  ];
  const tableRows = rows.map(function (row) {
    return '<tr><td style="padding:8px 14px;color:#6b4532;border-bottom:1px solid #ebddc7;white-space:nowrap">' +
      escape_(row[0]) + '</td><td style="padding:8px 14px;color:#3b2418;border-bottom:1px solid #ebddc7">' +
      escape_(row[1]) + '</td></tr>';
  }).join('');

  const tel = String(lead.phone || '').replace(/\s/g, '');
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px">' +
    '<h2 style="color:#7f2c17;font-weight:normal;margin:0 0 6px">New enquiry: ' + escape_(lead.intent) + '</h2>' +
    '<p style="color:#6b4532;margin:0 0 18px">From the ' + escape_(CONFIG.PROJECT_NAME) + ' website</p>' +
    '<table style="border-collapse:collapse;width:100%;background:#f6ede0">' + tableRows + '</table>' +
    '<p style="margin:20px 0"><a href="tel:' + escape_(tel) + '" style="background:#7f2c17;color:#f6ede0;padding:10px 18px;border-radius:999px;text-decoration:none">Call ' + escape_(lead.name) + '</a> ' +
    '<a href="https://wa.me/' + escape_(tel.replace('+', '')) + '" style="color:#7f2c17;margin-left:12px">WhatsApp</a></p>' +
    '</div>';

  const options = {
    to: CONFIG.NOTIFY_EMAILS,
    subject: 'New ' + CONFIG.PROJECT_NAME + ' enquiry: ' + lead.name + ' (' + (lead.configuration || lead.intent) + ')',
    htmlBody: html,
    name: CONFIG.PROJECT_NAME + ' Website',
  };
  if (lead.email) options.replyTo = lead.email;
  MailApp.sendEmail(options);
}

function sendAutoReply_(lead) {
  const firstName = String(lead.name).split(' ')[0];
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:520px;color:#3b2418;line-height:1.6">' +
    '<p>Dear ' + escape_(firstName) + ',</p>' +
    '<p>Thank you for your interest in ' + escape_(CONFIG.PROJECT_NAME) + ', Mahim West. ' +
    'Our team will call you on ' + escape_(lead.phone) + ' shortly.</p>' +
    '<p>If you would like to speak to us sooner, call ' + escape_(CONFIG.PHONE_DISPLAY) + '.</p>' +
    '<p style="color:#6b4532">Warm regards,<br>' + escape_(CONFIG.PROJECT_NAME) + ' sales team</p>' +
    '</div>';
  MailApp.sendEmail({
    to: lead.email,
    subject: 'Thank you for your interest in ' + CONFIG.PROJECT_NAME,
    htmlBody: html,
    name: CONFIG.PROJECT_NAME,
  });
}

function escape_(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this once from the Apps Script editor (select it, press Run) to grant
 * permissions and create the header row. It adds one test row and sends one
 * test email — delete the row afterwards.
 */
function testSetup() {
  const secret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET') || '';
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        secret: secret,
        submittedAt: new Date().toISOString(),
        name: 'Test Enquiry',
        phone: '+919999912345',
        email: '',
        configuration: '1 BHK',
        intent: 'price',
        context: 'Typical floor, unit 01: 1 BHK, 424 sq.ft',
        message: 'Test row from testSetup()',
        source: 'apps-script-test',
        device: 'Desktop',
        consent: 'Yes',
      }),
    },
  });
  console.log(result.getContent());
}
