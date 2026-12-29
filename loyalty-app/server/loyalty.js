import {
  TEMPLATES,
  DESIGN_STYLES,
  HttpError,
  nowIso,
  uid,
  cardToken,
  cleanText,
  cleanHex,
  clampInt,
  buildBusinessRecord
} from './catalog.js';
import { createAuthToken, normalizeEmail } from './auth.js';

function mapBusiness(row) {
  let campaigns = { inactive: true, days: 21, birthday: true, referral: true, nearby: false, bonus: 1, radius: 300 };
  try { campaigns = { ...campaigns, ...JSON.parse(row.campaigns_json || '{}') }; } catch {}
  return {
    id: row.id,
    name: row.name,
    template: row.template,
    category: row.category,
    designStyle: row.design_style || 'classic',
    plan: row.plan || 'Starter',
    status: row.status || 'active',
    program: row.program,
    symbol: row.symbol,
    color: row.color,
    accent: row.accent,
    logo: row.logo || '',
    location: row.location || 'Lahore',
    branches: Number(row.branches || 1),
    mode: row.mode || 'stamps',
    unit: row.unit || 'stamps',
    threshold: Number(row.threshold_val || 8),
    reward: row.reward,
    campaigns,
    retentionDays: Number(row.retention_days || 365),
    joined: row.created_at
  };
}

function mapCustomer(row, hidePii = false) {
  return {
    id: row.id,
    businessId: row.business_id,
    name: row.name,
    contact: hidePii ? '' : row.contact,
    code: row.code,
    balance: Number(row.balance || 0),
    visits: Number(row.visits || 0),
    birthday: hidePii ? '' : (row.birthday || ''),
    referredBy: hidePii ? '' : (row.referred_by || ''),
    birthdayYear: Number(row.birthday_year || 0),
    joined: row.joined_at,
    last: row.last_visit_at
  };
}

function mapEvent(row) {
  return {
    id: row.id,
    businessId: row.business_id,
    customerId: row.customer_id,
    operationId: row.operation_id,
    kind: row.kind,
    amount: Number(row.amount || 0),
    balanceAfter: Number(row.balance_after || 0),
    at: row.created_at,
    note: row.note || ''
  };
}

function mapRole(row) {
  return {
    id: row.id,
    businessId: row.business_id,
    email: row.email,
    role: row.role,
    created: row.created_at
  };
}

export async function loadActor(db, session) {
  if (!session) return null;
  const email = normalizeEmail(session.email);
  const grants = await db.query('SELECT id, business_id, email, role, created_at FROM role_grants WHERE email = ?', [email]);
  return {
    userId: session.userId,
    email,
    name: session.name,
    admin: Boolean(session.isSuperAdmin),
    grants: grants.map(mapRole)
  };
}

export function canRole(actor, businessId, neededRole) {
  if (!actor) return false;
  if (actor.admin) return true;
  return actor.grants.some(
    (g) => g.businessId === businessId && (g.role === 'merchant' || (neededRole === 'staff' && g.role === 'staff'))
  );
}

