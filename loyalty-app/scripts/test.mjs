import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createSqliteDb, resolveMySqlConfig, runMigrations } from '../server/db.js';
import { seedStagingDemo } from '../server/catalog.js';
import { createApp } from '../server/app.js';
import { exportSnapshot } from './backup.mjs';
import { restoreSnapshot } from './restore.mjs';

class TestClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.cookies = new Map();
    this.csrfToken = '';
  }

  _cookieHeader() {
    return Array.from(this.cookies.entries()).map(([k, v]) => `${k}=${v}`).join('; ');
  }

  _captureCookies(res) {
    const raw = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
    for (const line of raw) {
      const first = line.split(';')[0];
      const idx = first.indexOf('=');
      if (idx > 0) {
        const k = first.slice(0, idx).trim();
        const v = first.slice(idx + 1).trim();
        if (v === '') this.cookies.delete(k);
        else this.cookies.set(k, v);
      }
    }
  }

  async req(path, { method = 'GET', body, headers = {}, skipCsrf = false } = {}) {
    const h = { Origin: this.baseUrl, ...headers };
    const ck = this._cookieHeader();
    if (ck) h.Cookie = ck;
    if (body !== undefined) {
      h['Content-Type'] = 'application/json';
      if (this.csrfToken && !skipCsrf) h['X-CSRF-Token'] = this.csrfToken;
    }
    const r = await fetch(this.baseUrl + path, {
      method,
      headers: h,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
    this._captureCookies(r);
    const ct = r.headers.get('content-type') || '';
    const data = ct.includes('application/json') ? await r.json() : await r.text();
    if (data && typeof data === 'object' && data.csrfToken) this.csrfToken = data.csrfToken;
    return [r.status, data];
  }
}

async function startServer(db, envOverrides = {}, hooks = {}) {
  const capturedTokens = [];
  const env = {
    NODE_ENV: 'test',
    ADMIN_EMAIL: 'super@big4.test',
    ADMIN_BOOTSTRAP_SECRET: 'bootstrap-secret-1234567890',
    APP_ORIGIN: '',
    STAGING_LOCKDOWN: 'false',
    ...envOverrides
  };
  const app = createApp(db, {
    env,
    authRateLimit: 200,
    publicRateLimit: 200,
    actionRateLimit: 200,
    onTokenCreated: (t) => capturedTokens.push(t),
    ...hooks
  });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}`, capturedTokens };
}

const tmpDir = await mkdtemp(join(tmpdir(), 'loyalloop-test-'));
const dbFile = join(tmpDir, 'durable.sqlite');

try {
  // Phase 1: Security, Auth, RBAC, Concurrency & Idempotency on persistent SQLite file
  const db1 = await createSqliteDb(dbFile);
  await runMigrations(db1);
  await seedStagingDemo(db1);

  const srv1 = await startServer(db1);
  try {
    const anon = new TestClient(srv1.baseUrl);
    // Signed-out requests must be denied
    assert.equal((await anon.req('/api/state?view=admin'))[0], 401);
    assert.equal((await anon.req('/api/action?view=admin', { method: 'POST', body: { type: 'addBusiness', name: 'Hack' } }))[0], 401);

    // Spoofed ChatGPT Sites headers must NEVER authenticate
    const [spoofStatus] = await anon.req('/api/state?view=admin', {
      headers: {
        'oai-authenticated-user-id': 'spoof-id',
        'oai-authenticated-user-email': 'super@big4.test'
      }
    });
    assert.equal(spoofStatus, 401, 'Legacy oai-* headers must be stripped and rejected');

    // Wrong bootstrap secret denied; valid bootstrap succeeds once; second bootstrap denied
    assert.equal((await anon.req('/api/auth/bootstrap', {
      method: 'POST',
      body: { email: 'super@big4.test', password: 'StrongAdmin#Password2026', secret: 'wrong-secret' }
    }))[0], 403);

    const admin = new TestClient(srv1.baseUrl);
    const [bsStatus] = await admin.req('/api/auth/bootstrap', {
      method: 'POST',
      body: { email: 'super@big4.test', password: 'StrongAdmin#Password2026', secret: 'bootstrap-secret-1234567890' }
    });
    assert.equal(bsStatus, 200);

    assert.equal((await anon.req('/api/auth/bootstrap', {
      method: 'POST',
      body: { email: 'other@big4.test', password: 'StrongAdmin#Password2026', secret: 'bootstrap-secret-1234567890' }
    }))[0], 403, 'Second Super Admin bootstrap must be permanently blocked');

    // CSRF required on /api/action
    assert.equal((await admin.req('/api/action?view=admin', {
      method: 'POST',
      body: { type: 'addBusiness', name: 'CSRF Check' },
      skipCsrf: true
    }))[0], 403);

    // Admin fetches 8 templates, 5 styles, 3 demo businesses
    const [stCode, stJson] = await admin.req('/api/state?view=admin');
    assert.equal(stCode, 200);
    assert.equal(stJson.templates.length, 8);
    assert.equal(stJson.styles.length, 5);
    assert.equal(stJson.state.businesses.length, 3);

    // Create Business A and Business B
    const [b1s, b1j] = await admin.req('/api/action?view=admin', {
      method: 'POST',
      body: { type: 'addBusiness', name: 'Test Bakery', template: 'bakery' }
    });
    assert.equal(b1s, 200);
    const bizA = b1j.result.businessId;

    const [b2s, b2j] = await admin.req('/api/action?view=admin', {
      method: 'POST',
      body: { type: 'addBusiness', name: 'Second Clinic', template: 'clinic' }
    });
    assert.equal(b2s, 200);
    const bizB = b2j.result.businessId;

    // Save custom design on Business A (threshold = 2)
    const [sdStatus] = await admin.req('/api/action?view=admin', {
      method: 'POST',
      body: { type: 'saveDesign', businessId: bizA, template: 'bakery', name: 'Test Bakery', program: 'Fresh Club', color: '#124533', accent: '#decafe', symbol: '🥐', reward: 'Free bun', mode: 'stamps', threshold: 2, designStyle: 'ticket' }
    });
    assert.equal(sdStatus, 200);

    // Grant Merchant A, Staff A, and Merchant B
    const [, gOwnerA] = await admin.req('/api/action?view=admin', { method: 'POST', body: { type: 'grantRole', businessId: bizA, email: 'ownera@example.test', role: 'merchant' } });
    const [, gStaffA] = await admin.req('/api/action?view=admin', { method: 'POST', body: { type: 'grantRole', businessId: bizA, email: 'staffa@example.test', role: 'staff' } });
    const [, gOwnerB] = await admin.req('/api/action?view=admin', { method: 'POST', body: { type: 'grantRole', businessId: bizB, email: 'ownerb@example.test', role: 'merchant' } });
    assert.ok(gOwnerA.result.inviteUrl && gStaffA.result.inviteUrl && gOwnerB.result.inviteUrl);

    const tokOwnerA = new URL(gOwnerA.result.inviteUrl).searchParams.get('invite');
    const tokStaffA = new URL(gStaffA.result.inviteUrl).searchParams.get('invite');
    const tokOwnerB = new URL(gOwnerB.result.inviteUrl).searchParams.get('invite');

    const ownerA = new TestClient(srv1.baseUrl);
    const staffA = new TestClient(srv1.baseUrl);
    const ownerB = new TestClient(srv1.baseUrl);

    assert.equal((await ownerA.req('/api/auth/accept-invite', { method: 'POST', body: { token: tokOwnerA, name: 'Owner A', password: 'weak' } }))[0], 400);
    assert.equal((await ownerA.req('/api/auth/accept-invite', { method: 'POST', body: { token: tokOwnerA, name: 'Owner A', password: 'OwnerA#Pass2026' } }))[0], 200);
    assert.equal((await staffA.req('/api/auth/accept-invite', { method: 'POST', body: { token: tokStaffA, name: 'Staff A', password: 'StaffA#Pass2026' } }))[0], 200);
    assert.equal((await ownerB.req('/api/auth/accept-invite', { method: 'POST', body: { token: tokOwnerB, name: 'Owner B', password: 'OwnerB#Pass2026' } }))[0], 200);

    // Role boundaries & cross-tenant isolation
    const [oaSt, oaJson] = await ownerA.req('/api/state?view=business');
    assert.equal(oaSt, 200);
    assert.equal(oaJson.state.businesses.length, 1);
    assert.equal(oaJson.state.businesses[0].id, bizA);
    assert.equal((await ownerA.req('/api/state?view=admin'))[0], 403);
    assert.equal((await ownerA.req('/api/action?view=business', { method: 'POST', body: { type: 'grantRole', businessId: bizA, email: 'x@example.test', role: 'merchant' } }))[0], 403);
    assert.equal((await ownerA.req('/api/action?view=business', { method: 'POST', body: { type: 'grantRole', businessId: bizA, email: 'staff2@example.test', role: 'staff' } }))[0], 200);

    // Public QR enrollment requires consent; Clinic rejects medical text; card lookup minimizes PII
    assert.equal((await anon.req('/api/join', { method: 'POST', body: { type: 'join', businessId: bizA, name: 'No Consent', contact: 'noconsent@example.test' } }))[0], 400);
    assert.equal((await anon.req('/api/join', { method: 'POST', body: { type: 'join', businessId: bizB, name: 'Patient MR#1234', contact: 'diagnosis fever', consent: true } }))[0], 400);

    const [jSt, jRes] = await anon.req('/api/join', {
      method: 'POST',
      body: { type: 'join', businessId: bizA, name: 'Member One', contact: 'member1@example.test', consent: true, operationId: 'join-op-1' }
    });
    assert.equal(jSt, 200);
    const custId = jRes.result.customerId;
    const custCode = jRes.result.code;
    assert.match(custCode, /^LL-[A-Z0-9]{24}$/);

    // Duplicate join retry with same operationId returns existing card cleanly
    const [jDupSt, jDupRes] = await anon.req('/api/join', {
      method: 'POST',
      body: { type: 'join', businessId: bizA, name: 'Member One', contact: 'member1@example.test', consent: true, operationId: 'join-op-1' }
    });
    assert.equal(jDupSt, 200);
    assert.equal(jDupRes.result.customerId, custId);
    assert.equal(jDupRes.result.idempotentReplay, true);

    // Public card check & QR SVG
    const [pubSt, pubJson] = await anon.req('/api/public?card=' + encodeURIComponent(custCode));
    assert.equal(pubSt, 200);
    assert.equal(pubJson.customer.code, custCode);
    assert.equal(pubJson.customer.contact, undefined);
    const [qrSt, qrBody] = await anon.req('/api/qr?value=' + encodeURIComponent(custCode));
    assert.equal(qrSt, 200);
    assert.match(qrBody, /<svg/);

    // Staff scope & cross-tenant rejection
    const [saSt, saJson] = await staffA.req('/api/state?view=staff');
    assert.equal(saSt, 200);
    assert.equal(saJson.state.customers[0].contact, '');
    assert.equal(saJson.state.roles.length, 0);
    assert.equal((await staffA.req('/api/state?view=business'))[0], 403);
    assert.equal((await staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'saveDesign', businessId: bizA, name: 'Tamper' } }))[0], 403);
    assert.equal((await staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'adjust', businessId: bizA, customerId: custId, delta: 5, reason: 'Unauthorized' } }))[0], 403);
    assert.equal((await staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'earn', businessId: bizB, customerId: custId, operationId: 'cross-1' } }))[0], 403);
    assert.equal((await ownerB.req('/api/action?view=business', { method: 'POST', body: { type: 'earn', businessId: bizA, customerId: custId, operationId: 'cross-2' } }))[0], 403);

    // Low balance cannot redeem
    assert.equal((await staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'redeem', businessId: bizA, customerId: custId, operationId: 'redeem-early' } }))[0], 400);

    // DATA GATE: Two distinct simultaneous purchases BOTH succeed!
    const [sim1, sim2] = await Promise.all([
      staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'earn', businessId: bizA, customerId: custId, operationId: 'sim-op-1' } }),
      staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'earn', businessId: bizA, customerId: custId, operationId: 'sim-op-2' } })
    ]);
    assert.equal(sim1[0], 200);
    assert.equal(sim2[0], 200);

    // Duplicate retry of 'sim-op-1' CANNOT double credit!
    const [dupEarnSt, dupEarnRes] = await staffA.req('/api/action?view=staff', {
      method: 'POST',
      body: { type: 'earn', businessId: bizA, customerId: custId, operationId: 'sim-op-1' }
    });
    assert.equal(dupEarnSt, 200);
    assert.equal(dupEarnRes.result.idempotentReplay, true);
    const [, afterEarn] = await ownerA.req('/api/state?view=business');
    assert.equal(afterEarn.state.customers.find((c) => c.id === custId).balance, 2);

    // Redeem succeeds & duplicate retry CANNOT double redeem!
    const [rd1St, rd1Res] = await staffA.req('/api/action?view=staff', {
      method: 'POST',
      body: { type: 'redeem', businessId: bizA, customerId: custId, operationId: 'redeem-op-1' }
    });
    assert.equal(rd1St, 200);
    assert.equal(rd1Res.result.balance, 0);
    const [rdDupSt, rdDupRes] = await staffA.req('/api/action?view=staff', {
      method: 'POST',
      body: { type: 'redeem', businessId: bizA, customerId: custId, operationId: 'redeem-op-1' }
    });
    assert.equal(rdDupSt, 200);
    assert.equal(rdDupRes.result.idempotentReplay, true);
    assert.equal(rdDupRes.result.balance, 0);

    // Audited balance adjustment by Owner A
    const [adjSt, adjRes] = await ownerA.req('/api/action?view=business', {
      method: 'POST',
      body: { type: 'adjust', businessId: bizA, customerId: custId, delta: 3, reason: 'Receipt lookup compensation', operationId: 'adj-op-1' }
    });
    assert.equal(adjSt, 200);
    assert.equal(adjRes.result.balance, 3);

    // Referral bonus & Birthday idempotence
    const [, refJoin] = await anon.req('/api/join', {
      method: 'POST',
      body: { type: 'join', businessId: bizA, name: 'Friend', contact: 'friend@example.test', ref: custCode, consent: true, operationId: 'join-ref-1' }
    });
    await staffA.req('/api/action?view=staff', { method: 'POST', body: { type: 'earn', businessId: bizA, customerId: refJoin.result.customerId, operationId: 'ref-earn-1' } });
    const [, afterRef] = await ownerA.req('/api/state?view=business');
    assert.equal(afterRef.state.customers.find((c) => c.id === custId).balance, 4);

    const bdayToday = new Date().toISOString().slice(0, 10);
    const [, bJoin] = await anon.req('/api/join', {
      method: 'POST',
      body: { type: 'join', businessId: bizA, name: 'Bday Guest', contact: 'bday@example.test', birthday: bdayToday, consent: true, operationId: 'join-bday-1' }
    });
    await ownerA.req('/api/action?view=business', { method: 'POST', body: { type: 'runCampaigns', businessId: bizA } });
    await ownerA.req('/api/action?view=business', { method: 'POST', body: { type: 'runCampaigns', businessId: bizA } });
    const [, afterBday] = await ownerA.req('/api/state?view=business');
    assert.equal(afterBday.state.customers.find((c) => c.id === bJoin.result.customerId).balance, 1);

    // Password reset & logout tests
    await ownerB.req('/api/auth/forgot', { method: 'POST', body: { email: 'ownerb@example.test' } });
    const resetTok = srv1.capturedTokens.find((t) => t.kind === 'reset' && t.email === 'ownerb@example.test')?.token;
    assert.ok(resetTok);
    assert.equal((await anon.req('/api/auth/reset', { method: 'POST', body: { token: resetTok, password: 'OwnerB#NewPass2026' } }))[0], 200);
    // Previous ownerB session was invalidated on password reset
    assert.equal((await ownerB.req('/api/state?view=business'))[0], 401);
    assert.equal((await ownerB.req('/api/auth/login', { method: 'POST', body: { email: 'ownerb@example.test', password: 'OwnerB#NewPass2026' } }))[0], 200);
    assert.equal((await ownerB.req('/api/state?view=business'))[0], 200);

    // Logout clears session cleanly
    assert.equal((await ownerB.req('/api/auth/logout', { method: 'POST', body: {} }))[0], 200);
    assert.equal((await ownerB.req('/api/state?view=business'))[0], 401);

    // Backup & Restore round-trip
    const snap = await exportSnapshot(db1);
    assert.ok(snap.tables.businesses.length === 5);
    await db1.execute('DELETE FROM businesses');
    assert.equal((await db1.query('SELECT * FROM businesses')).length, 0);
    await restoreSnapshot(db1, snap);
    assert.equal((await db1.query('SELECT * FROM businesses')).length, 5);
  } finally {
    srv1.server.close();
    await db1.close();
  }

  // Phase 2: Restart persistence + Staging lockdown verification
  const db2 = await createSqliteDb(dbFile);
  await runMigrations(db2);
  const srv2 = await startServer(db2, { STAGING_LOCKDOWN: 'true', STAGING_ACCESS_CODE: 'stage-pass-2026' });
  try {
    const visitor = new TestClient(srv2.baseUrl);
    // Signed-out visitor denied on staging / and /api/public until staging code or login
    assert.equal((await visitor.req('/'))[0], 401);
    assert.equal((await visitor.req('/api/public?join=brew-demo'))[0], 401);
    assert.equal((await visitor.req('/api/auth/staging-unlock', { method: 'POST', body: { code: 'stage-pass-2026' } }))[0], 200);
    assert.equal((await visitor.req('/'))[0], 200);

    // Persisted login after restart
    const ownerA2 = new TestClient(srv2.baseUrl);
    assert.equal((await ownerA2.req('/api/auth/login', { method: 'POST', body: { email: 'ownera@example.test', password: 'OwnerA#Pass2026' } }))[0], 200);
    const [pSt, pJson] = await ownerA2.req('/api/state?view=business');
    assert.equal(pSt, 200);
    assert.equal(pJson.state.businesses[0].name, 'Test Bakery');
    assert.equal(pJson.state.customers.find((c) => c.contact === 'member1@example.test').balance, 4);

    // Staging robots.txt blocks indexing
    const [stRobStatus, stRobTxt] = await ownerA2.req('/robots.txt');
    assert.equal(stRobStatus, 200);
    assert.match(stRobTxt, /Disallow:\s*\//);
  } finally {
    srv2.server.close();
    await db2.close();
  }

  // Phase 3: Production SEO, Canonical, Sitemap, 404 & Private Noindex Gate
  const db3 = await createSqliteDb(dbFile);
  await runMigrations(db3);
  const srv3 = await startServer(db3, { APP_ORIGIN: 'https://loyalty.big4digital.com', STAGING_LOCKDOWN: 'false' });
  try {
    const pub = async (p, hdrs = {}) => {
      const r = await fetch(srv3.baseUrl + p, { headers: { 'X-Forwarded-Host': 'loyalty.big4digital.com', ...hdrs } });
      return { status: r.status, xRobots: r.headers.get('x-robots-tag') || '', text: await r.text() };
    };
    const home = await pub('/');
    assert.equal(home.status, 200);
    assert.equal(home.xRobots, 'index, follow');
    assert.match(home.text, /<link rel="canonical" href="https:\/\/loyalty\.big4digital\.com\/">/);
    assert.match(home.text, /Back to Big4Digital/);

    for (const p of ['/digital-loyalty-cards', '/qr-loyalty-cards', '/industries/cafe', '/privacy']) {
      const res = await pub(p);
      assert.equal(res.status, 200, p + ' must return 200');
      assert.equal(res.xRobots, 'index, follow');
      assert.match(res.text, new RegExp(`href="https://loyalty\\.big4digital\\.com${p}"`));
    }

    for (const priv of ['/admin', '/wp-admin', '/business', '/staff', '/?card=LL-TEST', '/?join=brew-demo']) {
      const res = await pub(priv);
      assert.equal(res.status, 200);
      assert.match(res.xRobots, /noindex/);
      assert.match(res.text, /content="noindex, nofollow, noarchive"/);
    }

    const nf = await pub('/does-not-exist-404');
    assert.equal(nf.status, 404);
    assert.match(nf.xRobots, /noindex/);

    const rob = await pub('/robots.txt');
    assert.equal(rob.status, 200);
    assert.match(rob.text, /Disallow: \/admin/);
    assert.match(rob.text, /Sitemap: https:\/\/loyalty\.big4digital\.com\/sitemap\.xml/);

    const sm = await pub('/sitemap.xml');
    assert.equal(sm.status, 200);
    assert.match(sm.text, /https:\/\/loyalty\.big4digital\.com\/digital-loyalty-cards/);
    assert.match(sm.text, /https:\/\/loyalty\.big4digital\.com\/industries\/cafe/);
    assert.ok(!sm.text.includes('/admin') && !sm.text.includes('/business') && !sm.text.includes('/staff'));
  } finally {
    srv3.server.close();
    await db3.close();
  }

  // Verify Hostinger DATABASE_URL parsing & 127.0.0.1 IPv4 default
  const cfgUrl = resolveMySqlConfig({ DATABASE_URL: 'mysql://u123_user:p%40ss@127.0.0.1:3306/u123_loyal' });
  assert.equal(cfgUrl.dialect, 'mysql');
  assert.equal(cfgUrl.host, '127.0.0.1');
  assert.equal(cfgUrl.user, 'u123_user');
  assert.equal(cfgUrl.password, 'p@ss');
  assert.equal(cfgUrl.database, 'u123_loyal');
  const cfgHost = resolveMySqlConfig({ DB_DIALECT: 'mysql', DB_NAME: 'u123_db', DB_USER: 'u123_user' });
  assert.equal(cfgHost.host, '127.0.0.1');

  console.log('PASS: Security Gate (no header spoofing, CSRF, RBAC, invites, reset, staging lockdown)');
  console.log('PASS: Data Gate (concurrent earn, idempotent earn/redeem retries, low-balance reject, audited adjust, persistence across restart, backup/restore)');
} finally {
  await rm(tmpDir, { recursive: true, force: true });
}
