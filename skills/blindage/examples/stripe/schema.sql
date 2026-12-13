-- Blindage — minimal D1 schema for examples/stripe/stripe.js
-- Apply: npx wrangler d1 execute DATABASE_NAME --remote --file=schema.sql

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  plan TEXT,                         -- 'monthly' | 'lifetime' | NULL
  has_access INTEGER NOT NULL DEFAULT 0,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  subscription_status TEXT,
  current_period_end INTEGER
);
CREATE INDEX IF NOT EXISTS users_stripe_customer ON users (stripe_customer_id);

-- Webhook de-duplication: the primary key makes the claim atomic.
CREATE TABLE IF NOT EXISTS stripe_events (
  id TEXT PRIMARY KEY,               -- event.id Stripe (evt_…)
  status TEXT NOT NULL,              -- 'processing' | 'done'
  updated_at INTEGER NOT NULL
);
-- Recommended cleanup (Cron Trigger): Stripe no longer resends an event after 3 days.
-- DELETE FROM stripe_events WHERE status = 'done' AND updated_at < (strftime('%s','now') - 30*86400) * 1000;
