import nodemailer from 'nodemailer'

const DEFAULT_TO_EMAIL = 'naveenfreelance006@gmail.com'
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/

const RATE_WINDOW_MS = 15 * 60 * 1000 // 15 minutes
const RATE_MAX_REQUESTS = 5
const rateBucket = new Map()

/**
 * Strip ASCII control chars and CR/LF to prevent SMTP header injection.
 */
export function sanitizeHeaderText(value) {
  return String(value ?? '')
    .replace(/[\r\n\0\x08\x0B\x0C\x1F\x7F]+/g, ' ')
    .trim()
}

/**
 * Normalize message text while preserving intentional line breaks.
 */
export function sanitizeMessageBody(value) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[\0\x08\x0B\x0C\x1F\x7F]/g, '')
    .trim()
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Sliding-window in-memory rate limiter keyed by client IP.
 */
export function checkRateLimit(ip, now = Date.now()) {
  const key = ip || 'unknown'
  const recent = (rateBucket.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS)

  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0]
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000))
    rateBucket.set(key, recent)
    return { allowed: false, retryAfterSec }
  }

  recent.push(now)
  rateBucket.set(key, recent)
  return { allowed: true, retryAfterSec: 0 }
}

export function resetRateLimiter() {
  rateBucket.clear()
}

export function validateContactPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, status: 400, error: 'Invalid request payload.' }
  }

  // Honeypot spam trap: real users never fill this hidden field
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return { ok: false, status: 400, error: 'Spam check failed.' }
  }

  const name = sanitizeHeaderText(payload.name)
  const email = sanitizeHeaderText(payload.email).toLowerCase()
  const message = sanitizeMessageBody(payload.message)

  if (!name || !email || !message) {
    return {
      ok: false,
      status: 400,
      error: 'Please fill in your name, email address, and project brief.',
    }
  }

  if (name.length < 2 || name.length > 100) {
    return {
      ok: false,
      status: 400,
      error: 'Name must be between 2 and 100 characters.',
    }
  }

  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      status: 400,
      error: 'Please enter a valid email address.',
    }
  }

  if (message.length < 5 || message.length > 5000) {
    return {
      ok: false,
      status: 400,
      error: 'Project brief must be between 5 and 5000 characters.',
    }
  }

  return { ok: true, data: { name, email, message } }
}

export function buildInquiryEmail({ name, email, message, toEmail, submittedAt }) {
  const timestamp = submittedAt || new Date()
  const formattedDate = timestamp.toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'Asia/Kolkata',
  })
  const isoTimestamp = timestamp.toISOString()

  const subject = `New Project Inquiry – ${name}`

  const text = [
    'New Project Inquiry',
    '===================',
    '',
    `Client Name: ${name}`,
    `Client Email Address: ${email}`,
    `Submission Date and Time: ${formattedDate} (${isoTimestamp})`,
    '',
    'Project Brief:',
    '--------------',
    message,
  ].join('\n')

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#0b0b0f; color:#f4f3ef; padding:28px; border-radius:12px; max-width:640px;">
      <p style="margin:0 0 8px; font-size:12px; letter-spacing:0.14em; text-transform:uppercase; color:#e5b869;">
        Portfolio Contact Inquiry
      </p>
      <h2 style="margin:0 0 20px; font-size:22px; color:#f4f3ef;">
        New Project Inquiry &ndash; ${escapeHtml(name)}
      </h2>
      <table style="width:100%; border-collapse:collapse; margin-bottom:20px; background:#13131a; border:1px solid #262633; border-radius:8px;">
        <tr>
          <td style="padding:12px 16px; color:#9e9eaa; font-size:13px; width:180px; border-bottom:1px solid #262633;">Client Name</td>
          <td style="padding:12px 16px; color:#f4f3ef; font-size:14px; font-weight:600; border-bottom:1px solid #262633;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:12px 16px; color:#9e9eaa; font-size:13px; border-bottom:1px solid #262633;">Client Email Address</td>
          <td style="padding:12px 16px; font-size:14px; border-bottom:1px solid #262633;">
            <a href="mailto:${escapeHtml(email)}" style="color:#e5b869; text-decoration:none;">${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:12px 16px; color:#9e9eaa; font-size:13px;">Submission Date &amp; Time</td>
          <td style="padding:12px 16px; color:#d0d0da; font-size:13px;">${escapeHtml(formattedDate)}<br><span style="color:#8d8d99; font-size:11px;">${escapeHtml(isoTimestamp)}</span></td>
        </tr>
      </table>
      <div style="background:#13131a; border:1px solid #262633; border-radius:8px; padding:16px;">
        <p style="margin:0 0 8px; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#9e9eaa;">Project Brief</p>
        <p style="margin:0; font-size:14px; line-height:1.65; color:#f4f3ef; white-space:pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `

  return { to: toEmail, subject, text, html, replyTo: email }
}

