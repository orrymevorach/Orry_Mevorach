// pages/api/contact.js
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.mailgun.org',
  port: 587,
  auth: {
    user: process.env.MAILGUN_USER,
    pass: process.env.MAILGUN_SMTP_PASSWORD,
  },
});

const allowedOrigins = [
  'https://orrymevorach.com',
  'https://www.orrymevorach.com',
  'http://localhost:3000',
];

function getCorsHeaders(origin) {
  if (origin && !allowedOrigins.includes(origin)) return null;
  return {
    'Access-Control-Allow-Origin': origin || '',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

// A person needs at least this long to type a name, email and message.
const MINIMUM_FORM_FILL_MILLISECONDS = 3000;

// Spam bots use Gmail addresses with dots scattered through the username
// (such as c.e.to.muq.o8.1.1@gmail.com), because Gmail ignores the dots and
// delivers them all to one inbox. Real Gmail addresses rarely have this many.
const MAXIMUM_GMAIL_USERNAME_DOTS = 3;

function isDottedGmailAddress(email) {
  const [username, domain] = String(email || '')
    .trim()
    .toLowerCase()
    .split('@');
  const isGmailDomain = domain === 'gmail.com' || domain === 'googlemail.com';
  if (!isGmailDomain || !username) return false;
  const usernameDotCount = username.split('.').length - 1;
  return usernameDotCount > MAXIMUM_GMAIL_USERNAME_DOTS;
}

// Matches the random strings bots send, such as "eIKumReSHYyjdxMwKY": one long
// word with no spaces that switches from lowercase to uppercase several times.
function isRandomCharacterString(text) {
  const trimmedText = String(text || '').trim();
  const hasWhitespace = /\s/.test(trimmedText);
  if (hasWhitespace || trimmedText.length < 12) return false;
  const lowerToUpperSwitchCount = (trimmedText.match(/[a-z][A-Z]/g) || [])
    .length;
  return lowerToUpperSwitchCount >= 3;
}

// Visitors control every form value, so convert HTML characters to text before
// putting them in the email. Otherwise a visitor could add links, images or
// fake content to the email you receive.
function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Returns the reason a submission looks like spam, or null when it looks real.
function getSpamReason({ fields, honeypotValue, formRenderedAt }) {
  if (honeypotValue) return 'hidden field was filled';

  const formFillMilliseconds = Date.now() - Number(formRenderedAt);
  const isFormFillTooFast =
    !formRenderedAt ||
    Number.isNaN(formFillMilliseconds) ||
    formFillMilliseconds < MINIMUM_FORM_FILL_MILLISECONDS;
  if (isFormFillTooFast) return 'form was submitted too quickly';

  if (isDottedGmailAddress(fields.Email)) return 'dotted Gmail address';

  const hasRandomCharacterField = Object.values(fields).some(
    isRandomCharacterString
  );
  if (hasRandomCharacterField) return 'random character string';

  return null;
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const corsHeaders = getCorsHeaders(origin);

  // Handle CORS
  if (!corsHeaders) {
    res.writeHead(403, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'CORS policy: Access denied' }));
    return;
  }

  Object.entries(corsHeaders).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  // Browsers always send an Origin header with a form POST, so a request without
  // one came from a script posting straight to this route, not from the site.
  if (!origin) {
    res.status(403).json({ error: 'Access denied' });
    return;
  }

  try {
    const { fields, subject, title, honeypotValue, formRenderedAt } = req.body;

    if (!fields || typeof fields !== 'object') {
      res.status(400).json({ error: 'Invalid or missing fields' });
      return;
    }

    // Skip the email for submissions that look like spam, but still respond with
    // success so the bot sees no difference and has no reason to try other inputs.
    const spamReason = getSpamReason({ fields, honeypotValue, formRenderedAt });
    if (spamReason) {
      console.info(`Skipped spam contact form submission: ${spamReason}`);
      res.status(200).json({ success: true });
      return;
    }

    const fieldData = Object.entries(fields)
      .map(
        ([key, value]) => `
          <div style="margin: 10px 0;">
            <p style="color:#2f2f2f;text-transform:lowercase;font-size:14px;margin:0;">${escapeHtml(key)}</p>
            <p style="font-size:16px;margin:0;">${escapeHtml(value)}</p>
          </div>`
      )
      .join('');

    const htmlBody = `
      <div style="width:550px;margin:0 auto;display:block">
        <h2 style="font-family:Open Sans,Helvetica Neue,Helvetica,Arial,sans-serif;font-size:24px">
          ${escapeHtml(title || 'New Portfolio Site Submission')}
        </h2>
        ${fieldData}
        <img 
          src="https://orry-mevorach.s3.ca-central-1.amazonaws.com/skateboard.png"
          style="width:300px;margin-top:40px;"
          alt="Logo"
        />
      </div>
    `;

    const info = await transporter.sendMail({
      from: 'Orry Mevorach <noreply@orrymevorach.com>',
      to: 'orry.mevorach@gmail.com',
      subject: subject || 'Portfolio Site Submission',
      html: htmlBody,
    });

    res.status(200).json({ success: true });
  } catch (err) {
    console.error('Error sending email:', err);
    let message = 'Unexpected error occurred while sending email.';
    if (err.code === 'EAUTH')
      message = 'Authentication failed with mail server.';
    if (err.code === 'ENOTFOUND' || err.code === 'ECONNECTION')
      message = 'Could not connect to the mail server.';

    res.status(500).json({ error: message });
  }
}
