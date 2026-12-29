import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { timingSafeEqual } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

import { HttpError, nowIso, uid } from './catalog.js';
import {
  SESSION_COOKIE,
  STAGING_COOKIE,
  assertCsrf,
  bootstrapSuperAdmin,
  clearCookie,
  consumeAuthToken,
  createAuthToken,
  createSession,
  deleteSession,
  hashPassword,
  normalizeEmail,
  parseCookies,
  resolveSession,
  sendMailIfConfigured,
  setCookie,
  sha256Hex,
  validateStrongPassword,
  verifyPassword
} from './auth.js';
import { createRateLimiter } from './rateLimit.js';
import {
  renderHtmlWithSeo,
  renderRobotsTxt,
  renderSitemapXml,
  resolveRouteSeo
} from './seo.js';
import {
  DESIGN_STYLES,
  TEMPLATES,
  buildScopedState,
  executeAction,
  loadActor,
  publicLookup
} from './loyalty.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const require = createRequire(import.meta.url);
const QRCode = require(resolve(ROOT, 'worker/qr/index.js'));

function readBundleAssets() {
  const html = readFileSync(resolve(ROOT, 'worker/app.html'), 'utf8');
  const css = readFileSync(resolve(ROOT, 'worker/style.css'), 'utf8');
  const marketing = readFileSync(resolve(ROOT, 'worker/marketing.js'), 'utf8');
  const client = readFileSync(resolve(ROOT, 'worker/client.js'), 'utf8');
  return { html, css, appJs: marketing + '\n' + client };
}

function sameOriginAllowed(req, appOrigin) {
  const origin = String(req.headers.origin || '').trim();
  if (!origin) return true;
  const host = String(req.headers.host || '').trim();
  if (host && (origin === `https://${host}` || origin === `http://${host}`)) return true;
  if (appOrigin && origin === appOrigin.replace(/\/$/, '')) return true;
  return false;
}

