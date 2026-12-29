CREATE TABLE IF NOT EXISTS schema_migrations (
  version VARCHAR(64) NOT NULL PRIMARY KEY,
  applied_at VARCHAR(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  email VARCHAR(190) NOT NULL,
  name VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  is_super_admin TINYINT(1) NOT NULL DEFAULT 0,
  status VARCHAR(24) NOT NULL DEFAULT 'active',
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  token_hash VARCHAR(64) NOT NULL PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  csrf_token VARCHAR(64) NOT NULL,
  expires_at VARCHAR(40) NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  KEY idx_sessions_user (user_id),
  KEY idx_sessions_exp (expires_at),
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS businesses (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  template VARCHAR(32) NOT NULL,
  category VARCHAR(60) NOT NULL,
  design_style VARCHAR(32) NOT NULL DEFAULT 'classic',
  plan VARCHAR(24) NOT NULL DEFAULT 'Starter',
  status VARCHAR(24) NOT NULL DEFAULT 'active',
  program VARCHAR(100) NOT NULL,
  symbol VARCHAR(16) NOT NULL DEFAULT '★',
  color VARCHAR(16) NOT NULL DEFAULT '#234c45',
  accent VARCHAR(16) NOT NULL DEFAULT '#eebb86',
  logo MEDIUMTEXT NULL,
  location VARCHAR(100) NOT NULL DEFAULT 'Lahore',
  branches INT NOT NULL DEFAULT 1,
  mode VARCHAR(20) NOT NULL DEFAULT 'stamps',
  unit VARCHAR(20) NOT NULL DEFAULT 'stamps',
  threshold_val INT NOT NULL DEFAULT 8,
  reward VARCHAR(120) NOT NULL,
  campaigns_json TEXT NOT NULL,
  retention_days INT NOT NULL DEFAULT 365,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS role_grants (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  business_id VARCHAR(36) NOT NULL,
  email VARCHAR(190) NOT NULL,
  role VARCHAR(24) NOT NULL,
  created_by VARCHAR(36) NULL,
  created_at VARCHAR(40) NOT NULL,
  UNIQUE KEY uq_role_grant (business_id, email, role),
  KEY idx_role_email (email),
  CONSTRAINT fk_roles_biz FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS auth_tokens (
  token_hash VARCHAR(64) NOT NULL PRIMARY KEY,
  kind VARCHAR(20) NOT NULL,
  email VARCHAR(190) NOT NULL,
  user_id VARCHAR(36) NULL,
  business_id VARCHAR(36) NULL,
  role VARCHAR(24) NULL,
  expires_at VARCHAR(40) NOT NULL,
  used_at VARCHAR(40) NULL,
  created_at VARCHAR(40) NOT NULL,
  KEY idx_tokens_email (email),
  KEY idx_tokens_exp (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS customers (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  business_id VARCHAR(36) NOT NULL,
  name VARCHAR(100) NOT NULL,
  contact VARCHAR(120) NOT NULL,
  contact_lower VARCHAR(120) NOT NULL,
  code VARCHAR(40) NOT NULL,
  balance INT NOT NULL DEFAULT 0,
  visits INT NOT NULL DEFAULT 0,
  birthday VARCHAR(16) NOT NULL DEFAULT '',
  referred_by VARCHAR(36) NOT NULL DEFAULT '',
  referral_awarded TINYINT(1) NOT NULL DEFAULT 0,
  birthday_year INT NOT NULL DEFAULT 0,
  consent_at VARCHAR(40) NOT NULL,
  joined_at VARCHAR(40) NOT NULL,
  last_visit_at VARCHAR(40) NOT NULL,
  UNIQUE KEY uq_customer_code (code),
  UNIQUE KEY uq_customer_biz_contact (business_id, contact_lower),
  KEY idx_customers_biz (business_id),
  CONSTRAINT fk_customers_biz FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS loyalty_events (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  business_id VARCHAR(36) NOT NULL,
  customer_id VARCHAR(36) NOT NULL,
  actor_user_id VARCHAR(36) NULL,
  operation_id VARCHAR(96) NOT NULL,
  kind VARCHAR(24) NOT NULL,
  amount INT NOT NULL DEFAULT 0,
  balance_after INT NOT NULL DEFAULT 0,
  note VARCHAR(255) NOT NULL DEFAULT '',
  created_at VARCHAR(40) NOT NULL,
  UNIQUE KEY uq_event_biz_op (business_id, operation_id),
  KEY idx_events_biz_time (business_id, created_at),
  KEY idx_events_cust (customer_id),
  CONSTRAINT fk_events_biz FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
  CONSTRAINT fk_events_cust FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS campaign_runs (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  business_id VARCHAR(36) NOT NULL,
  actor_user_id VARCHAR(36) NULL,
  inactive_count INT NOT NULL DEFAULT 0,
  birthday_count INT NOT NULL DEFAULT 0,
  ran_at VARCHAR(40) NOT NULL,
  KEY idx_camp_biz (business_id),
  CONSTRAINT fk_camp_biz FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_logs (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  business_id VARCHAR(36) NULL,
  actor_user_id VARCHAR(36) NULL,
  actor_email VARCHAR(190) NOT NULL DEFAULT '',
  action_type VARCHAR(48) NOT NULL,
  target_id VARCHAR(64) NOT NULL DEFAULT '',
  details_json TEXT NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  KEY idx_audit_biz (business_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
