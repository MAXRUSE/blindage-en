# Stripe example — Cloudflare Workers + D1

Code without dependencies that applies the 5 protections of [module 02](../../modules/02-stripe.md).

| File | Role |
|---|---|
| `stripe.js` | Payment creation, session verification, signed and de-duplicated webhook, subscription sync |
| `schema.sql` | `users` and `stripe_events` tables |

Wiring: see [`../cloudflare/worker.js`](../cloudflare/worker.js), which adds the rate limit, the HTTPS redirect and the security headers.

## Setup

1. Create the database: `npx wrangler d1 create my-database`, add the `DB` binding in `wrangler.jsonc`, then apply `schema.sql`.
2. Set the secrets (you type the value):
   ```
   npx wrangler secret put STRIPE_SECRET_KEY
   npx wrangler secret put STRIPE_WEBHOOK_SECRET
   ```
3. In Stripe → Developers → Webhooks: add the URL `https://your-domain/api/stripe/webhook` and the events listed in `processEvent()`.
4. Local test: `stripe listen --forward-to localhost:8787/api/stripe/webhook`, then `stripe trigger checkout.session.completed`.

With the official SDK (`npm i stripe`), replace `verifyStripeSignature` with `await stripe.webhooks.constructEventAsync(rawBody, signature, secret)`: the rest of the logic doesn't change.