function stagingGateHtml(hasAccessCode) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LoyalLoop Staging — Private Access</title><link rel="stylesheet" href="/style.css"></head><body><div class="marketing"><div class="loading portal-error"><div class="brand-mark">L</div><h2>Private Staging Preview</h2><p>This staging environment is restricted until launch approval.</p>${
    hasAccessCode
      ? '<form id="sg" style="width:min(340px,92vw);display:grid;gap:10px;margin-top:10px"><input id="sc" type="password" placeholder="Enter staging access code" required><button class="btn" type="submit">Unlock Staging Preview</button></form><script>document.getElementById("sg").addEventListener("submit",async e=>{e.preventDefault();const r=await fetch("/api/auth/staging-unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:document.getElementById("sc").value})});if(r.ok)location.reload();else alert("Invalid staging access code");});</script>'
      : ''
  }<a class="btn secondary" href="/business">Sign in to Business / Admin Portal</a></div></div></body></html>`;
}

export function createApp(db, options = {}) {
  const env = options.env || process.env;
  const appOrigin = String(env.APP_ORIGIN || '').trim();
  const stagingLockdown = String(env.STAGING_LOCKDOWN || '').toLowerCase() === 'true';
  const stagingCode = String(env.STAGING_ACCESS_CODE || '').trim();
  const devAutoAdmin = Boolean(options.devAutoAdmin && env.NODE_ENV !== 'production');
  const assets = readBundleAssets();

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Security headers + strip spoofable upstream prototype headers unconditionally
  app.use((req, res, next) => {
    delete req.headers['oai-authenticated-user-id'];
    delete req.headers['oai-authenticated-user-email'];
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Permissions-Policy', 'camera=(self)');
    if (req.secure || String(req.headers['x-forwarded-proto'] || '').includes('https')) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use(express.json({
    limit: '300kb',
    verify: (req, _res, buf) => {
      req.rawLength = buf.length;
    }
  }));

  const authLimiter = createRateLimiter({ windowMs: 60000, max: Number(options.authRateLimit || 15) });
  const publicLimiter = createRateLimiter({ windowMs: 60000, max: Number(options.publicRateLimit || 90) });
  const actionLimiter = createRateLimiter({ windowMs: 60000, max: Number(options.actionRateLimit || 120) });

  async function resolveRequestAuth(req) {
    const session = await resolveSession(db, req);
    if (session) return { session, actor: await loadActor(db, session) };
    if (devAutoAdmin) {
      const email = normalizeEmail(env.ADMIN_EMAIL || 'admin@example.test');
      return {
        session: { userId: 'dev-admin', email, name: 'Demo Admin', isSuperAdmin: true, csrfToken: 'dev-csrf-token' },
        actor: { userId: 'dev-admin', email, name: 'Demo Admin', admin: true, grants: [] }
      };
    }
    return { session: null, actor: null };
  }

  function hasStagingBypass(req, session) {
    if (!stagingLockdown) return true;
    if (session) return true;
    if (!stagingCode) return false;
    const cookies = parseCookies(req);
    const val = String(cookies[STAGING_COOKIE] || '');
    const expected = sha256Hex(`staging:${stagingCode}`);
    return val.length === expected.length && timingSafeEqual(Buffer.from(val), Buffer.from(expected));
  }

  // Health endpoint
  app.get('/api/health', async (_req, res) => {
    try {
      await db.ping();
      const adminRow = await db.queryOne('SELECT COUNT(*) AS cnt FROM users WHERE is_super_admin = 1');
      res.json({
        ok: true,
        dialect: db.dialect,
        bootstrapped: Number(adminRow?.cnt || 0) > 0,
        stagingLockdown
      });
    } catch {
      res.status(503).json({ ok: false, error: 'Database unavailable' });
    }
  });

  // Static bundle assets
  app.get('/app.js', (_req, res) => {
    const code = devAutoAdmin ? assets.appJs : readBundleAssets().appJs;
    res.type('application/javascript; charset=utf-8').setHeader('Cache-Control', 'no-cache').send(code);
  });

  app.get('/style.css', (_req, res) => {
    const css = devAutoAdmin ? assets.css : readBundleAssets().css;
    res.type('text/css; charset=utf-8').setHeader('Cache-Control', 'no-cache').send(css);
  });

  app.get('/api/qr', publicLimiter, (req, res) => {
    const val = String(req.query.value || '');
    if (!val || val.length > 500) {
      res.status(400).send('Invalid QR value');
      return;
    }
    const q = new QRCode(-1, 1);
    q.addData(val);
    q.make();
    const n = q.getModuleCount();
    const paths = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (q.isDark(y, x)) paths.push(`M${x + 4} ${y + 4}h1v1h-1z`);
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#101b26" d="${paths.join('')}"/></svg>`;
    res.type('image/svg+xml').setHeader('Cache-Control', 'private, max-age=300').send(svg);
  });

  // Authentication Endpoints
  app.get('/api/auth/me', async (req, res) => {
    const { session, actor } = await resolveRequestAuth(req);
    const adminRow = await db.queryOne('SELECT COUNT(*) AS cnt FROM users WHERE is_super_admin = 1');
    const bootstrapped = Number(adminRow?.cnt || 0) > 0;
    if (!session || !actor) {
      res.json({ authenticated: false, bootstrapped, stagingLockdown });
      return;
    }
    res.json({
      authenticated: true,
      bootstrapped,
      csrfToken: session.csrfToken,
      user: {
        id: actor.userId,
        email: actor.email,
        name: actor.name,
        admin: actor.admin,
        roles: actor.grants.map((g) => ({ businessId: g.businessId, role: g.role }))
      }
    });
  });

  app.post('/api/auth/staging-unlock', authLimiter, (req, res) => {
    if (!stagingCode) {
      res.status(403).json({ error: 'Staging access code is not enabled. Please sign in with your account.' });
      return;
    }
    const provided = String(req.body?.code || '');
    const a = Buffer.from(provided);
    const b = Buffer.from(stagingCode);
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      res.status(401).json({ error: 'Invalid staging access code.' });
      return;
    }
    setCookie(res, req, STAGING_COOKIE, sha256Hex(`staging:${stagingCode}`), 60 * 60 * 24);
    res.json({ ok: true });
  });

  app.post('/api/auth/bootstrap', authLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const expectedSecret = String(env.ADMIN_BOOTSTRAP_SECRET || '').trim();
      const providedSecret = String(req.body?.secret || '').trim();
      if (!expectedSecret || expectedSecret.length < 16) {
        throw new HttpError(403, 'Super Admin web bootstrap is disabled until ADMIN_BOOTSTRAP_SECRET is configured.');
      }
      const a = Buffer.from(providedSecret);
      const b = Buffer.from(expectedSecret);
      if (a.length !== b.length || !timingSafeEqual(a, b)) {
        throw new HttpError(403, 'Invalid bootstrap secret.');
      }
      const created = await bootstrapSuperAdmin(db, {
        email: req.body?.email || env.ADMIN_EMAIL,
        password: req.body?.password,
        name: req.body?.name || 'Platform Owner'
      });
      const sess = await createSession(db, created.userId);
      setCookie(res, req, SESSION_COOKIE, sess.rawToken, 60 * 60 * 12);
      res.json({ ok: true, email: created.email, csrfToken: sess.csrfToken });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/login', authLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const email = normalizeEmail(req.body?.email);
      const password = String(req.body?.password || '');
      if (!email || !password) throw new HttpError(400, 'Email and password are required.');

      const user = await db.queryOne('SELECT * FROM users WHERE email = ?', [email]);
      if (!user || user.status !== 'active' || !verifyPassword(password, user.password_hash)) {
        throw new HttpError(401, 'Invalid email or password.');
      }
      const sess = await createSession(db, user.id);
      setCookie(res, req, SESSION_COOKIE, sess.rawToken, 60 * 60 * 12);
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        csrfToken: sess.csrfToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          admin: Number(user.is_super_admin) === 1
        }
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/logout', async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const { session } = await resolveRequestAuth(req);
      if (session && !devAutoAdmin) {
        assertCsrf(req, session);
      }
      await deleteSession(db, req);
      clearCookie(res, req, SESSION_COOKIE);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/accept-invite', authLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const token = String(req.body?.token || '').trim();
      const name = String(req.body?.name || '').trim().slice(0, 100);
      const password = String(req.body?.password || '');
      if (!token) throw new HttpError(400, 'Invitation token is required.');
      const pwErr = validateStrongPassword(password);
      if (pwErr) throw new HttpError(400, pwErr);

      const tok = await consumeAuthToken(db, token, 'invite');
      const hash = hashPassword(password);
      const ts = nowIso();
      let userId;

      await db.withTransaction(async (tx) => {
        const existing = await tx.queryOne('SELECT id FROM users WHERE email = ?', [tok.email]);
        if (existing) {
          userId = existing.id;
          await tx.execute('UPDATE users SET name = ?, password_hash = ?, status = ?, updated_at = ? WHERE id = ?', [
            name || tok.email.split('@')[0], hash, 'active', ts, userId
          ]);
        } else {
          userId = uid();
          await tx.execute(
            'INSERT INTO users (id, email, name, password_hash, is_super_admin, status, created_at, updated_at) VALUES (?, ?, ?, ?, 0, ?, ?, ?)',
            [userId, tok.email, name || tok.email.split('@')[0], hash, 'active', ts, ts]
          );
        }
      });

      const sess = await createSession(db, userId);
      setCookie(res, req, SESSION_COOKIE, sess.rawToken, 60 * 60 * 12);
      res.json({ ok: true, email: tok.email, csrfToken: sess.csrfToken });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/forgot', authLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const email = normalizeEmail(req.body?.email);
      if (!email) throw new HttpError(400, 'Enter your account email.');
      const user = await db.queryOne('SELECT id, email, status FROM users WHERE email = ?', [email]);
      if (user && user.status === 'active') {
        const { rawToken } = await createAuthToken(db, { kind: 'reset', email: user.email, userId: user.id, ttlMinutes: 30 });
        if (typeof options.onTokenCreated === 'function') {
          options.onTokenCreated({ kind: 'reset', email: user.email, token: rawToken });
        }
        const origin = appOrigin || `${req.protocol}://${req.get('host')}`;
        await sendMailIfConfigured(env, {
          to: user.email,
          subject: 'LoyalLoop Password Reset',
          text: `Reset your LoyalLoop password using this one-time link (valid 30 minutes):\n${origin}/?reset=${rawToken}`
        });
      }
      res.json({ ok: true, message: 'If that email is registered, a password reset link has been processed.' });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/auth/reset', authLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const token = String(req.body?.token || '').trim();
      const password = String(req.body?.password || '');
      if (!token) throw new HttpError(400, 'Reset token is required.');
      const pwErr = validateStrongPassword(password);
      if (pwErr) throw new HttpError(400, pwErr);

      const tok = await consumeAuthToken(db, token, 'reset');
      const hash = hashPassword(password);
      await db.withTransaction(async (tx) => {
        await tx.execute('UPDATE users SET password_hash = ?, updated_at = ? WHERE email = ?', [hash, nowIso(), tok.email]);
        const user = await tx.queryOne('SELECT id FROM users WHERE email = ?', [tok.email]);
        if (user) {
          await tx.execute('DELETE FROM sessions WHERE user_id = ?', [user.id]);
        }
      });
      res.json({ ok: true, message: 'Password updated. Please sign in.' });
    } catch (err) {
      next(err);
    }
  });

  // Public card & enrollment lookup
  app.get('/api/public', publicLimiter, async (req, res, next) => {
    try {
      const { session } = await resolveRequestAuth(req);
      if (!hasStagingBypass(req, session)) {
        res.status(401).json({ error: 'Staging environment is private. Sign in or unlock staging preview.' });
        return;
      }
      const data = await publicLookup(db, { card: req.query.card, join: req.query.join });
      res.setHeader('Cache-Control', 'no-store');
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  // Public customer enrollment
  app.post('/api/join', publicLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const { session } = await resolveRequestAuth(req);
      if (!hasStagingBypass(req, session)) {
        res.status(401).json({ error: 'Staging environment is private.' });
        return;
      }
      const result = await executeAction(db, null, req.body || {}, 'public', { isPublicJoin: true });
      res.setHeader('Cache-Control', 'no-store');
      res.json({ result });
    } catch (err) {
      next(err);
    }
  });

  // Authenticated portal state
  app.get('/api/state', actionLimiter, async (req, res, next) => {
    try {
      const { session, actor } = await resolveRequestAuth(req);
      if (!session || !actor) {
        res.status(401).json({ error: 'Sign in with your account to continue.' });
        return;
      }
      const view = String(req.query.view || 'business');
      const state = await buildScopedState(db, actor, view);
      res.setHeader('Cache-Control', 'no-store');
      res.json({ state, templates: TEMPLATES, styles: DESIGN_STYLES, csrfToken: session.csrfToken });
    } catch (err) {
      next(err);
    }
  });

  // Authenticated & CSRF-protected portal actions
  app.post('/api/action', actionLimiter, async (req, res, next) => {
    try {
      if (!sameOriginAllowed(req, appOrigin)) throw new HttpError(403, 'Invalid origin');
      const { session, actor } = await resolveRequestAuth(req);
      if (!session || !actor) {
        res.status(401).json({ error: 'Sign in to continue.' });
        return;
      }
      if (!devAutoAdmin) {
        assertCsrf(req, session);
      }
      const view = String(req.query.view || 'business');
      const result = await executeAction(db, actor, req.body || {}, view, { isPublicJoin: false });

      if (result?.inviteToken && typeof options.onTokenCreated === 'function') {
        options.onTokenCreated({ kind: 'invite', email: result.email, token: result.inviteToken });
      }
      if (result?.inviteToken) {
        const origin = appOrigin || `${req.protocol}://${req.get('host')}`;
        const inviteUrl = `${origin}/?invite=${result.inviteToken}`;
        const mailRes = await sendMailIfConfigured(env, {
          to: result.email,
          subject: `You are invited to LoyalLoop (${result.role})`,
          text: `Accept your ${result.role} invitation and set your password (valid 48 hours):\n${inviteUrl}`
        });
        result.emailSent = mailRes.sent;
        // Provide manual invite URL only to the authorized Super Admin / Owner creating the grant when SMTP isn't configured
        if (!mailRes.sent) {
          result.inviteUrl = inviteUrl;
        }
        delete result.inviteToken;
      }

      const state = await buildScopedState(db, actor, view);
      res.setHeader('Cache-Control', 'no-store');
      res.json({ state, result });
    } catch (err) {
      next(err);
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.get('/robots.txt', (req, res) => {
    const txt = renderRobotsTxt(req, { appOrigin, stagingLockdown });
    res.type('text/plain; charset=utf-8').setHeader('Cache-Control', 'public, max-age=300').send(txt);
  });

  app.get('/sitemap.xml', (req, res) => {
    const xml = renderSitemapXml(req, { appOrigin, stagingLockdown });
    if (stagingLockdown) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    }
    res.type('application/xml; charset=utf-8').setHeader('Cache-Control', 'public, max-age=300').send(xml);
  });

  // SPA Shell Routes with dynamic per-route SEO metadata & strict noindex on private/staging views
  app.get('*', async (req, res) => {
    const p = req.path.replace(/\/$/, '') || '/';
    const isPortalRoute = ['/admin', '/wp-admin', '/business', '/staff'].includes(p);
    const hasQueryAuthBypass = Boolean(req.query.invite || req.query.reset);

    if (stagingLockdown && !isPortalRoute && !hasQueryAuthBypass) {
      const { session } = await resolveRequestAuth(req);
      if (!hasStagingBypass(req, session)) {
        res
          .status(401)
          .type('text/html; charset=utf-8')
          .setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
          .setHeader('Cache-Control', 'no-store')
          .send(stagingGateHtml(Boolean(stagingCode)));
        return;
      }
    }

    const seo = resolveRouteSeo(req, { appOrigin, stagingLockdown });
    const rawHtml = devAutoAdmin ? assets.html : readBundleAssets().html;
    const html = renderHtmlWithSeo(rawHtml, seo);
    res
      .status(seo.status)
      .type('text/html; charset=utf-8')
      .setHeader('X-Robots-Tag', seo.noindex ? 'noindex, nofollow, noarchive' : 'index, follow')
      .setHeader('Cache-Control', seo.noindex ? 'no-store' : 'no-cache')
      .send(html);
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    if (err && err.type === 'entity.too.large') {
      res.status(413).json({ error: 'Request too large' });
      return;
    }
    if (err && err instanceof SyntaxError) {
      res.status(400).json({ error: 'Invalid JSON payload' });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Could not complete this request. Please retry.' });
  });

  return app;
}
