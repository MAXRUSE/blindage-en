# Module 06 — Create a site the right way, from the start

For an empty project, or when the user asks "help me create my site". Move **one step at a time** and wait for the user's approval between each step.

---

## Step 1 — Define the need (3 questions)

Ask these questions, one at a time:
1. What is the site for? (showcase, blog, shop, app with accounts)
2. Are user accounts needed? Payments?
3. Do you already have a domain name?

## Step 2 — Choose the simplest stack that is enough

| Need | Simple choice |
|---|---|
| Showcase, portfolio, landing page | Static HTML/CSS/JS, or Astro |
| Blog, documentation | Astro, or a static generator (Hugo, Eleventy) |
| App with accounts and data | A full framework (Next.js, SvelteKit, Nuxt, Django, Laravel) + a proven auth |
| Payments | Stripe Checkout (page hosted by Stripe: fewer risks than handling the card yourself) |

Hosting: Blindage recommends **Cloudflare** (free plan that is enough for most sites, automatic HTTPS, global network, DDoS protection included; see `modules/03-cloudflare.md`). Netlify or Vercel are also possible.

Payments: Blindage recommends **Stripe** (see `modules/02-stripe.md`).

Explain your choice in one sentence and wait for approval.

## Step 3 — Prepare the repository

1. `git init`.
2. `.gitignore` **before the first commit**: `node_modules/`, `.env`, `.env.*`, `!.env.example`, `.dev.vars`, `dist/`, `.DS_Store`, `*.log`.
3. `.env.example` with the variable names, without values.
4. `README.md`: how to run the project locally, how to deploy.
5. First commit.

## Step 4 — Basic structure

- `<html lang="en">` (the site's language), `<meta charset>`, `<meta name="viewport">`, `<title>` and `<meta name="description">` per page, favicon.
- Pages: home, contact, **legal notice**, **privacy policy**; plus **terms of use/sale**, **refunds** and **cookie policy** as needed (templates in `templates/legal/`, to be completed by the user).
- A footer with the legal links and "Manage cookies" if the site uses trackers.
- Clean 404 and 500 pages.
- Design: follow `modules/07-design.md` (direction, palette, fonts), `modules/08-animations.md`, and `modules/09-copywriting.md` for the text.

## Step 5 — Security from day 1

- Secrets only in server environment variables.
- Security headers (module 03 §1 for Cloudflare, or the host's configuration).
- Contact form: server validation, rate limit, anti-spam protection (honeypot field or Turnstile).
- No tracker without consent (module 04).

## Step 6 — Going live

1. Deploy to the host's free address and test.
2. Connect the domain name; check HTTPS.
3. Test on mobile, with the keyboard, and with Lighthouse.

## Step 7 — Run Blindage

Once the site is in place, go back to `SKILL.md` from step 0 for a full audit.
