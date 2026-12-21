import { metric } from '@vercel/functions';
import nodemailer from 'nodemailer';

const DEFAULT_TO_EMAIL = 'fikayomishonuyi@gmail.com';
const DEFAULT_FROM_EMAIL = 'FIKAYOMI. Portfolio <onboarding@resend.dev>';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_TOPIC = 80;
const MAX_MESSAGE = 2000;

const RESPONSE_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function jsonResponse(payload, status = 200) {
  return Response.json(payload, { status, headers: RESPONSE_HEADERS });
}

function recordMetrics(startedAt, outcome, provider) {
  const durationMs = Math.max(0, Math.round(performance.now() - startedAt));
  metric('contact.submissions', 1, { outcome, provider });
  metric('contact.duration_ms', durationMs, { outcome, provider });
}

function sanitizeHeader(value) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatLagosTime(date) {
  try {
    return `${new Intl.DateTimeFormat('en-NG', {
      timeZone: 'Africa/Lagos',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date)} WAT`;
  } catch {
    return date.toISOString();
  }
}

function validatePayload(body) {
  const fields = {};

  const name = sanitizeHeader(body?.name);
  const email = sanitizeHeader(body?.email);
  const topic = sanitizeHeader(body?.topic) || 'Portfolio enquiry';
  const message = String(body?.message ?? '').trim();

  if (!name) {
    fields.name = 'Please enter your name.';
  } else if (name.length < 2) {
    fields.name = 'Your name should be at least 2 characters long.';
  } else if (name.length > MAX_NAME) {
    fields.name = `Your name must be under ${MAX_NAME} characters.`;
  }

  if (!email) {
    fields.email = 'Please enter your email address.';
  } else if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) {
    fields.email = 'Enter a valid email address, like ada@company.com.';
  }

  if (!message) {
    fields.message = 'Please write a message.';
  } else if (message.length < 10) {
    fields.message = 'Give me a bit more context (at least 10 characters).';
  } else if (message.length > MAX_MESSAGE) {
    fields.message = `Please keep your message under ${MAX_MESSAGE} characters.`;
  }

  return {
    valid: Object.keys(fields).length === 0,
    fields,
    data: {
      name,
      email,
      topic: topic.slice(0, MAX_TOPIC),
      message,
    },
  };
}

function buildEmailContent({ name, email, topic, message }) {
  const sentAt = formatLagosTime(new Date());
  const subject = `[${topic}] — ${name}`;

  const text = [
    `New portfolio message from ${name}`,
    `Topic: ${topic}`,
    `Reply to: ${email}`,
    `Sent: ${sentAt}`,
    '',
    '----------------------------------------',
    message,
    '----------------------------------------',
    '',
    'Sent via fikayomi-shonuyi.vercel.app/contact.html',
  ].join('\n');

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeTopic = escapeHtml(topic);
  const safeSentAt = escapeHtml(sentAt);
  const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, '<br>');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f4f4f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141412;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e2dc;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background:#0e0e0c;padding:24px 28px;">
          <div style="font-size:20px;font-weight:800;letter-spacing:0.04em;color:#f4f4ee;">
            FIKAYOMI<span style="color:#d4ff3f;">.</span>
          </div>
          <div style="margin-top:6px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#a3a39b;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">
            NEW PORTFOLIO MESSAGE &middot; ${safeTopic}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-collapse:collapse;">
            <tr>
              <td style="padding:6px 0;width:88px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#6b6b63;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">From</td>
              <td style="padding:6px 0;font-size:15px;font-weight:600;color:#141412;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#6b6b63;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">Reply to</td>
              <td style="padding:6px 0;font-size:15px;"><a href="mailto:${safeEmail}" style="color:#141412;text-decoration:underline;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#6b6b63;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">Topic</td>
              <td style="padding:6px 0;font-size:14px;color:#141412;">${safeTopic}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#6b6b63;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">Time</td>
              <td style="padding:6px 0;font-size:13px;color:#55554e;">${safeSentAt}</td>
            </tr>
          </table>

          <div style="padding:18px 20px;background:#f7f7f3;border:1px solid #e6e6df;border-radius:12px;font-size:15px;line-height:1.65;color:#1b1b18;">
            ${safeMessageHtml}
          </div>

          <div style="margin-top:22px;">
            <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${subject}`)}" style="display:inline-block;padding:11px 18px;background:#0e0e0c;color:#d4ff3f;font-size:14px;font-weight:600;text-decoration:none;border-radius:999px;">
              Reply to ${safeName} &rarr;
            </a>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #ecece6;font-size:12px;color:#7a7a72;">
          Sent directly from <a href="https://fikayomi-shonuyi.vercel.app/contact.html" style="color:#55554e;">fikayomi-shonuyi.vercel.app</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

async function sendViaResend({ to, from, replyTo, subject, text, html, apiKey }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(12000),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = payload?.message || payload?.error || `HTTP ${response.status}`;
    throw new Error(`Resend API error (${response.status}): ${detail}`);
  }

  return payload?.id || 'sent';
}

async function sendViaGmail({ to, user, pass, replyToName, replyToEmail, subject, text, html }) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const info = await transporter.sendMail({
    from: `"FIKAYOMI. Portfolio" <${user}>`,
    to,
    replyTo: `"${replyToName.replace(/"/g, '')}" <${replyToEmail}>`,
    subject,
    text,
    html,
  });

  return info?.messageId || 'sent';
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: RESPONSE_HEADERS });
}

