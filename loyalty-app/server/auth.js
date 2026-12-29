import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import net from 'node:net';
import tls from 'node:tls';
import { HttpError, nowIso, uid } from './catalog.js';

export const SESSION_COOKIE = 'll_session';
export const STAGING_COOKIE = 'll_staging';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export function sha256Hex(val) {
  return createHash('sha256').update(String(val)).digest('hex');
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase().slice(0, 190);
}

export function validateStrongPassword(pw) {
  const s = String(pw || '');
  if (s.length < 10 || s.length > 128) {
    return 'Password must be between 10 and 128 characters.';
  }
  if (!/[a-zA-Z]/.test(s) || !/[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(s)) {
    return 'Password must include letters and at least one number or symbol.';
  }
  return null;
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password, storedHash) {
  const parts = String(storedHash || '').split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hexDigest] = parts;
  if (!salt || !hexDigest) return false;
  const expected = Buffer.from(hexDigest, 'hex');
  const actual = scryptSync(String(password), salt, 64);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export function parseCookies(req) {
  const raw = req.headers.cookie || '';
  const out = {};
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
  }
  return out;
}

export function isSecureRequest(req) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return Boolean(req.secure || proto === 'https' || process.env.NODE_ENV === 'production');
}

export function setCookie(res, req, name, value, maxAgeSeconds) {
  const secure = isSecureRequest(req) ? '; Secure' : '';
  const maxAge = typeof maxAgeSeconds === 'number' ? `; Max-Age=${maxAgeSeconds}` : '';
  const line = `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax${maxAge}${secure}`;
  res.append('Set-Cookie', line);
}