export async function buildScopedState(db, actor, view = 'business') {
  if (!actor) throw new HttpError(401, 'Sign in to continue.');
  if (view === 'admin' && !actor.admin) {
    throw new HttpError(403, 'Administrator access required.');
  }

  let bizRows;
  if (actor.admin) {
    bizRows = await db.query('SELECT * FROM businesses ORDER BY created_at ASC');
  } else {
    const allowedIds = actor.grants
      .filter((g) => view === 'staff' || g.role === 'merchant')
      .map((g) => g.businessId);
    if (allowedIds.length === 0) {
      throw new HttpError(403, `No ${view === 'staff' ? 'staff' : 'business owner'} access. Ask your administrator to invite your email.`);
    }
    const placeholders = allowedIds.map(() => '?').join(',');
    bizRows = await db.query(
      `SELECT * FROM businesses WHERE id IN (${placeholders}) AND status != 'suspended' ORDER BY created_at ASC`,
      allowedIds
    );
    if (bizRows.length === 0) {
      throw new HttpError(403, `No active ${view === 'staff' ? 'staff' : 'business owner'} workspace is available.`);
    }
  }

  const businesses = bizRows.map(mapBusiness);
  const ids = businesses.map((b) => b.id);
  if (ids.length === 0) {
    return {
      businesses: [],
      customers: [],
      events: [],
      campaignRuns: [],
      roles: [],
      auditLogs: [],
      actor: { kind: actor.admin ? 'admin' : view, email: actor.email, name: actor.name, preview: actor.admin && view !== 'admin' }
    };
  }

  const placeholders = ids.map(() => '?').join(',');
  const hidePii = !actor.admin && view === 'staff';

  const custRows = await db.query(`SELECT * FROM customers WHERE business_id IN (${placeholders}) ORDER BY joined_at DESC`, ids);
  const eventRows = hidePii
    ? []
    : await db.query(`SELECT * FROM loyalty_events WHERE business_id IN (${placeholders}) ORDER BY created_at DESC LIMIT 500`, ids);
  const campRows = hidePii
    ? []
    : await db.query(`SELECT * FROM campaign_runs WHERE business_id IN (${placeholders}) ORDER BY ran_at DESC LIMIT 100`, ids);

  let roleRows = [];
  if (actor.admin) {
    roleRows = await db.query('SELECT * FROM role_grants ORDER BY created_at DESC');
  } else if (view !== 'staff') {
    roleRows = await db.query(
      `SELECT * FROM role_grants WHERE business_id IN (${placeholders}) AND role = 'staff' ORDER BY created_at DESC`,
      ids
    );
  }

  const auditRows = hidePii
    ? []
    : actor.admin
      ? await db.query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100')
      : await db.query(`SELECT * FROM audit_logs WHERE business_id IN (${placeholders}) ORDER BY created_at DESC LIMIT 100`, ids);

  return {
    businesses,
    customers: custRows.map((r) => mapCustomer(r, hidePii)),
    events: eventRows.map(mapEvent),
    campaignRuns: campRows.map((r) => ({
      id: r.id,
      businessId: r.business_id,
      at: r.ran_at,
      inactive: Number(r.inactive_count || 0),
      birthdays: Number(r.birthday_count || 0)
    })),
    roles: roleRows.map(mapRole),
    auditLogs: auditRows.map((r) => ({
      id: r.id,
      businessId: r.business_id,
      actorEmail: r.actor_email,
      actionType: r.action_type,
      targetId: r.target_id,
      at: r.created_at
    })),
    actor: {
      kind: actor.admin ? 'admin' : (view === 'staff' ? 'staff' : 'merchant'),
      email: actor.email,
      name: actor.name,
      preview: actor.admin && view !== 'admin'
    }
  };
}

export async function publicLookup(db, { card, join }) {
  const code = cleanText(card, 64);
  const joinBizId = cleanText(join, 64);
  let custRow = null;
  if (code) {
    custRow = await db.queryOne('SELECT id, business_id, name, balance, code FROM customers WHERE code = ?', [code]);
  }
  const targetBizId = custRow ? custRow.business_id : joinBizId;
  if (!targetBizId) return { business: null, customer: null };
  const bizRow = await db.queryOne('SELECT * FROM businesses WHERE id = ? AND status != ?', [targetBizId, 'suspended']);
  if (!bizRow) return { business: null, customer: null };
  const b = mapBusiness(bizRow);
  return {
    business: {
      id: b.id,
      name: b.name,
      category: b.category,
      program: b.program,
      symbol: b.symbol,
      color: b.color,
      accent: b.accent,
      designStyle: b.designStyle,
      logo: b.logo,
      mode: b.mode,
      unit: b.unit,
      threshold: b.threshold,
      reward: b.reward
    },
    customer: custRow
      ? { id: custRow.id, name: custRow.name, balance: Number(custRow.balance || 0), code: custRow.code, businessId: custRow.business_id }
      : null
  };
}

