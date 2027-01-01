import { createHash } from 'node:crypto';
import nodemailer from 'nodemailer';

const minute = 60_000;
const attempts = new Map();
const submissions = new Map();
const digest = value => createHash('sha256').update(value).digest('hex');

function reply(status, headers = {}) {
  return Response.json({ok: status === 200}, {
    status, headers: {'Cache-Control': 'no-store', ...headers}
  });
}

// Bounded, best-effort caches per running function instance. No contact list.
function expire(cache, now) {
  for (const [key, item] of cache) {
    if (item.until <= now) cache.delete(key);
  }
}

function rateLimited(request, now) {
  const ip = request.headers.get('x-vercel-forwarded-for') ||
    request.headers.get('x-forwarded-for') || 'local';
  const key = digest(ip.split(',')[0].trim());
  expire(attempts, now);
  if (!attempts.has(key)) {
    if (attempts.size >= 4096) return true;
    attempts.set(key, {count: 0, until: now + 5 * minute});
  }
  return ++attempts.get(key).count > 6;
}

function emailAddress(value) {
  if (typeof value !== 'string' || /[\p{C}\p{Zl}\p{Zp}]/u.test(value)) return '';
  const email = value.trim();
  const parts = email.split('@');
  if (parts.length !== 2 || email.length > 254) return '';
  const [user, domain] = parts;
  if (!user || user.length > 64 || !/^[a-z0-9!#$%&'*+/=?^_\x60{|}~.-]+$/i.test(user) ||
      user.startsWith('.') || user.endsWith('.') || user.includes('..')) return '';
  const labels = domain.split('.');
  if (!/^[a-z]{2,63}$/i.test(labels.at(-1)) || labels.length < 2 ||
      !labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))) return '';
  return email;
}

function name(value = '') {
  if (typeof value !== 'string' || value.length > 80 ||
      !/^[\p{L}\p{M}\p{Zs}.'’\p{Pd}]*$/u.test(value)) return null;
  const result = value.trim().replace(/\p{Zs}+/gu, ' ');
  return result && !/\p{L}/u.test(result) ? null : result;
}

async function deliver({first, last, email}, user, pass, to) {
  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true, auth: {user, pass},
    logger: false, debug: false, disableFileAccess: true, disableUrlAccess: true,
    connectionTimeout: 6000, greetingTimeout: 5000, socketTimeout: 10000
  });
  const text = [
    first && 'First Name: ' + first,
    last && 'Last Name: ' + last,
    'Email: ' + email,
    'Source: Paul Ricci Real Estate Website',
    'SourceDescription: The Coastal Brief, every two weeks, ' + new Date().toISOString(),
    'Category: Email Subscriber'
  ].filter(Boolean).join('\n');

  try {
    const info = await transport.sendMail({
      from: user, to, subject: 'The Coastal Brief signup', text,
      signal: AbortSignal.timeout(22000)
    });
    return info.accepted.length === 1;
  } catch {
    // SMTP errors may contain the private destination. Never forward or log them.
    return false;
  }
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') return reply(405, {Allow: 'POST'});
    const headers = request.headers;
    if (headers.get('origin') !== new URL(request.url).origin ||
        (headers.has('sec-fetch-site') && headers.get('sec-fetch-site') !== 'same-origin')) {
      return reply(403);
    }
    if (headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return reply(415);
    if (Number(headers.get('content-length')) > 2048) return reply(413);

    const now = Date.now();
    if (rateLimited(request, now)) return reply(429, {'Retry-After': '300'});
    let body;
    try {
      const raw = await request.text();
      if (Buffer.byteLength(raw) > 2048) return reply(413);
      body = JSON.parse(raw);
    } catch { return reply(400); }
    if (!body || typeof body !== 'object' || Array.isArray(body) || body.website !== '' ||
        Object.keys(body).some(key => !['firstName','lastName','email','website'].includes(key))) {
      return reply(400);
    }

    const first = name(body.firstName);
    const last = name(body.lastName);
    const email = emailAddress(body.email);
    if (first === null || last === null || !email) return reply(400);

    const to = emailAddress(process.env.REALTYJUGGLER_PROSPECT_EMAILFEED);
    const user = emailAddress(process.env.GMAIL_USER);
    const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
    if (!to || !user || !pass || to.toLowerCase() === user.toLowerCase()) return reply(503);

    // Share the in-flight result and suppress retries only after SMTP acceptance.
    const key = digest(email.toLowerCase());
    expire(submissions, now);
    if (!submissions.has(key)) {
      if (submissions.size >= 4096) return reply(429, {'Retry-After': '300'});
      const sent = deliver({first, last, email}, user, pass, to).catch(() => false);
      submissions.set(key, {sent, until: now + 15 * minute});
    }
    const entry = submissions.get(key);
    const ok = await entry.sent;
    if (!ok && submissions.get(key) === entry) submissions.delete(key);
    return reply(ok ? 200 : 502);
  }
};