export async function POST(request) {
  const startedAt = performance.now();

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    recordMetrics(startedAt, 'validation_error', 'none');
    return jsonResponse(
      { ok: false, code: 'PAYLOAD_TOO_LARGE', error: 'Message payload is too large.' },
      413,
    );
  }

  let body;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
      recordMetrics(startedAt, 'validation_error', 'none');
      return jsonResponse(
        { ok: false, code: 'PAYLOAD_TOO_LARGE', error: 'Message payload is too large.' },
        413,
      );
    }
    body = JSON.parse(raw);
  } catch {
    recordMetrics(startedAt, 'validation_error', 'none');
    return jsonResponse(
      { ok: false, code: 'INVALID_JSON', error: 'Please submit valid form data.' },
      400,
    );
  }

  // Silent honeypot check for automated bots
  if (typeof body?.website === 'string' && body.website.trim() !== '') {
    recordMetrics(startedAt, 'spam', 'none');
    return jsonResponse({ ok: true, id: 'accepted' }, 200);
  }

  const validation = validatePayload(body);
  if (!validation.valid) {
    recordMetrics(startedAt, 'validation_error', 'none');
    const fieldCount = Object.keys(validation.fields).length;
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error:
          fieldCount === 1
            ? 'Please fix the highlighted field before sending.'
            : `Please fix the ${fieldCount} highlighted fields before sending.`,
        fields: validation.fields,
      },
      400,
    );
  }

  const toEmail = sanitizeHeader(process.env.CONTACT_TO_EMAIL) || DEFAULT_TO_EMAIL;
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').trim();
  const gmailUser = sanitizeHeader(process.env.GMAIL_USER) || (gmailPass ? toEmail : '');

  const provider = resendApiKey ? 'resend' : gmailUser && gmailPass ? 'gmail' : 'none';
  if (provider === 'none') {
    console.error(
      '[api/contact] Email provider not configured. Set RESEND_API_KEY (recommended) or GMAIL_USER + GMAIL_APP_PASSWORD.',
    );
    recordMetrics(startedAt, 'not_configured', 'none');
    return jsonResponse(
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        error: 'Direct email delivery is not configured yet on this deployment.',
      },
      503,
    );
  }

  const { name, email, topic, message } = validation.data;
  const { subject, text, html } = buildEmailContent({ name, email, topic, message });

  try {
    let messageId;
    if (provider === 'resend') {
      const fromEmail = sanitizeHeader(process.env.CONTACT_FROM_EMAIL) || DEFAULT_FROM_EMAIL;
      messageId = await sendViaResend({
        to: toEmail,
        from: fromEmail,
        replyTo: email,
        subject,
        text,
        html,
        apiKey: resendApiKey,
      });
    } else {
      messageId = await sendViaGmail({
        to: toEmail,
        user: gmailUser,
        pass: gmailPass,
        replyToName: name,
        replyToEmail: email,
        subject,
        text,
        html,
      });
    }

    recordMetrics(startedAt, 'success', provider);
    return jsonResponse({ ok: true, id: messageId, provider }, 200);
  } catch (error) {
    console.error('[api/contact] Failed to deliver contact email:', {
      provider,
      message: error instanceof Error ? error.message : String(error),
    });
    recordMetrics(startedAt, 'provider_error', provider);
    return jsonResponse(
      {
        ok: false,
        code: 'DELIVERY_FAILED',
        error: 'Could not deliver your message right now. Use one of the quick fallback options below.',
      },
      502,
    );
  }
}
