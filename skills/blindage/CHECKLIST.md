# Blindage checklist

Every applicable line must end as **OK**, **Fixed**, **For you to do** or **Not applicable**. The details of each point are in the module indicated.

## 1. Application security — `modules/01-security.md`

- [ ] No secret in the code or in the client code (including `NEXT_PUBLIC_` / `VITE_` variables)
- [ ] `.env` ignored by git, `.env.example` present
- [ ] Environment variables validated at startup
- [ ] Git history scanned; leaked secrets revoked then replaced
- [ ] Authentication checked server-side on every private route (no IDOR)
- [ ] Firebase rules / Supabase RLS active (if used)
- [ ] Hashed passwords (Argon2id, scrypt, bcrypt or PBKDF2)
- [ ] `HttpOnly`, `Secure`, `SameSite` session cookies
- [ ] Reset links: random, hashed, expiring, single use
- [ ] Validation of every input server-side
- [ ] Parameterized SQL queries, no command execution with user input
- [ ] No HTML injection (XSS), CSP in place
- [ ] CSRF protection on actions that modify data
- [ ] Admin routes checked server-side
- [ ] Rate limit on login, sign-up, reset, forms, payment
- [ ] Password attempts limited per account (progressive temporary lock)
- [ ] Expiry of sessions (inactivity + maximum duration) and of inactive or temporary accounts
- [ ] Security headers on pages, files and API
- [ ] Restricted CORS
- [ ] HTTPS enforced, no mixed content
- [ ] File uploads: type, size, name and storage controlled
- [ ] Debug mode off in production, generic errors client-side
- [ ] Suspicious activity logged, without sensitive data
- [ ] No sensitive file served publicly
- [ ] Vulnerable dependencies fixed, unused packages removed
- [ ] Absurd values refused (negative quantity, price, amounts), total recomputed by the server
- [ ] Promo codes checked server-side, limited and not stackable
- [ ] Prompt injection blocked (if the site uses an AI)
- [ ] Database and storage unreachable without login
- [ ] Simulated attack (14 tests): everything is blocked

## 2. Stripe payments — `modules/02-stripe.md`

- [ ] Access granted only server-side, after verification with Stripe
- [ ] Webhook signature verified, events de-duplicated atomically
- [ ] Idempotency keys on creations
- [ ] Subscriptions, refunds and disputes synced with access
- [ ] Radar configured
- [ ] Anti card testing: rate limit, login required, server-side prices

## 3. Cloudflare — `modules/03-cloudflare.md`

- [ ] `_headers` (HSTS, nosniff, X-Frame-Options, Referrer-Policy)
- [ ] Headers on Worker responses too
- [ ] HTTP → HTTPS redirect
- [ ] Rate limiting on login and payment
- [ ] Secrets via `wrangler secret` only
- [ ] `.assetsignore`
- [ ] `run_worker_first` for `/api/*`
- [ ] Always Use HTTPS + TLS 1.2 minimum
- [ ] WAF + Bot Fight Mode
- [ ] Observability enabled

## 4. GDPR / France-EU — `modules/04-gdpr.md`

- [ ] Cookie banner with real consent
- [ ] Minimal collection
- [ ] Retention periods
- [ ] Right to erasure (account deletion)
- [ ] Privacy policy
- [ ] Cookie policy
- [ ] Legal notice
- [ ] Terms of use / sale
- [ ] Refund / withdrawal page
- [ ] Accessibility: alt, contrast, keyboard, labels

## 5. Quality / UX — `modules/05-ux.md`

- [ ] Dark mode
- [ ] Cookie banner
- [ ] Search
- [ ] Back to top button
- [ ] Mobile menu
- [ ] Loading animations
- [ ] Hover effects (and focus)
- [ ] Progress bar
- [ ] Copy buttons
- [ ] Printable version
- [ ] Sticky header
- [ ] Skip link to content
- [ ] Show password
- [ ] UTM tracking (with consent)
- [ ] Form sent confirmation
- [ ] Useful error messages
- [ ] Confirmation dialogs
- [ ] Last updated date
- [ ] Collapsible FAQ
- [ ] Floating contact button

## 6. Design — `modules/07-design.md`

- [ ] Direction defined (audience, impression, reference)
- [ ] "Made by an AI" signs removed
- [ ] Single spacing scale
- [ ] Short palette in variables, light and dark
- [ ] 2 fonts maximum, hosted locally, fixed size scale
- [ ] Varied layout, one main action per screen
- [ ] Consistent icons, real and optimized images
- [ ] Buttons with precise verbs
- [ ] Every element state present
- [ ] Every design value in CSS variables

## 7. Animations — `modules/08-animations.md`

- [ ] Every animation has a role (explain, confirm, make waiting easier)
- [ ] Durations under 400 ms, closing faster
- [ ] Right curves, never `linear` for a movement
- [ ] Only `transform` and `opacity`
- [ ] Interruptible animations
- [ ] `prefers-reduced-motion` respected
- [ ] No content jumping on load
- [ ] Mobile finishing touches (hover, tap, `dvh`, 16 px, 44 px)

## 8. Copy — `modules/09-copywriting.md`

- [ ] AI writing tics removed
- [ ] Precise facts instead of superlatives, nothing invented
- [ ] Short sentences, trade vocabulary, consistent formality
- [ ] Home page: clear headline, proof, main action
- [ ] Useful microcopy (buttons, errors, empty states, confirmations)
- [ ] Consistent tone across the whole site

## 9. Report

- [ ] `BLINDAGE-REPORT.md` filled in, without secrets
- [ ] "Actions for you" listed in order
- [ ] Build and tests re-run, results noted
