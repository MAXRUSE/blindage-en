# Module 04 — GDPR and France / EU compliance

Goal: the site respects visitors' privacy and French and European legal obligations.

> **Warning to repeat in the report**: this module helps spot and fix the most common gaps. It is **not** legal advice. For a risky activity (health, children, large volumes of data), the user should consult a professional.

**Absolute rule**: never invent legal information (name, address, company registration number, host, mediator, duration). Use `[TO COMPLETE: …]` and list these gaps in "Actions for you". The templates are in `templates/legal/`.

Risk: penalties from the CNIL (the French data protection authority) and the other European authorities, up to 20 million euros or 4% of annual worldwide turnover (whichever is higher).

---

## 1. Cookie banner with real consent

**Look for**: analytics or advertising scripts loaded directly (Google Analytics / `gtag`, Google Tag Manager, Meta Pixel, Hotjar, Clarity, TikTok, LinkedIn Insight, embedded YouTube videos, Google Fonts loaded from Google), cookies set on load, a banner without a "Reject" button.

**Rules (CNIL guidelines)**
- **No** non-essential cookie or tracker before consent.
- **Rejecting must be as easy as accepting**: a "Reject all" button at the same level and as visible as "Accept all".
- Choice per purpose (audience measurement, advertising, third-party content…).
- Closing the banner (cross) = rejection.
- The choice is kept; the CNIL recommends asking again after about **6 months**. Keep proof of consent (date, choice, banner version).
- A permanent "Manage cookies" link (often in the footer) to change one's mind just as easily.
- Exempt from consent: strictly necessary cookies (session, cart, security, remembering the cookie choice) and some audience measurement tools configured according to the CNIL's exemption conditions.

**Fix**
- If the project already has a solution (Tarteaucitron, Axeptio, Didomi, Cookiebot, Klaro…), check its configuration against the rules above.
- Otherwise: `examples/cookie-consent/` (no dependencies) blocks scripts until consent is given (`type="text/plain" data-consent="analytics"`).
- Replace YouTube embeds with `youtube-nocookie.com` or a clickable preview; host fonts locally.

## 2. Minimal collection

For each form: is every field **necessary**? Remove "just in case" fields (date of birth, phone, address… if useless). Required fields marked. No pre-ticked box for the newsletter or data sharing.

## 3. Retention period

**Look for**: data without an expiry date (inactive accounts, logs, contact messages, abandoned carts, Stripe events).

**Fix**
- Define a duration per category and write it in the privacy policy. Common benchmarks: prospects with no reply — 3 years after the last contact (CNIL recommendation); security logs — 6 to 12 months; inactive accounts — deletion or anonymization after an announced period, with a warning email; accounting records — 10 years (legal obligation in France, in restricted archive).
- Set up automatic deletion when it's simple (scheduled task, Cloudflare `Cron Trigger`, database TTL). Otherwise, note it in "Actions for you".

## 4. Right to erasure and other rights

**Fix**
- A simple way to **delete one's account** (button in the profile, with confirmation), which really erases or anonymizes the data (database, file storage, third-party tools such as email marketing). Keep only what a law requires to keep (invoices).
- A **contact** method for the other rights: access, rectification, portability (data export as JSON/CSV), objection, restriction. Answer within **one month**.
- Stripe subscription: deleting the account must also cancel the subscription.

## 5. Privacy policy

A page reachable from every page (footer) and from every form. Minimum content (GDPR articles 13-14): identity and contact of the data controller; DPO contact if there is one; purposes and legal basis of each processing; recipients and processors (host, Stripe, email marketing, analytics…); transfers outside the EU and safeguards; retention periods; people's rights and how to exercise them; right to lodge a complaint with the CNIL; whether fields are mandatory or not. Template: `templates/legal/privacy-policy.md`.

## 6. Cookie policy

List of cookies and trackers (name, provider, purpose, duration), how to change one's choice. Template: `templates/legal/cookie-policy.md`.

## 7. Legal notice (mandatory in France — LCEN, art. 6)

Publisher: name or company name, address, contact (email, phone), registration number (RCS / RNE / SIREN) and share capital for a company, VAT number if liable; publication director; **host**: name, address, phone. A non-professional individual can stay anonymous by giving the host's details, but must have given the host their identity. Template: `templates/legal/legal-notice.md`.

## 8. Terms of use / terms of sale

- **Terms of use**: rules for using the service, account, user content, liability, termination.
- **Terms of sale**, if selling to consumers: prices including VAT, characteristics, payment, delivery or access, right of withdrawal, legal guarantees, **consumer mediator** (mandatory in France for B2C), applicable law.
- Explicit acceptance at sign-up or purchase (unticked box or a clear notice next to the button).
- Template: `templates/legal/terms.md`.

## 9. Refund / withdrawal page

- Distance selling to a consumer: **14-day right of withdrawal** (French Consumer Code).
- Digital content supplied immediately (access to an app, download): the right can be lost **only** if the customer expressly agreed to immediate performance **and** acknowledged losing their right — this requires a box or explicit notice **before** payment, plus a written confirmation (email).
- Subscriptions: simple online cancellation ("cancellation in three clicks", mandatory in France since June 1, 2023 for contracts concluded online with consumers).
- State how to request a refund, the time frame and the refund method. Template: `templates/legal/refunds.md`.

## 10. Accessibility

- Images: descriptive `alt` attribute; `alt=""` for decorative images.
- WCAG AA contrast: **4.5:1** for normal text, **3:1** for large text and interface elements. Check the main colors (text, buttons, links, placeholders).
- Forms: every field has a `<label>`; errors announced (`aria-describedby`, `aria-live`).
- Full keyboard navigation, visible focus, skip link (module 05), `lang` on `<html>`, hierarchical headings (single `h1`).
- Respect `prefers-reduced-motion`.
- Legal context: the **European Accessibility Act** applies since June 28, 2025 to many online services sold to consumers (including e-commerce), with an exemption for service micro-enterprises. In France, the standard is the **RGAA**. Mention it in the report without concluding on the user's behalf.

---

## GDPR checklist

- [ ] No non-essential tracker before consent
- [ ] "Reject all" as easy as "Accept all", "Manage cookies" link
- [ ] Forms reduced to what's necessary, no pre-ticked box
- [ ] Retention periods defined (and applied if possible)
- [ ] Working account deletion (and subscription cancellation)
- [ ] Complete privacy policy
- [ ] Cookie policy
- [ ] Legal notice
- [ ] Terms of use / sale with explicit acceptance
- [ ] Refund / withdrawal page, online cancellation
- [ ] Alt texts, AA contrast, keyboard, labels
- [ ] All missing information listed in "Actions for you"