/**
 * Resolves the configured email provider from environment variables.
 * Supports Resend (`RESEND_API_KEY`) and SMTP (`GMAIL_USER`/`GMAIL_APP_PASSWORD` or `SMTP_*`).
 */
export function resolveProviderConfig(env = process.env) {
  const toEmail = sanitizeHeaderText(env.CONTACT_TO_EMAIL) || DEFAULT_TO_EMAIL

  const resendApiKey = (env.RESEND_API_KEY || '').trim()
  if (resendApiKey) {
    return {
      provider: 'resend',
      toEmail,
      fromEmail:
        (env.RESEND_FROM_EMAIL || '').trim() ||
        'Portfolio Contact <onboarding@resend.dev>',
      apiKey: resendApiKey,
    }
  }

  const gmailUser = (env.GMAIL_USER || '').trim()
  const gmailPass = (env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '')
  if (gmailUser && gmailPass) {
    return {
      provider: 'smtp',
      toEmail,
      fromEmail: (env.SMTP_FROM || '').trim() || `"Portfolio Contact" <${gmailUser}>`,
      smtp: {
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: gmailUser, pass: gmailPass },
      },
    }
  }

  const smtpHost = (env.SMTP_HOST || '').trim()
  const smtpUser = (env.SMTP_USER || '').trim()
  const smtpPass = (env.SMTP_PASS || '').trim()
  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(env.SMTP_PORT || 465)
    const secure =
      env.SMTP_SECURE !== undefined ? env.SMTP_SECURE === 'true' : port === 465
    return {
      provider: 'smtp',
      toEmail,
      fromEmail: (env.SMTP_FROM || '').trim() || `"Portfolio Contact" <${smtpUser}>`,
      smtp: {
        host: smtpHost,
        port,
        secure,
        auth: { user: smtpUser, pass: smtpPass },
      },
    }
  }

  return null
}

async function defaultSendEmail(config, mail) {
  if (config.provider === 'resend') {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [mail.to],
        reply_to: mail.replyTo,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
    })

    const data = await res.json().catch(() => null)
    if (!res.ok) {
      const detail = data?.message || data?.error?.message || `Resend HTTP ${res.status}`
      throw new Error(detail)
    }

    return { provider: 'resend', messageId: data?.id || null }
  }

  const transporter = nodemailer.createTransport({
    ...config.smtp,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 12_000,
  })

  await transporter.verify()

  const info = await transporter.sendMail({
    from: config.fromEmail,
    to: mail.to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
  })

  if (!info?.messageId || (Array.isArray(info.rejected) && info.rejected.length > 0)) {
    throw new Error('Email provider did not accept the recipient address.')
  }

  return { provider: 'smtp', messageId: info.messageId }
}

/**
 * Framework-agnostic contact request processor shared by Vite dev middleware,
 * Vercel Functions, Netlify Functions, and standalone Node server.
 */
export async function handleContactRequest({
  method,
  body,
  ip = 'unknown',
  env = process.env,
  sendEmail = defaultSendEmail,
}) {
  if (method !== 'POST') {
    return {
      status: 405,
      headers: { Allow: 'POST' },
      body: { ok: false, error: 'Method not allowed. Use POST.' },
    }
  }

  const rate = checkRateLimit(ip)
  if (!rate.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSec) },
      body: {
        ok: false,
        error: `Too many requests. Please wait ${rate.retryAfterSec} seconds and try again.`,
      },
    }
  }

  const validation = validateContactPayload(body)
  if (!validation.ok) {
    return {
      status: validation.status,
      headers: {},
      body: { ok: false, error: validation.error },
    }
  }

  const providerConfig = resolveProviderConfig(env)
  if (!providerConfig) {
    return {
      status: 503,
      headers: {},
      body: {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error:
          'Email service is not configured on the server. Set GMAIL_USER and GMAIL_APP_PASSWORD (or RESEND_API_KEY) in environment variables.',
      },
    }
  }

  const mail = buildInquiryEmail({
    ...validation.data,
    toEmail: providerConfig.toEmail,
  })

  try {
    const result = await sendEmail(providerConfig, mail)
    return {
      status: 200,
      headers: {},
      body: {
        ok: true,
        message: 'Message sent successfully!',
        provider: result.provider,
        messageId: result.messageId,
      },
    }
  } catch (err) {
    console.error('[contact-api] Email delivery failed:', err)
    return {
      status: 502,
      headers: {},
      body: {
        ok: false,
        code: 'EMAIL_DELIVERY_FAILED',
        error:
          'Email delivery failed on the server. Please verify your email provider credentials or contact naveenfreelance006@gmail.com directly.',
      },
    }
  }
}
