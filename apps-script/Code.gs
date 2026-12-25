/**
 * Threatory website contact form.
 *
 * Receives the contact form from threatory.io, records each enquiry in this
 * spreadsheet and emails it to the engagements inbox. Setup steps are in
 * apps-script/README.md in the website repo.
 *
 * After any change to this file: Deploy > Manage deployments > edit (pencil)
 * > Version: New version > Deploy. This keeps the same web app URL.
 */

const TO = 'engagements@threatory.io'
const SITE = 'https://threatory.io/'
const SHEET_NAME = 'Enquiries'
const MAX_PER_HOUR = 30
const LIMITS = { name: 200, email: 254, company: 200, message: 5000 }

/** Web app entry point for form submissions. */
function doPost(e) {
  const p = (e && e.parameter) || {}
  let result
  try {
    result = handle_(p)
  } catch (err) {
    console.error(err)
    result = { ok: false, error: 'server' }
  }
  return p._via === 'js' ? json_(result) : page_(result)
}

/** Lets you open the web app URL in a browser to check it is live. */
function doGet() {
  return ContentService.createTextOutput('Threatory contact form is running.')
}

/**
 * Run once from the editor (select "setup" and press Run). It creates the
 * Enquiries sheet, asks for the permissions the script needs, and sends a
 * test email so you can confirm delivery.
 */
function setup() {
  sheet_()
  MailApp.sendEmail({
    to: TO,
    name: 'Threatory website',
    subject: 'Contact form is set up',
    body: 'This test email confirms the website contact form script can send to ' + TO + '.',
  })
}

function handle_(p) {
  // Honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (p.website) return { ok: true }

  const f = {
    name: oneLine_(p.name),
    email: oneLine_(p.email),
    company: oneLine_(p.company),
    message: String(p.message || '').trim(),
  }
  if (!f.name || !f.email || !f.message) return { ok: false, error: 'missing' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return { ok: false, error: 'email' }
  for (const k in LIMITS) if (f[k].length > LIMITS[k]) return { ok: false, error: 'too_long' }

  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const cache = CacheService.getScriptCache()
    const key = 'sent-' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMddHH')
    const count = Number(cache.get(key) || 0)
    if (count >= MAX_PER_HOUR) return { ok: false, error: 'busy' }
    cache.put(key, String(count + 1), 3600)
    sheet_().appendRow([new Date(), f.name, f.email, f.company, f.message].map(cell_))
  } finally {
    lock.releaseLock()
  }

  MailApp.sendEmail({
    to: TO,
    replyTo: f.email,
    name: 'Threatory website',
    subject: 'Website enquiry from ' + f.name + (f.company ? ' (' + f.company + ')' : ''),
    body: [
      f.message,
      '',
      '---',
      'Name: ' + f.name,
      'Email: ' + f.email,
      'Company: ' + (f.company || '-'),
      '',
      'Reply to this email to answer ' + f.name + ' directly.',
    ].join('\n'),
  })
  return { ok: true }
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sh = ss.getSheetByName(SHEET_NAME)
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME)
    sh.appendRow(['Received', 'Name', 'Email', 'Company', 'Message'])
    sh.setFrozenRows(1)
  }
  return sh
}

/** Collapse to a single line so names and emails cannot inject email headers. */
function oneLine_(v) {
  return String(v || '').replace(/[\r\n]+/g, ' ').trim()
}

/** Stop text that starts with = + - @ from running as a spreadsheet formula. */
function cell_(v) {
  return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

/** Shown to visitors whose browser has JavaScript turned off. */
function page_(result) {
  const title = result.ok ? 'Thanks, we have your message.' : 'Your message was not sent.'
  const body = result.ok
    ? 'We will reply from ' + TO + '.'
    : 'Go back and check the form, or email us at ' + TO + '.'
  const html =
    '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<div style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;line-height:1.5">' +
    '<h1 style="font-size:1.6rem">' + title + '</h1><p>' + body + '</p>' +
    '<p><a href="' + SITE + '" target="_top">Back to threatory.io</a></p></div>'
  return HtmlService.createHtmlOutput(html).setTitle('Threatory')
}
