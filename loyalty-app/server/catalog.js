import { randomUUID, randomBytes } from 'node:crypto';

export const DESIGN_STYLES = [
  { id: 'classic', name: 'Signature', description: 'Balanced stamp grid' },
  { id: 'bold', name: 'Bold Club', description: 'Oversized brand and counter' },
  { id: 'minimal', name: 'Minimal', description: 'Clean high-contrast layout' },
  { id: 'ticket', name: 'Ticket', description: 'Perforated reward pass' },
  { id: 'luxe', name: 'Luxe', description: 'Premium tier & gold accents' }
];

export const TEMPLATES = [
  { id: 'cafe', category: 'Café', name: 'The coffee club', symbol: '☕', color: '#234c45', accent: '#eebb86', mode: 'stamps', threshold: 8, reward: 'Free coffee', unit: 'stamps' },
  { id: 'restaurant', category: 'Restaurant', name: 'Dine & delight', symbol: '🍴', color: '#a23829', accent: '#ffd097', mode: 'points', threshold: 100, reward: '15% off your meal', unit: 'points' },
  { id: 'salon', category: 'Salon', name: 'Beauty circle', symbol: '✂', color: '#814765', accent: '#fbd4d8', mode: 'stamps', threshold: 5, reward: '20% off next service', unit: 'visits' },
  { id: 'clinic', category: 'Clinic', name: 'Care membership', symbol: '✚', color: '#28617d', accent: '#a1e9ef', mode: 'visits', threshold: 6, reward: 'Membership milestone', unit: 'visits' },
  { id: 'retail', category: 'Retail', name: 'Shop & save', symbol: '✦', color: '#393777', accent: '#d3caff', mode: 'points', threshold: 100, reward: 'PKR 500 voucher', unit: 'points' },
  { id: 'gym', category: 'Gym', name: 'Move club', symbol: '⚡', color: '#293440', accent: '#cdf46c', mode: 'visits', threshold: 10, reward: 'Guest day pass', unit: 'visits' },
  { id: 'bakery', category: 'Bakery', name: 'Fresh rewards', symbol: '🥐', color: '#7c493a', accent: '#f8d3ae', mode: 'stamps', threshold: 6, reward: 'Free pastry', unit: 'stamps' },
  { id: 'other', category: 'Other', name: 'Your rewards', symbol: '★', color: '#174b76', accent: '#d4eafa', mode: 'stamps', threshold: 10, reward: 'Special reward', unit: 'stamps' }
];

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const nowIso = () => new Date().toISOString();
export const agoIso = (days) => new Date(Date.now() - days * 86400000).toISOString();
export const uid = () => randomUUID().replaceAll('-', '').slice(0, 18);
export const cardToken = () => 'LL-' + randomBytes(12).toString('hex').toUpperCase();
export const cleanText = (v, n = 100) => String(v ?? '').trim().slice(0, n);
export const cleanHex = (v, fallback) => (/^#[0-9a-fA-F]{6}$/.test(String(v || '')) ? String(v) : fallback);
export const clampInt = (v, min, max) => Math.min(max, Math.max(min, Math.round(Number(v) || min)));

export function defaultCampaigns() {
  return { inactive: true, days: 21, birthday: true, referral: true, nearby: false, bonus: 1, radius: 300 };
}

export function buildBusinessRecord(name, templateId, id = uid(), location = 'Lahore') {
  const t = TEMPLATES.find((x) => x.id === templateId) || TEMPLATES[0];
  const ts = nowIso();
  return {
    id,
    name: cleanText(name, 70) || t.name,
    template: t.id,
    category: t.category,
    designStyle: 'classic',
    plan: 'Starter',
    status: 'active',
    program: t.name,
    symbol: t.symbol,
    color: t.color,
    accent: t.accent,
    logo: '',
    location: cleanText(location, 70) || 'Lahore',
    branches: 1,
    mode: t.mode,
    unit: t.unit,
    threshold: t.threshold,
    reward: t.reward,
    campaigns: defaultCampaigns(),
    retentionDays: 365,
    createdAt: ts,
    updatedAt: ts
  };
}

export async function seedStagingDemo(db) {
  const countRow = await db.queryOne('SELECT COUNT(*) AS cnt FROM businesses');
  if (Number(countRow?.cnt || 0) > 0) return false;

  const demos = [
    buildBusinessRecord('The Daily Brew', 'cafe', 'brew-demo', 'Lahore'),
    buildBusinessRecord('Bloom Studio', 'salon', 'bloom-demo', 'Karachi'),
    buildBusinessRecord('Northside Fitness', 'gym', 'gym-demo', 'Islamabad')
  ];

  await db.withTransaction(async (tx) => {
    for (const b of demos) {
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
    }

    const names = ['Ayesha Khan', 'Shoaib Malik', 'Zayn Ahmed', 'Hamza Ali', 'Sana Iqbal', 'Bilal Hussain', 'Maria Shah', 'Usman Raza'];
    const balances = [5, 7, 2, 8, 1, 4, 0, 3];
    const joinedOffsets = [45, 42, 39, 36, 33, 30, 27, 24];
    const lastOffsets = [2, 3, 5, 1, 28, 35, 8, 25];

    for (let i = 0; i < names.length; i++) {
      const cid = uid();
      const contact = `demo-${i + 1}@example.test`;
      const joinedAt = agoIso(joinedOffsets[i]);
      const lastAt = agoIso(lastOffsets[i]);
      const bal = balances[i];

      await tx.execute(
        `INSERT INTO customers (id, business_id, name, contact, contact_lower, code, balance, visits, birthday, referred_by, referral_awarded, birthday_year, consent_at, joined_at, last_visit_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', '', 0, 0, ?, ?, ?)`,
        [cid, 'brew-demo', names[i], contact, contact, cardToken(), bal, bal, joinedAt, joinedAt, lastAt]
      );

      for (let j = 0; j < bal; j++) {
        await tx.execute(
          `INSERT INTO loyalty_events (id, business_id, customer_id, actor_user_id, operation_id, kind, amount, balance_after, note, created_at)
           VALUES (?, ?, ?, NULL, ?, 'earn', 1, ?, 'Demo purchase', ?)`,
          [uid(), 'brew-demo', cid, `seed-${cid}-${j}`, j + 1, agoIso(Math.max(1, Math.floor((i + j) * 1.3)))]
        );
      }
    }
  });
  return true;
}
