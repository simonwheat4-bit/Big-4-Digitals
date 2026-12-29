CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  is_super_admin INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  csrf_token TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS businesses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  template TEXT NOT NULL,
  category TEXT NOT NULL,
  design_style TEXT NOT NULL DEFAULT 'classic',
  plan TEXT NOT NULL DEFAULT 'Starter',
  status TEXT NOT NULL DEFAULT 'active',
  program TEXT NOT NULL,
  symbol TEXT NOT NULL DEFAULT '★',
  color TEXT NOT NULL DEFAULT '#234c45',
  accent TEXT NOT NULL DEFAULT '#eebb86',
  logo TEXT,
  location TEXT NOT NULL DEFAULT 'Lahore',
  branches INTEGER NOT NULL DEFAULT 1,
  mode TEXT NOT NULL DEFAULT 'stamps',
  unit TEXT NOT NULL DEFAULT 'stamps',
  threshold_val INTEGER NOT NULL DEFAULT 8,
  reward TEXT NOT NULL,
  campaigns_json TEXT NOT NULL,
  retention_days INTEGER NOT NULL DEFAULT 365,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS role_grants (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(business_id, email, role),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS auth_tokens (
  token_hash TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  email TEXT NOT NULL,
  user_id TEXT,
  business_id TEXT,
  role TEXT,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  contact_lower TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  balance INTEGER NOT NULL DEFAULT 0,
  visits INTEGER NOT NULL DEFAULT 0,
  birthday TEXT NOT NULL DEFAULT '',
  referred_by TEXT NOT NULL DEFAULT '',
  referral_awarded INTEGER NOT NULL DEFAULT 0,
  birthday_year INTEGER NOT NULL DEFAULT 0,
  consent_at TEXT NOT NULL,
  joined_at TEXT NOT NULL,
  last_visit_at TEXT NOT NULL,
  UNIQUE(business_id, contact_lower),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS loyalty_events (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  customer_id TEXT NOT NULL,
  actor_user_id TEXT,
  operation_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  amount INTEGER NOT NULL DEFAULT 0,
  balance_after INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  UNIQUE(business_id, operation_id),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS campaign_runs (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  actor_user_id TEXT,
  inactive_count INTEGER NOT NULL DEFAULT 0,
  birthday_count INTEGER NOT NULL DEFAULT 0,
  ran_at TEXT NOT NULL,
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  business_id TEXT,
  actor_user_id TEXT,
  actor_email TEXT NOT NULL DEFAULT '',
  action_type TEXT NOT NULL,
  target_id TEXT NOT NULL DEFAULT '',
  details_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);