export function clearCookie(res, req, name) {
  const secure = isSecureRequest(req) ? '; Secure' : '';
  res.append('Set-Cookie', `${name}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
}

export async function createSession(db, userId) {
  const rawToken = randomBytes(32).toString('hex');
  const csrfToken = randomBytes(24).toString('hex');
  const tokenHash = sha256Hex(rawToken);
  const created = nowIso();
  const expires = new Date(Date.now() + SESSION_TTL_MS).toISOString();

  await db.execute(
    'INSERT INTO sessions (token_hash, user_id, csrf_token, expires_at, created_at) VALUES (?, ?, ?, ?, ?)',
    [tokenHash, userId, csrfToken, expires, created]
  );
  return { rawToken, csrfToken, expiresAt: expires };
}

export async function resolveSession(db, req) {
  const cookies = parseCookies(req);
  const raw = cookies[SESSION_COOKIE];
  if (!raw) return null;
  const tokenHash = sha256Hex(raw);
  const row = await db.queryOne(
    `SELECT s.token_hash, s.user_id, s.csrf_token, s.expires_at,
            u.email, u.name, u.is_super_admin, u.status
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ?`,
    [tokenHash]
  );
  if (!row) return null;
  if (row.status !== 'active' || new Date(row.expires_at).getTime() <= Date.now()) {
    await db.execute('DELETE FROM sessions WHERE token_hash = ?', [tokenHash]);
    return null;
  }
  return {
    tokenHash: row.token_hash,
    userId: row.user_id,
    email: row.email,
    name: row.name,
    isSuperAdmin: Number(row.is_super_admin) === 1,
    csrfToken: row.csrf_token
  };
}

export async function deleteSession(db, req) {
  const cookies = parseCookies(req);
  const raw = cookies[SESSION_COOKIE];
  if (!raw) return;
  await db.execute('DELETE FROM sessions WHERE token_hash = ?', [sha256Hex(raw)]);
}

export function assertCsrf(req, session) {
  const headerToken = String(req.headers['x-csrf-token'] || '');
  if (!session || !headerToken || headerToken.length !== session.csrfToken.length) {
    throw new HttpError(403, 'Invalid or missing CSRF token. Reload and sign in again.');
  }
  if (!timingSafeEqual(Buffer.from(headerToken), Buffer.from(session.csrfToken))) {
    throw new HttpError(403, 'Invalid CSRF token.');
  }
}

export async function createAuthToken(db, { kind, email, userId = null, businessId = null, role = null, ttlMinutes = 30 }) {
  const rawToken = randomBytes(24).toString('hex');
  const tokenHash = sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + ttlMinutes * 60000).toISOString();
  await db.execute(
    `INSERT INTO auth_tokens (token_hash, kind, email, user_id, business_id, role, expires_at, used_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?)`,
    [tokenHash, kind, normalizeEmail(email), userId, businessId, role, expiresAt, nowIso()]
  );
  return { rawToken, expiresAt };
}

export async function consumeAuthToken(db, rawToken, expectedKind) {
  const tokenHash = sha256Hex(rawToken);
  return db.withTransaction(async (tx) => {
    const row = await tx.queryOneForUpdate('SELECT * FROM auth_tokens WHERE token_hash = ?', [tokenHash]);
    if (!row || row.kind !== expectedKind || row.used_at) {
      throw new HttpError(400, 'Invalid or already used verification link.');
    }
    if (new Date(row.expires_at).getTime() <= Date.now()) {
      throw new HttpError(400, 'This link has expired. Request a new one.');
    }
    await tx.execute('UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?', [nowIso(), tokenHash]);
    return row;
  });
}

export async function bootstrapSuperAdmin(db, { email, password, name = 'Platform Owner' }) {
  const cleanEmail = normalizeEmail(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new HttpError(400, 'Enter a valid admin email address.');
  }
  const pwErr = validateStrongPassword(password);
  if (pwErr) throw new HttpError(400, pwErr);

  return db.withTransaction(async (tx) => {
    const existingAdmin = await tx.queryOne('SELECT id, email FROM users WHERE is_super_admin = 1 LIMIT 1');
    if (existingAdmin) {
      throw new HttpError(403, 'Super Admin already exists. Public bootstrap is locked.');
    }
    const existingUser = await tx.queryOne('SELECT id FROM users WHERE email = ?', [cleanEmail]);
    const ts = nowIso();
    const hash = hashPassword(password);
    if (existingUser) {
      await tx.execute(
        'UPDATE users SET password_hash = ?, is_super_admin = 1, status = ?, updated_at = ? WHERE id = ?',
        [hash, 'active', ts, existingUser.id]
      );
      return { userId: existingUser.id, email: cleanEmail };
    }
    const userId = uid();
    await tx.execute(
      `INSERT INTO users (id, email, name, password_hash, is_super_admin, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, 1, 'active', ?, ?)`,
      [userId, cleanEmail, String(name || 'Platform Owner').slice(0, 100), hash, ts, ts]
    );
    return { userId, email: cleanEmail };
  });
}

export async function sendMailIfConfigured(env, { to, subject, text }) {
  const host = String(env.SMTP_HOST || '').trim();
  const user = String(env.SMTP_USER || '').trim();
  const pass = String(env.SMTP_PASS || '').trim();
  const port = Number(env.SMTP_PORT || 465);
  const from = String(env.SMTP_FROM || user).trim();
  if (!host || !user || !pass || !from) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  return new Promise((resolve) => {
    const useTls = port === 465;
    const sock = useTls
      ? tls.connect({ host, port, rejectUnauthorized: false })
      : net.connect({ host, port });
    let step = 0;
    let buf = '';
    const done = (ok, err = '') => {
      try { sock.destroy(); } catch {}
      resolve({ sent: ok, reason: err });
    };
    const timer = setTimeout(() => done(false, 'SMTP_TIMEOUT'), 10000);
    const send = (line) => sock.write(line + '\r\n');

    sock.on('error', (e) => { clearTimeout(timer); done(false, e.message); });
    sock.on('data', (chunk) => {
      buf += chunk.toString('utf8');
      if (!/^\d{3} /m.test(buf)) return;
      const lines = buf.trim().split(/\r?\n/);
      const last = lines[lines.length - 1];
      if (!/^\d{3} /.test(last)) return;
      const code = Number(last.slice(0, 3));
      buf = '';

      if (step === 0 && code === 220) { step = 1; send('EHLO big4digital.com'); }
      else if (step === 1 && code === 250) { step = 2; send('AUTH LOGIN'); }
      else if (step === 2 && code === 334) { step = 3; send(Buffer.from(user).toString('base64')); }
      else if (step === 3 && code === 334) { step = 4; send(Buffer.from(pass).toString('base64')); }
      else if (step === 4 && code === 235) { step = 5; send(`MAIL FROM:<${from}>`); }
      else if (step === 5 && (code === 250 || code === 251)) { step = 6; send(`RCPT TO:<${to}>`); }
      else if (step === 6 && (code === 250 || code === 251)) { step = 7; send('DATA'); }
      else if (step === 7 && code === 354) {
        step = 8;
        const msg = [
          `From: Big4 Digital LoyalLoop <${from}>`,
          `To: <${to}>`,
          `Subject: ${subject}`,
          'MIME-Version: 1.0',
          'Content-Type: text/plain; charset=UTF-8',
          'Content-Transfer-Encoding: base64',
          '',
          Buffer.from(text, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
          '.'
        ].join('\r\n');
        send(msg);
      } else if (step === 8 && code === 250) {
        clearTimeout(timer);
        send('QUIT');
        done(true);
      } else {
        clearTimeout(timer);
        done(false, last);
      }
    });
  });
}
