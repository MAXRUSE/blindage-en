# Cloudflare Workers example

The "in the code" settings of [module 03](../../modules/03-cloudflare.md).

| File | Where to put it | Role |
|---|---|---|
| `wrangler.jsonc` | project root | `run_worker_first`, rate limits, observability, non-secret `vars` |
| `worker.js` | where `main` points | HTTPS, rate limit, headers, Stripe routes |
| `_headers` | root of the assets folder | headers for static files |
| `.assetsignore` | root of the assets folder | files never to publish |

The **dashboard** settings (Always Use HTTPS, TLS 1.2, WAF, Bot Fight Mode) are described in module 03.