async function writeAudit(tx, { businessId = null, actor = null, actionType, targetId = '', details = {} }) {
  await tx.execute(
    `INSERT INTO audit_logs (id, business_id, actor_user_id, actor_email, action_type, target_id, details_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [uid(), businessId, actor?.userId || null, actor?.email || 'public', actionType, String(targetId || ''), JSON.stringify(details), nowIso()]
  );
}

export async function executeAction(db, actor, a, view = 'business', { isPublicJoin = false } = {}) {
  const type = String(a?.type || '');

  if (isPublicJoin) {
    if (type !== 'join') throw new HttpError(400, 'Invalid public action.');
  } else {
    if (!actor) throw new HttpError(401, 'Sign in to continue.');
    if (type === 'addBusiness' || type === 'setBusinessPlan') {
      if (!actor.admin || view !== 'admin') throw new HttpError(403, 'Administrator access required.');
    } else {
      const bizId = cleanText(a?.businessId, 64);
      if (!bizId) throw new HttpError(400, 'Business workspace ID is required.');
      const biz = await db.queryOne('SELECT id, status FROM businesses WHERE id = ?', [bizId]);
      if (!biz) throw new HttpError(404, 'Business not found.');
      if (!actor.admin && biz.status === 'suspended') throw new HttpError(403, 'This workspace is suspended.');

      if (type === 'grantRole' || type === 'revokeRole') {
        if (!(actor.admin && view === 'admin')) {
          if (view !== 'business' || !canRole(actor, biz.id, 'merchant')) {
            throw new HttpError(403, 'Business owner access required.');
          }
          if (type === 'grantRole' && a.role !== 'staff') {
            throw new HttpError(403, 'Only the super admin can grant business owner access.');
          }
          if (type === 'revokeRole') {
            const grant = await db.queryOne('SELECT id, role FROM role_grants WHERE id = ? AND business_id = ?', [cleanText(a.id, 64), biz.id]);
            if (!grant || grant.role !== 'staff') {
              throw new HttpError(403, 'Only staff access can be revoked here.');
            }
          }
        }
      } else {
        const staffAction = type === 'earn' || type === 'redeem';
        if (view === 'staff' && !staffAction) {
          throw new HttpError(403, 'Staff scanner cannot change business settings.');
        }
        if (!canRole(actor, biz.id, staffAction ? 'staff' : 'merchant')) {
          throw new HttpError(403, 'You do not have access to this business.');
        }
      }
    }
  }

  switch (type) {
    case 'addBusiness': {
      const name = cleanText(a.name, 70);
      if (!name) throw new HttpError(400, 'Business name is required.');
      const b = buildBusinessRecord(name, a.template, uid(), a.location || 'Lahore');
      await db.withTransaction(async (tx) => {
        await tx.execute(
          `INSERT INTO businesses (id, name, template, category, design_style, plan, status, program, symbol, color, accent, logo, location, branches, mode, unit, threshold_val, reward, campaigns_json, retention_days, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            b.id, b.name, b.template, b.category, b.designStyle, b.plan, b.status,
            b.program, b.symbol, b.color, b.accent, b.logo, b.location, b.branches,
            b.mode, b.unit, b.threshold, b.reward, JSON.stringify(b.campaigns), b.retentionDays,
            b.createdAt, b.updatedAt
          ]
        );
        await writeAudit(tx, { businessId: b.id, actor, actionType: 'addBusiness', targetId: b.id, details: { name: b.name, template: b.template } });
      });
      return { businessId: b.id };
    }

    case 'setBusinessPlan': {
      const bizId = cleanText(a.businessId, 64);
      const plan = ['Starter', 'Growth', 'Pro'].includes(a.plan) ? a.plan : 'Starter';
      const status = a.status === 'suspended' ? 'suspended' : 'active';
      await db.withTransaction(async (tx) => {
        await tx.execute('UPDATE businesses SET plan = ?, status = ?, updated_at = ? WHERE id = ?', [plan, status, nowIso(), bizId]);
        await writeAudit(tx, { businessId: bizId, actor, actionType: 'setBusinessPlan', targetId: bizId, details: { plan, status } });
      });
      return {};
    }

    case 'grantRole': {
      const bizId = cleanText(a.businessId, 64);
      const email = normalizeEmail(a.email);
      const role = String(a.role || '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');
      if (!['merchant', 'staff'].includes(role)) throw new HttpError(400, 'Invalid role.');

      const grantId = uid();
      await db.withTransaction(async (tx) => {
        const dup = await tx.queryOne('SELECT id FROM role_grants WHERE business_id = ? AND email = ? AND role = ?', [bizId, email, role]);
        if (dup) throw new HttpError(400, 'That access is already granted.');
        await tx.execute(
          'INSERT INTO role_grants (id, business_id, email, role, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?)',
          [grantId, bizId, email, role, actor.userId, nowIso()]
        );
        await writeAudit(tx, { businessId: bizId, actor, actionType: 'grantRole', targetId: grantId, details: { email, role } });
      });

      const existingUser = await db.queryOne('SELECT id, status FROM users WHERE email = ?', [email]);
      let inviteToken = null;
      if (!existingUser) {
        const inv = await createAuthToken(db, { kind: 'invite', email, businessId: bizId, role, ttlMinutes: 60 * 48 });
        inviteToken = inv.rawToken;
      }
      return { grantId, inviteRequired: !existingUser, inviteToken, email, role };
    }

    case 'revokeRole': {
      const bizId = cleanText(a.businessId, 64);
      const grantId = cleanText(a.id, 64);
      await db.withTransaction(async (tx) => {
        await tx.execute('DELETE FROM role_grants WHERE id = ? AND business_id = ?', [grantId, bizId]);
        await writeAudit(tx, { businessId: bizId, actor, actionType: 'revokeRole', targetId: grantId });
      });
      return {};
    }

    case 'saveDesign': {
      const bizId = cleanText(a.businessId, 64);
      return db.withTransaction(async (tx) => {
        const cur = await tx.queryOneForUpdate('SELECT * FROM businesses WHERE id = ?', [bizId]);
        if (!cur) throw new HttpError(404, 'Business not found.');
        const t = TEMPLATES.find((x) => x.id === a.template) || TEMPLATES.find((x) => x.id === cur.template) || TEMPLATES[0];
        const designStyle = DESIGN_STYLES.some((x) => x.id === a.designStyle) ? a.designStyle : 'classic';
        const name = cleanText(a.name, 70) || cur.name;
        const program = cleanText(a.program, 60) || t.name;
        const symbol = cleanText(a.symbol, 8) || t.symbol;
        const color = cleanHex(a.color, t.color);
        const accent = cleanHex(a.accent, t.accent);
        const reward = cleanText(a.reward, 90) || t.reward;
        const mode = ['stamps', 'points', 'visits'].includes(a.mode) ? a.mode : t.mode;
        const unit = mode === 'points' ? 'points' : mode === 'visits' ? 'visits' : 'stamps';
        const threshold = clampInt(a.threshold, 1, 500);
        const location = cleanText(a.location, 70) || cur.location;
        const logo = typeof a.logo === 'string' && a.logo.length < 230000 && /^data:image\/(png|jpeg|webp);base64,/.test(a.logo) ? a.logo : '';

        await tx.execute(
          `UPDATE businesses
           SET template=?, category=?, design_style=?, name=?, program=?, symbol=?, color=?, accent=?, reward=?, mode=?, unit=?, threshold_val=?, location=?, logo=?, updated_at=?
           WHERE id=?`,
          [t.id, t.category, designStyle, name, program, symbol, color, accent, reward, mode, unit, threshold, location, logo, nowIso(), bizId]
        );
        await writeAudit(tx, { businessId: bizId, actor, actionType: 'saveDesign', targetId: bizId, details: { designStyle, mode, threshold } });
        return { businessId: bizId };
      });
    }

    case 'join': {
      const bizId = cleanText(a.businessId, 64);
      const name = cleanText(a.name, 80);
      const contact = cleanText(a.contact, 100);
      const contactLower = contact.toLowerCase();
      if (!name || !contact) throw new HttpError(400, 'Name and email or phone are required.');
      if (isPublicJoin && a.consent !== true) {
        throw new HttpError(400, 'Please accept loyalty enrollment privacy consent to continue.');
      }

      const birthday = /^\d{4}-\d{2}-\d{2}$/.test(String(a.birthday || '')) ? String(a.birthday) : '';
      const opId = cleanText(a.operationId, 80) || `join-${uid()}`;

      return db.withTransaction(async (tx) => {
        const biz = await tx.queryOne('SELECT id, status, template FROM businesses WHERE id = ?', [bizId]);
        if (!biz || (isPublicJoin && biz.status === 'suspended')) {
          throw new HttpError(400, 'Enrollment unavailable.');
        }

        // Prevent medical/health info in Clinic loyalty profiles
        if (biz.template === 'clinic' && /(diagnosis|prescription|patient\s*id|mr#|mr\s*no|symptom|blood\s*pressure)/i.test(name + ' ' + contact)) {
          throw new HttpError(400, 'Do not enter medical or patient records in clinic loyalty cards.');
        }

        const existingOp = await tx.queryOne(
          'SELECT id, customer_id, balance_after FROM loyalty_events WHERE business_id = ? AND operation_id = ?',
          [bizId, opId]
        );
        if (existingOp) {
          const prevCust = await tx.queryOne('SELECT id, code FROM customers WHERE id = ? AND business_id = ?', [existingOp.customer_id, bizId]);
          return { customerId: existingOp.customer_id, code: prevCust?.code || '', idempotentReplay: true };
        }

        const dup = await tx.queryOne('SELECT id FROM customers WHERE business_id = ? AND contact_lower = ?', [bizId, contactLower]);
        if (dup) throw new HttpError(400, 'This contact already has a card for this business.');

        let referredBy = '';
        if (a.ref) {
          const refRow = await tx.queryOne('SELECT id FROM customers WHERE business_id = ? AND code = ?', [bizId, cleanText(a.ref, 40)]);
          if (refRow) referredBy = refRow.id;
        }

        const customerId = uid();
        const code = cardToken();
        const ts = nowIso();
        await tx.execute(
          `INSERT INTO customers (id, business_id, name, contact, contact_lower, code, balance, visits, birthday, referred_by, referral_awarded, birthday_year, consent_at, joined_at, last_visit_at)
           VALUES (?, ?, ?, ?, ?, ?, 0, 0, ?, ?, 0, 0, ?, ?, ?)`,
          [customerId, bizId, name, contact, contactLower, code, birthday, referredBy, ts, ts, ts]
        );
        await tx.execute(
          `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
           VALUES (?, ?, ?, ?, ?, 'join', 0, 0, 'Card created', ?)`,
          [uid(), bizId, customerId, actor?.userId || null, opId, ts]
        );
        return { customerId, code, idempotentReplay: false };
      });
    }

    case 'earn': {
      const bizId = cleanText(a.businessId, 64);
      const customerId = cleanText(a.customerId, 64);
      const opId = cleanText(a.operationId, 80) || `earn-${uid()}`;

      return db.withTransaction(async (tx) => {
        // Idempotent replay check FIRST (handles retry after dropped network acknowledgement)
        const existingOp = await tx.queryOne(
          'SELECT id, balance_after, customer_id FROM loyalty_events WHERE business_id = ? AND operation_id = ?',
          [bizId, opId]
        );
        if (existingOp) {
          const curCust = await tx.queryOne('SELECT balance FROM customers WHERE id = ? AND business_id = ?', [existingOp.customer_id, bizId]);
          return {
            balance: Number(curCust?.balance ?? existingOp.balance_after),
            operationId: opId,
            eventId: existingOp.id,
            idempotentReplay: true
          };
        }

        const biz = await tx.queryOne('SELECT * FROM businesses WHERE id = ?', [bizId]);
        if (!biz) throw new HttpError(404, 'Business not found.');
        const b = mapBusiness(biz);

        const cust = await tx.queryOneForUpdate(
          'SELECT * FROM customers WHERE id = ? AND business_id = ?',
          [customerId, bizId]
        );
        if (!cust) throw new HttpError(400, 'Customer not found in this business.');

        const amount = b.mode === 'points' ? clampInt(a.amount, 1, 1000) : 1;
        const curBalance = Number(cust.balance || 0);
        if (curBalance + amount > 1000000) throw new HttpError(400, 'Balance limit reached.');

        const nextBalance = curBalance + amount;
        const nextVisits = Number(cust.visits || 0) + 1;
        const isFirstVisit = Number(cust.visits || 0) === 0;
        const ts = nowIso();
        const eventId = uid();

        await tx.execute(
          'UPDATE customers SET balance = ?, visits = ?, last_visit_at = ? WHERE id = ? AND business_id = ?',
          [nextBalance, nextVisits, ts, customerId, bizId]
        );
        await tx.execute(
          `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
           VALUES (?, ?, ?, ?, ?, 'earn', ?, ?, 'Staff recorded visit', ?)`,
          [eventId, bizId, customerId, actor.userId, opId, amount, nextBalance, ts]
        );

        if (isFirstVisit && cust.referred_by && Number(cust.referral_awarded || 0) === 0 && b.campaigns.referral) {
          const ref = await tx.queryOneForUpdate(
            'SELECT * FROM customers WHERE id = ? AND business_id = ?',
            [cust.referred_by, bizId]
          );
          if (ref) {
            const bonus = Number(b.campaigns.bonus || 1);
            const refBal = Number(ref.balance || 0) + bonus;
            await tx.execute('UPDATE customers SET balance = ? WHERE id = ? AND business_id = ?', [refBal, ref.id, bizId]);
            await tx.execute('UPDATE customers SET referral_awarded = 1 WHERE id = ? AND business_id = ?', [customerId, bizId]);
            await tx.execute(
              `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
               VALUES (?, ?, ?, ?, ?, 'referral', ?, ?, 'Referral first visit', ?)`,
              [uid(), bizId, ref.id, actor.userId, `${opId}:ref`, bonus, refBal, ts]
            );
          }
        }

        await writeAudit(tx, { businessId: bizId, actor, actionType: 'earn', targetId: customerId, details: { operationId: opId, amount, balanceAfter: nextBalance } });
        return { balance: nextBalance, operationId: opId, eventId, idempotentReplay: false };
      });
    }

    case 'redeem': {
      const bizId = cleanText(a.businessId, 64);
      const customerId = cleanText(a.customerId, 64);
      const opId = cleanText(a.operationId, 80) || `redeem-${uid()}`;

      return db.withTransaction(async (tx) => {
        const existingOp = await tx.queryOne(
          'SELECT id, balance_after, customer_id FROM loyalty_events WHERE business_id = ? AND operation_id = ?',
          [bizId, opId]
        );
        if (existingOp) {
          const curCust = await tx.queryOne('SELECT balance FROM customers WHERE id = ? AND business_id = ?', [existingOp.customer_id, bizId]);
          return {
            balance: Number(curCust?.balance ?? existingOp.balance_after),
            operationId: opId,
            eventId: existingOp.id,
            idempotentReplay: true
          };
        }

        const biz = await tx.queryOne('SELECT * FROM businesses WHERE id = ?', [bizId]);
        if (!biz) throw new HttpError(404, 'Business not found.');
        const b = mapBusiness(biz);

        const cust = await tx.queryOneForUpdate(
          'SELECT * FROM customers WHERE id = ? AND business_id = ?',
          [customerId, bizId]
        );
        if (!cust) throw new HttpError(400, 'Customer not found in this business.');

        const curBalance = Number(cust.balance || 0);
        if (curBalance < b.threshold) {
          throw new HttpError(400, 'Not enough ' + b.unit + '.');
        }

        const nextBalance = curBalance - b.threshold;
        const ts = nowIso();
        const eventId = uid();

        await tx.execute(
          'UPDATE customers SET balance = ?, last_visit_at = ? WHERE id = ? AND business_id = ?',
          [nextBalance, ts, customerId, bizId]
        );
        await tx.execute(
          `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
           VALUES (?, ?, ?, ?, ?, 'redeem', ?, ?, ?, ?)`,
          [eventId, bizId, customerId, actor.userId, opId, -b.threshold, nextBalance, b.reward, ts]
        );
        await writeAudit(tx, { businessId: bizId, actor, actionType: 'redeem', targetId: customerId, details: { operationId: opId, amount: -b.threshold, balanceAfter: nextBalance } });
        return { balance: nextBalance, operationId: opId, eventId, idempotentReplay: false };
      });
    }

    case 'adjust': {
      // Audited balance correction (Merchant Owner or Super Admin only; blocked for Staff)
      const bizId = cleanText(a.businessId, 64);
      const customerId = cleanText(a.customerId, 64);
      const delta = Math.round(Number(a.delta || 0));
      const reason = cleanText(a.reason, 160);
      const opId = cleanText(a.operationId, 80) || `adjust-${uid()}`;
      if (!delta || delta < -1000 || delta > 1000) throw new HttpError(400, 'Adjustment delta must be non-zero (-1000 to +1000).');
      if (reason.length < 4) throw new HttpError(400, 'Provide a clear audit reason (min 4 characters).');

      return db.withTransaction(async (tx) => {
        const existingOp = await tx.queryOne(
          'SELECT id, balance_after, customer_id FROM loyalty_events WHERE business_id = ? AND operation_id = ?',
          [bizId, opId]
        );
        if (existingOp) {
          return { balance: Number(existingOp.balance_after), operationId: opId, eventId: existingOp.id, idempotentReplay: true };
        }
        const cust = await tx.queryOneForUpdate('SELECT * FROM customers WHERE id = ? AND business_id = ?', [customerId, bizId]);
        if (!cust) throw new HttpError(404, 'Customer not found in this business.');
        const nextBalance = Math.max(0, Number(cust.balance || 0) + delta);
        const ts = nowIso();
        const eventId = uid();

        await tx.execute('UPDATE customers SET balance = ? WHERE id = ? AND business_id = ?', [nextBalance, customerId, bizId]);
        await tx.execute(
          `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
           VALUES (?, ?, ?, ?, ?, 'adjust', ?, ?, ?, ?)`,
          [eventId, bizId, customerId, actor.userId, opId, delta, nextBalance, 'Adjustment: ' + reason, ts]
        );
        await writeAudit(tx, { businessId: bizId, actor, actionType: 'adjust', targetId: customerId, details: { operationId: opId, delta, reason, balanceAfter: nextBalance } });
        return { balance: nextBalance, operationId: opId, eventId, idempotentReplay: false };
      });
    }

    case 'campaigns': {
      const bizId = cleanText(a.businessId, 64);
      const campaigns = {
        inactive: !!a.inactive,
        days: clampInt(a.days, 1, 365),
        birthday: !!a.birthday,
        referral: !!a.referral,
        nearby: !!a.nearby,
        bonus: clampInt(a.bonus, 1, 100),
        radius: clampInt(a.radius, 100, 2000)
      };
      await db.execute('UPDATE businesses SET campaigns_json = ?, updated_at = ? WHERE id = ?', [JSON.stringify(campaigns), nowIso(), bizId]);
      return {};
    }

    case 'runCampaigns': {
      const bizId = cleanText(a.businessId, 64);
      return db.withTransaction(async (tx) => {
        const biz = await tx.queryOne('SELECT * FROM businesses WHERE id = ?', [bizId]);
        if (!biz) throw new HttpError(404, 'Business not found.');
        const b = mapBusiness(biz);
        const asOf = new Date();
        const year = asOf.getUTCFullYear();
        const today = asOf.toISOString().slice(5, 10);
        const custs = await tx.query('SELECT * FROM customers WHERE business_id = ?', [bizId]);
        let inactive = 0;
        let birthdays = 0;
        const ts = nowIso();

        for (const u of custs) {
          if (b.campaigns.inactive && (Date.now() - new Date(u.last_visit_at).getTime()) / 86400000 >= b.campaigns.days) {
            inactive++;
          }
          if (b.campaigns.birthday && String(u.birthday || '').slice(5, 10) === today && Number(u.birthday_year || 0) !== year) {
            const locked = await tx.queryOneForUpdate('SELECT id, balance, birthday_year FROM customers WHERE id = ? AND business_id = ?', [u.id, bizId]);
            if (locked && Number(locked.birthday_year || 0) !== year) {
              const bonus = Number(b.campaigns.bonus || 1);
              const nextBal = Number(locked.balance || 0) + bonus;
              await tx.execute('UPDATE customers SET balance = ?, birthday_year = ? WHERE id = ? AND business_id = ?', [nextBal, year, u.id, bizId]);
              await tx.execute(
                `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
                 VALUES (?, ?, ?, ?, ?, 'birthday', ?, ?, 'Birthday bonus', ?)`,
                [uid(), bizId, u.id, actor.userId, `bday-${u.id}-${year}`, bonus, nextBal, ts]
              );
              birthdays++;
            }
          }
        }
        await tx.execute(
          'INSERT INTO campaign_runs (id, business_id, actor_user_id, inactive_count, birthday_count, ran_at) VALUES (?, ?, ?, ?, ?, ?)',
          [uid(), bizId, actor.userId, inactive, birthdays, ts]
        );
        return { inactive, birthdays };
      });
    }

    default:
      throw new HttpError(400, 'Unknown action.');
  }
}

export { TEMPLATES, DESIGN_STYLES };
