// Blindage — example Cloudflare Worker: the "in the code" settings of module 03.
//   - HTTP -> HTTPS redirect
//   - rate limit on login and payment (AUTH_LIMITER / PAYMENT_LIMITER bindings)
//   - security headers on every Worker response (static files have _headers)
//   - suspicious activity logging (visible with observability + `wrangler tail`)

import { handleCreateCheckout, handleSessionStatus, handleStripeWebhook } from '../stripe/stripe.js';

// Path -> rate limit binding.
const RATE_LIMITED = new Map([
  ['/api/auth/login', 'AUTH_LIMITER'],
  ['/api/auth/register', 'AUTH_LIMITER'],
  ['/api/auth/forgot-password', 'AUTH_LIMITER'],
  ['/api/stripe/checkout', 'PAYMENT_LIMITER'],
  ['/api/stripe/session-status', 'PAYMENT_LIMITER'],
]);

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function isLocalHost(hostname) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

async function checkRateLimit(request, env, pathname) {
  const bindingName = RATE_LIMITED.get(pathname);
  const limiter = bindingName && env[bindingName];
  if (!limiter) return null;
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  try {
    const { success } = await limiter.limit({ key: `${pathname}:${ip}` });
    if (success) return null;
  } catch (err) {
    console.error('[ratelimit] limiter error:', err.message);
    return null; // if the limiter fails, let the request through rather than block the whole site
  }
  console.warn(`[ratelimit] blocked ${pathname}`); // suspicious activity: visible in the logs
  return json({ error: 'rate_limited', message: 'Too many attempts. Try again in a minute.' }, 429);
}

// TO REPLACE with your real authentication: read the session cookie, verify it server-side
// and return { id, email } or null. Never trust an email sent in the request body.
async function getSessionUser(request, env) {
  return null;
}

async function handleApi(request, env, url) {
  const { pathname } = url;
  const method = request.method;

  if (method !== 'OPTIONS') {
    const limited = await checkRateLimit(request, env, pathname);
    if (limited) return limited;
  }

  if (pathname === '/api/stripe/webhook' && method === 'POST') return handleStripeWebhook(request, env);
  if (pathname === '/api/stripe/checkout' && method === 'POST') {
    return handleCreateCheckout(request, env, await getSessionUser(request, env));
  }
  if (pathname === '/api/stripe/session-status' && method === 'GET') {
    return handleSessionStatus(request, env, await getSessionUser(request, env));
  }

  return json({ error: 'not_found' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Always Use HTTPS, also on *.workers.dev (except locally with `wrangler dev`).
    if (url.protocol === 'http:' && !isLocalHost(url.hostname)) {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // Thanks to run_worker_first: ["/api/*"], these routes always go through the Worker.
    if (url.pathname.startsWith('/api/')) {
      try {
        return withSecurityHeaders(await handleApi(request, env, url));
      } catch (err) {
        console.error('[api] error:', err.message); // details in the logs, generic message to the client
        return withSecurityHeaders(json({ error: 'server_error' }, 500));
      }
    }

    // Static files: their headers come from _headers.
    return env.ASSETS.fetch(request);
  },
};
