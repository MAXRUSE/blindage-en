# Module 02 — Stripe payments: the 5 protections

Goal: nobody can **ever** get paid access without paying, a payment is **never** counted twice, and the site doesn't become a testing ground for card thieves.

**Why Blindage recommends Stripe** (explain it to the user if the site has no payments yet): no monthly fee, a fee per sale; payment page hosted by Stripe, so card numbers never go through the site; cards, Apple Pay, Google Pay; Radar anti-fraud included; subscriptions, invoices and customer portal ready to use.

What this module guarantees, in plain words:
- nobody gets paid access without actually paying;
- no double payment;
- impossible to send a fake "payment succeeded" message;
- subscriptions always up to date (cancellation, failed payment, refund, dispute);
- Radar anti-fraud enabled;
- protection against stolen-card testing.

Full example: `examples/stripe/` (Cloudflare Workers + D1, no dependencies). With the official SDK, the logic is the same.

Before starting: find **every** route that creates a payment, receives a webhook, or grants paid access.

---

## Protection 1 — Verify the payment server-side before delivering

**Look for**
- Access unlocked in the browser on arrival at the `success_url` page (e.g. `?success=true` → `isPremium = true`).
- Access granted from data sent by the client (`plan`, `paid`, `amount`).
- A webhook whose content is used without re-reading the object from Stripe.

**Fix**
- Access is granted **only** by the server, after **re-reading the Checkout session from Stripe** (`GET /v1/checkout/sessions/{id}`, with `expand[]=line_items`):
  - `status === "complete"`;
  - one-time payment: `payment_status === "paid"`; subscription: subscription status `active` or `trialing`;
  - the **price** and **quantity** match what was expected, and so does the **mode** (`payment` / `subscription`);
  - the email or customer ID matches the logged-in account.
- The success page only **displays** the state: it calls a server route that verifies (or waits for the webhook).
- For delayed payment methods (SEPA…): listen to `checkout.session.async_payment_succeeded` and `…_failed`.

## Protection 2 — Webhooks: verified signature, de-duplication, idempotency

**Look for**: a webhook without signature verification, the body re-read after `JSON.parse` (the signature is computed on the **raw body**), processing that can run twice, `POST` calls to Stripe without an idempotency key.

**Fix**
1. **HMAC signature**: verify the `Stripe-Signature` header on the **raw** body, with the `whsec_…` secret, constant-time comparison, and rejection if the timestamp is more than 5 minutes old. SDK: `stripe.webhooks.constructEvent(rawBody, sig, secret)` in Node, `constructEventAsync` on Workers/Deno/Edge. Without the SDK: see `examples/stripe/stripe.js`.
2. **Atomic de-duplication**: Stripe can deliver the same event several times, sometimes in parallel. Before processing, **claim** `event.id` atomically (unique primary key in the database, `INSERT … ON CONFLICT DO NOTHING`, Durable Object, transaction):
   - already `done` → answer `200` without redoing anything;
   - recent `processing` → answer `409` (Stripe will retry);
   - claimed → process, then mark `done`; on error, **release** the claim and answer `500` so Stripe retries.
   - A simple `get` then `put` in a non-transactional store (KV) is **not** atomic.
3. **Idempotency keys** on every `POST` to Stripe (session creation, refund…): a stable `Idempotency-Key` header for the same intent (e.g. `checkout:{account}:{price}:{10-minute window}`). A double click then returns the same session instead of creating two.
4. Answer fast (`2xx`); long processing goes to a queue.

**Verify**: locally, `stripe listen --forward-to localhost:PORT/webhook-path` then `stripe trigger checkout.session.completed`; replay the same event from the dashboard → no double access.

## Protection 3 — Subscriptions synced with access

**Fix**
- Listen at least to: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`. Add `charge.refunded` and `charge.dispute.created` to remove refunded or disputed access.
- On every event: **re-read the subscription from Stripe** and recompute access from its status (access if `active` or `trialing`; decide and document the `past_due` case).
- Store in the database: `stripeCustomerId`, `stripeSubscriptionId`, status, `cancel_at_period_end`, period end.
- Offer the **Stripe customer portal** (Billing Portal) to manage or cancel. In France, cancelling an online subscription must be possible online, simply (see module 04).
- Prevent double payment: if the account already has an active subscription, don't create a new session.

## Protection 4 — Radar (anti-fraud)

These are **Stripe dashboard** settings: the user does them. Put them in "Actions for you":
- Settings → Radar: check that the default rules are active.
- Block if the CVC is declined, and if the postal code is declined (built-in rules to enable depending on the account).
- If the account has **Radar for Fraud Teams**: velocity rules (number of attempts per card / IP / email).
- Enable 3D Secure when Stripe recommends it (the default behavior with Checkout and the Payment Element).
- In the code: send the customer email and useful `metadata`, never disable postal code collection without a reason.

## Protection 5 — Anti card testing

"Card testing" is a bot testing thousands of stolen cards on your form. Consequences: fees, disputes, suspended Stripe account.

**Fix**
- **Rate limit** on every payment route (e.g. 5 requests / minute / IP; module 03 for Cloudflare).
- Payment reserved for **logged-in users**, and only for **their own account** (the email comes from the session, not from the request body).
- **Prices recomputed server-side**: the client sends a product or plan identifier (`"monthly"`), never an amount. The server picks the `price_…` from its configuration. Price IDs live in environment variables, not in client code.
- No Payment Intent created before the user's explicit action; short expiry for Checkout sessions (`expires_at`, minimum 30 minutes).
- If attacks continue: a respectful CAPTCHA (Cloudflare Turnstile) on the payment button.

## General good practices

- Keys: `sk_test_` in development, `sk_live_` only in production, as a server-side **secret**. Consider a **restricted key** (`rk_…`) with only the permissions needed.
- Never a secret key in client code; only the publishable key `pk_…` can go there.
- One webhook endpoint per environment (test / production), each with its own `whsec_`.
- The displayed amount comes from the server (or the Price object), not from a constant duplicated in the front end.

## Stripe checklist

- [ ] Access granted only server-side, after re-reading the session from Stripe
- [ ] Price, quantity and mode checked
- [ ] Webhook signature verified on the raw body (5-minute tolerance)
- [ ] `event.id` claimed atomically, released on error
- [ ] Idempotency keys on `POST` calls
- [ ] Subscription, refund and dispute events handled
- [ ] Customer portal available
- [ ] Radar configured (user action)
- [ ] Rate limit on payment routes
- [ ] Payment reserved for logged-in accounts, for their own account
- [ ] Prices chosen server-side
