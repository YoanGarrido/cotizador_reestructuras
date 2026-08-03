import crypto from 'node:crypto';

export const COOKIE_NAME = 'cotizador_session';
export const SESSION_SECONDS = 60 * 60 * 8;

function base64urlEncode(value) {
  return Buffer.from(value, 'utf8').toString('base64url');
}

function base64urlDecode(value) {
  return Buffer.from(value, 'base64url').toString('utf8');
}

function signPayload(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

function safeEqualBuffer(a, b) {
  const first = Buffer.from(a);
  const second = Buffer.from(b);
  return first.length === second.length && crypto.timingSafeEqual(first, second);
}

export function safeEqualText(a, b) {
  const first = crypto.createHash('sha256').update(String(a ?? '')).digest();
  const second = crypto.createHash('sha256').update(String(b ?? '')).digest();
  return safeEqualBuffer(first, second);
}

export function createSessionToken(secret, ttlSeconds = SESSION_SECONDS) {
  if (!secret) throw new Error('AUTH_SECRET no está configurado.');

  const payloadObject = {
    v: 1,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
    nonce: crypto.randomBytes(12).toString('base64url'),
  };

  const payload = base64urlEncode(JSON.stringify(payloadObject));
  const signature = signPayload(payload, secret);
  return `${payload}.${signature}`;
}

export function verifySessionToken(token, secret) {
  if (!token || !secret) return false;

  const [payload, signature, extra] = String(token).split('.');
  if (!payload || !signature || extra) return false;

  const expected = signPayload(payload, secret);
  if (!safeEqualBuffer(Buffer.from(signature), Buffer.from(expected))) return false;

  try {
    const data = JSON.parse(base64urlDecode(payload));
    return data?.v === 1 && Number.isFinite(data.exp) && data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function getCookie(request, name = COOKIE_NAME) {
  const cookieHeader = request.headers.get('cookie') || '';
  const cookies = cookieHeader.split(';');

  for (const cookie of cookies) {
    const index = cookie.indexOf('=');
    if (index === -1) continue;
    const key = cookie.slice(0, index).trim();
    const value = cookie.slice(index + 1).trim();
    if (key === name) return decodeURIComponent(value);
  }

  return '';
}

export function isAuthenticated(request) {
  const token = getCookie(request);
  return verifySessionToken(token, process.env.AUTH_SECRET);
}

export function buildSessionCookie(request, token, maxAge = SESSION_SECONDS) {
  const url = new URL(request.url);
  const secure = url.protocol === 'https:' || !['localhost', '127.0.0.1'].includes(url.hostname);
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    `Max-Age=${maxAge}`,
    'HttpOnly',
    'SameSite=Strict',
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function buildExpiredCookie(request) {
  return buildSessionCookie(request, '', 0);
}

export function noStoreHeaders(extra = {}) {
  return {
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    Expires: '0',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    ...extra,
  };
}
