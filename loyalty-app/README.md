# LoyalLoop V3 — Big4 Digital Loyalty Platform (Node.js + Express + MySQL)

Production-adapted Node.js / Express + MySQL application preserving all LoyalLoop V3 frontend features, 40 starter templates (8 industries × 5 layouts), independent merchant branding/logos, QR enrollment & member web cards, stamps/points/visits tracking, staff scanner, analytics, campaigns, and Super Admin → Business Owner → Staff permissions with Big4 Digital black/charcoal/white/`#FF343B` styling.

## Production Security & Data Architecture
- **Verified Server-Side Auth (`server/auth.js`)**: Real email/password sign-in (`scrypt` salted hashes + `timingSafeEqual`), server-stored hashed session cookies (`HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS), CSRF token validation (`X-CSRF-Token` + same-origin checks), invitation tokens (`48h`), password reset tokens (`30m`), and sliding-window rate limits (`server/rateLimit.js`).
- **No Upstream Spoofable Headers**: `oai-authenticated-user-id` and `oai-authenticated-user-email` are stripped on every request.
- **No Hardcoded Passwords / Public Admin Signup**: Super Admin is bootstrapped once via CLI (`npm run bootstrap-admin`) or `POST /api/auth/bootstrap` with `ADMIN_BOOTSTRAP_SECRET` when zero super admins exist.
- **Normalized MySQL / SQLite Schema (`migrations/mysql/001_init.sql`)**: Relational tenant-scoped tables (`users`, `sessions`, `businesses`, `role_grants`, `auth_tokens`, `customers`, `loyalty_events`, `campaign_runs`, `audit_logs`).
- **Atomic Idempotent Checkout (`server/loyalty.js`)**: Every `earn`, `redeem`, `adjust`, and `join` uses a database transaction (`SELECT ... FOR UPDATE` on MySQL) with `UNIQUE(business_id, operation_id)` so concurrent purchases both succeed and network retries after dropped acknowledgements never double-credit or double-redeem.
- **Privacy & Retention**: Enrollment requires explicit consent (`consent_at`), rejects medical/patient notes on Clinic cards, and minimizes PII in Staff & Public card endpoints.
- **Honest Integration Status**: Web QR cards & scanner are live; Apple Wallet, Google Wallet, and automated subscription billing remain clearly marked unconfigured previews until approved.

## Local Verification (Node.js 22+ / 24+)
```sh
npm install
npm run build
npm run validate
npm test
npm run dev
```
> `npm run dev` runs strictly on `127.0.0.1:3000` with temporary in-memory fictional data and refuses `NODE_ENV=production`.

## Hostinger Business Web Hosting Staging Deployment (MySQL + Node.js)
1. **Create MySQL Database in Hostinger hPanel**:
   - Go to **Databases -> Management** -> create a dedicated staging MySQL database & user.
2. **Create Staging GitHub Repo**:
   - Push this `LoyalLoop/` folder as its own standalone GitHub repository (do not push into `big4digital.com` main website repo).
3. **Create Node.js Web App in Hostinger hPanel**:
   - Go to **Websites -> Add Website -> Web App -> Node.js**.
   - Import the separate `LoyalLoop` GitHub repository (`main` branch).
   - Select **Node.js 24** (or 22 LTS), Build command: `npm run build`, Start command: `npm start`.
   - Use Hostinger's temporary staging URL (`*.hostingersite.com`) first before connecting `loyalty.big4digital.com`.
4. **Configure Environment Variables in hPanel** (copy keys from `.env.example`):
   - Set `NODE_ENV=production`, `DATABASE_URL` (auto-provided by Hostinger Databases) OR `DB_DIALECT=mysql`, `DB_HOST=127.0.0.1` (not `localhost`!), `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `SESSION_SECRET`, `APP_ORIGIN`, `ADMIN_EMAIL`, `ADMIN_BOOTSTRAP_SECRET`, `STAGING_LOCKDOWN=true`, `STAGING_ACCESS_CODE`, `SEED_DEMO=true` (staging only).
5. **Run Migrations & Super Admin Bootstrap**:
   - `npm start` automatically runs `runMigrations(db)` on boot (or set Start Command to `npm run migrate && npm start`, or import `migrations/mysql/001_init.sql` in Hostinger phpMyAdmin). Then open `/admin` -> First-Time Setup with `ADMIN_BOOTSTRAP_SECRET` and remove `ADMIN_BOOTSTRAP_SECRET` from env vars afterwards.

## Backups, Restore & Rollback
- **Backup**: `npm run backup` writes a SHA-256 verified snapshot into `backups/` (or use Hostinger MySQL phpMyAdmin / automated daily backups).
- **Restore**: `npm run restore -- backups/loyalloop-backup-YYYY-MM-DD.json`.
- **Rollback**: Redeploy previous commit in Hostinger hPanel Web App Git history and restore the matching MySQL backup snapshot.
