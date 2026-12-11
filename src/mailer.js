// Emails each form submission to the office. Off until the SMTP settings below are provided as
// environment variables; submissions are always saved to the submissions file as well, so nothing
// is lost if email is off or a send fails.
//
//   SMTP_HOST, SMTP_PORT (default 587; 465 uses SSL), SMTP_USER, SMTP_PASS
//   MAIL_FROM  sender address, e.g. "OraDigitals Website <website@oradigitals.com>"
//
// Each form goes to its own inbox (the addresses in src/data/site-content.js):
//   contact form -> info@oradigitals.com, job applications -> hr@oradigitals.com,
//   internship applications -> internship@oradigitals.com
// MAIL_TO_CONTACT, MAIL_TO_JOBS and MAIL_TO_INTERNSHIP change one of them; MAIL_TO sends every form to one
// address instead (e.g. while testing). Several addresses can be comma-separated.
//
// MAIL_TRANSPORT=json builds the emails without sending them (used by the tests).
const nodemailer = require('nodemailer')
const { getSite } = require('./data/site-content')

const mailFrom = process.env.MAIL_FROM || process.env.SMTP_USER

function createTransport() {
  if (process.env.MAIL_TRANSPORT === 'json') return nodemailer.createTransport({ jsonTransport: true })
  if (!process.env.SMTP_HOST || !mailFrom) return null
  const port = parseInt(process.env.SMTP_PORT || '587', 10)
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  })
}

const transport = createTransport()

function isEmailEnabled() {
  return Boolean(transport)
}

// 'contact', 'jobs' or 'internship', from the form type and the page it was sent from
function formKind(entry) {
  if (entry.type !== 'career') return 'contact'
  // Internship applications come from the one Career form (Applying For: Internship Program), or the old page
  const isInternship = (entry.data && entry.data.position === 'Internship Program') || entry.page === '/career/internship'
  return isInternship ? 'internship' : 'jobs'
}

function recipientFor(kind) {
  if (process.env.MAIL_TO) return process.env.MAIL_TO
  const site = getSite()
  return {
    contact: process.env.MAIL_TO_CONTACT || site.email,
    jobs: process.env.MAIL_TO_JOBS || site.careersEmail,
    internship: process.env.MAIL_TO_INTERNSHIP || site.internshipEmail,
  }[kind]
}

const SUBJECTS = { contact: 'Website enquiry', jobs: 'Job application', internship: 'Internship application' }

// entry: { type, page, createdAt, data }, fields: the form's field definitions (for labels and order)
async function sendSubmissionEmail(entry, fields) {
  if (!transport) return null
  const kind = formKind(entry)
  const lines = fields
    .filter((field) => entry.data[field.name])
    .map((field) => `${field.label}:\n${entry.data[field.name]}\n`)

  return transport.sendMail({
    from: mailFrom || 'website@oradigitals.com',
    to: recipientFor(kind),
    replyTo: entry.data.email,
    subject: `${SUBJECTS[kind]} from ${entry.data.name || 'the website'}`,
    text: [
      `${SUBJECTS[kind]} received on ${entry.createdAt} from ${entry.page || 'the website'}.`,
      '',
      ...lines,
    ].join('\n'),
  })
}

module.exports = { isEmailEnabled, sendSubmissionEmail, recipientFor }
