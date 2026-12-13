<div align="center">

# 🛡️ Blindage (English version)

**Secure and harden your site in a single command.**
Your AI audits the whole project, fixes what can be fixed, then gives you a clear report.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757)](#claude-code)
[![Cursor · Copilot · Codex](https://img.shields.io/badge/Cursor%20%C2%B7%20Copilot%20%C2%B7%20Codex-compatible-555)](#any-ai)
[![100 checks](https://img.shields.io/badge/checks-100-2ea44f)](skills/blindage/CHECKLIST.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**English** · [French version](https://github.com/max656128-star/blindage-fr)

</div>

---

You built your site with an AI. It works. But:

- your Stripe key may be in the code sent to the browser;
- anyone may be able to get the paid plan by opening `/thank-you?success=true`;
- your Google Analytics may start before the cookie banner;
- and your passwords may be hashed with a plain SHA-256.

**Blindage** gives your AI (Claude Code, Cursor, Copilot, Codex…) a complete method: **100 checks** in 8 modules, concrete fixes, proven example code and a report template. Security, payments, GDPR, but also **design, animations and copy**: your site becomes solid **and** beautiful. One command, it does the rest.

## ⚡ Getting started

### Claude Code

In Claude Code, type these two commands:

```
/plugin marketplace add max656128-star/blindage-en
/plugin install blindage@blindage-en
```

Then simply say: **"Harden my site"** (or type `/blindage:blindage`).

<details>
<summary>Without the plugin: manual install of the skill</summary>

```bash
git clone --depth 1 https://github.com/max656128-star/blindage-en.git
cp -r blindage-en/skills/blindage ~/.claude/skills/
```

On Windows (PowerShell): `Copy-Item -Recurse blindage-en\skills\blindage $HOME\.claude\skills\`

Then, in Claude Code: `/blindage`.
</details>

### Any AI

For Cursor, GitHub Copilot, Codex, Windsurf, Gemini CLI…: open your project, switch your AI to **agent mode**, and paste **this one prompt**:

```text
Run `npx --yes degit max656128-star/blindage-en/skills/blindage .blindage` at the project root,
then read `.blindage/SKILL.md` and apply it in full to this project.
At the end, give me the BLINDAGE-REPORT.md report.
```

No Node.js? Replace the first line with:
`git clone --depth 1 https://github.com/max656128-star/blindage-en.git .blindage-src` then copy `.blindage-src/skills/blindage` to `.blindage`.

To make your tool remember it (Cursor rule, Copilot `/blindage` prompt, `AGENTS.md`): see [`skills/blindage/integrations/`](skills/blindage/integrations/).

## 🔍 What Blindage checks

| Module | Points | Examples |
|---|---|---|
| [**1. Application security**](skills/blindage/modules/01-security.md) | 30 | secrets in the code and in the **git history** (then revocation), real authentication, hashed passwords, **limited password attempts**, **account and session expiry**, XSS, CSRF, SQL injection, admin routes, rate limiting, CORS, headers, session cookies, reset links, file uploads, debug mode, vulnerable dependencies, exposed files, suspicious activity log, **absurd values**, **promo codes**, **prompt injection (AI)**, **exposed database**, **14-test simulated attack** |
| [**2. Stripe payments**](skills/blindage/modules/02-stripe.md) | 6 | payment verified server-side, signed and de-duplicated webhooks, idempotency, synced subscriptions, Radar, anti card testing |
| [**3. Cloudflare**](skills/blindage/modules/03-cloudflare.md) | 10 | `_headers`, headers in the Worker, HTTPS, rate limiting, `wrangler secret`, `.assetsignore`, `run_worker_first`, TLS, WAF / Bot Fight Mode, observability |
| [**4. GDPR / France-EU**](skills/blindage/modules/04-gdpr.md) | 10 | real cookie consent, retention periods, right to erasure, privacy, terms of use/sale, cookies, refunds, legal notice, accessibility |
| [**5. Quality / UX**](skills/blindage/modules/05-ux.md) | 20 | dark mode, search, mobile menu, skip link, show password, collapsible FAQ, error messages, confirmations… |
| [**6. Create a site**](skills/blindage/modules/06-create-a-site.md) | guide | start a clean project, step by step |
| [**7. Design**](skills/blindage/modules/07-design.md) | 10 | a real visual personality, the end of the "made by an AI" look, spacing, colors, fonts |
| [**8. Animations**](skills/blindage/modules/08-animations.md) | 8 | smooth and useful movements, nothing jumping on load, mobile finishing touches |
| [**9. Copy**](skills/blindage/modules/09-copywriting.md) | 6 | natural text, without AI writing tics, a clear home page |

The full list, as checkboxes: [**CHECKLIST.md**](skills/blindage/CHECKLIST.md).

## 💡 Our advice for your site

### 💳 For payments, we recommend Stripe

**Why Stripe?**
- No monthly fee: you only pay a fee on each sale.
- The payment page is hosted by Stripe: card numbers **never** go through your site.
- Bank cards, Apple Pay, Google Pay and many other payment methods.
- Anti-fraud included (Radar).
- Subscriptions, invoices and customer portal ready to use.

**What Blindage sets up with Stripe:**
- ✅ **Nobody gets paid access without actually paying**: the server checks every payment directly with Stripe.
- ✅ **No double payment**: a double click or a message received twice only counts once.
- ✅ **Stripe messages verified**: signature checked, impossible to send a fake "payment succeeded".
- ✅ **Subscriptions always up to date**: cancellation, failed payment, refund or dispute remove access automatically.
- ✅ **Radar anti-fraud** enabled.
- ✅ **Protection against stolen cards**: payment reserved for logged-in accounts, limited number of attempts, price calculated by the server (never by the browser).

Details: [Stripe module](skills/blindage/modules/02-stripe.md) · Ready-to-use code: [Stripe example](skills/blindage/examples/stripe/)

### ☁️ For hosting, we recommend Cloudflare

**Why Cloudflare?**
- **Free**: the free plan is enough for most sites (pages and files served without limit, 100,000 requests per day for the server part).
- **Automatic HTTPS**: the padlock, without configuring anything.
- **Fast everywhere**: your site is copied to hundreds of cities around the world.
- **Protected against attacks**: DDoS protection included, without limit.
- **Deploy in one command**: `npx wrangler deploy`.
- Your own domain name, well-kept secrets and logs to see what's happening.

**The 10 settings Blindage sets up:**
1. Security headers on every page (`_headers` file)
2. The same headers on server responses (Worker)
3. Automatic redirect from `http://` to `https://`
4. Rate limit on login and payment
5. Secrets stored with `wrangler secret`, never in the code
6. Private files never published (`.assetsignore`)
7. `/api/` routes always go through the server (`run_worker_first`)
8. HTTPS required and minimum TLS version (in the dashboard)
9. Firewall (WAF) and bot blocking (Bot Fight Mode)
10. Logs enabled to monitor the site

Details: [Cloudflare module](skills/blindage/modules/03-cloudflare.md) · Ready-to-use files: [Cloudflare example](skills/blindage/examples/cloudflare/)

## ⚙️ How it works

```
 1. Prepare      → dedicated git branch, nothing is lost
 2. Inventory    → language, host, payments, forms, cookies…
 3. Modules      → for each point: look for · fix · verify · note
 4. Verification → build, tests, new secrets search
 5. Report       → BLINDAGE-REPORT.md + the "Actions for you" list
```

The rules the AI must follow:

- 🔒 **It never displays a secret**, and never types a password for you.
- ✋ **It asks before any irreversible action**: rewriting git history, deleting, deploying, upgrading to a major version.
- 🧾 **It invents nothing**: missing legal information becomes `[TO COMPLETE]`, not a fake company number.
- 🧪 **It doesn't break your site**: small changes, build and tests re-run after each module.

## 📄 The report

At the end, you get `BLINDAGE-REPORT.md` ([template](skills/blindage/templates/audit-report.md)):

```markdown
## In short
| Severity | Found | Fixed | For you to do |
| Critical |   2   |   2   |       1       |
| High     |   5   |   4   |       1       |

## Actions for you (in order)
1. [ ] Revoke the old Stripe key (it was in the git history)
2. [ ] Set the new one: npx wrangler secret put STRIPE_SECRET_KEY
3. [ ] Cloudflare → SSL/TLS → Edge Certificates → Always Use HTTPS
```

## 🧰 What the kit contains

```
skills/blindage/
├── SKILL.md                 ← the all-in-one prompt (entry point)
├── CHECKLIST.md             ← 100 checks to tick
├── modules/                 ← one file per topic (01 to 09)
├── templates/
│   ├── audit-report.md      ← template of the final report
│   └── legal/               ← legal notice, privacy, cookies, terms, refunds
├── examples/
│   ├── cloudflare/          ← wrangler.jsonc, worker.js, _headers, .assetsignore
│   ├── stripe/              ← payment + signed and de-duplicated webhook (Workers + D1, no dependencies)
│   └── cookie-consent/      ← compliant cookie banner, no dependencies
└── integrations/            ← Cursor, GitHub Copilot, AGENTS.md
```

You can also use a single module: "Apply only the Stripe module of Blindage".

## ⚠️ What Blindage is not

- **Not legal advice.** The GDPR modules and the legal templates cover common obligations in France and the EU; for a sensitive activity, consult a professional.
- **Not a penetration test.** It's a guided audit of the code and the configuration, done by your AI. It removes the most frequent mistakes; it doesn't replace a human audit for a critical project.
- **Not magic.** Some actions can only be done by you (revoking a key, enabling an option in a dashboard): the report gives them to you in order, one per line.

## 🏷️ Your badge

Has your site been through Blindage? Add this badge to your README:

[![Hardened with Blindage](https://img.shields.io/badge/hardened%20with-Blindage-2ea44f)](https://github.com/max656128-star/blindage-en)

```markdown
[![Hardened with Blindage](https://img.shields.io/badge/hardened%20with-Blindage-2ea44f)](https://github.com/max656128-star/blindage-en)
```

## ❓ Frequently asked questions

<details>
<summary><b>Does it work with my framework?</b></summary>

Yes: the modules describe **what** to look for and **how** to fix it, and the AI adapts to the project's language (Next.js, Astro, SvelteKit, Express, Django, Laravel, Rails, static HTML…). The code examples target Cloudflare Workers, but the principles are the same everywhere.
</details>

<details>
<summary><b>Is my code sent anywhere?</b></summary>

Blindage is just text files: no server, no telemetry. Your code is only read by the AI you already use.
</details>

<details>
<summary><b>Will it change my code without asking me?</b></summary>

The AI works on a dedicated git branch, fixes in small steps and **asks before any irreversible action**. Just want the diagnosis? Say "audit only, don't touch anything".
</details>

<details>
<summary><b>How long does it take?</b></summary>

From a few minutes for a small static site to an hour or more for an app with payments. You can run a single module at a time.
</details>

## 🤝 Contributing

Something missing? A rule has changed? Read [CONTRIBUTING.md](CONTRIBUTING.md): every check must be **concrete**, **verifiable** and **sourced**.

## 📜 License

[MIT](LICENSE) — use, modify, share freely.
