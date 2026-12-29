import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createConfiguredDb } from '../server/db.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const TABLES = ['businesses', 'users', 'role_grants', 'customers', 'loyalty_events', 'campaign_runs', 'audit_logs'];

export async function exportSnapshot(db) {
  const data = {};
  for (const t of TABLES) {
    data[t] = await db.query(`SELECT * FROM ${t}`);
  }
  const payload = { version: 1, dialect: db.dialect, exportedAt: new Date().toISOString(), tables: data };
  const bodyStr = JSON.stringify(payload.tables);
  payload.sha256 = createHash('sha256').update(bodyStr).digest('hex');
  return payload;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const db = await createConfiguredDb(process.env);
  try {
    const snap = await exportSnapshot(db);
    const outDir = resolve(ROOT, 'backups');
    await mkdir(outDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outFile = process.argv[2] ? resolve(process.argv[2]) : resolve(outDir, `loyalloop-backup-${stamp}.json`);
    await writeFile(outFile, JSON.stringify(snap, null, 2), 'utf8');
    console.log('Backup written:', outFile, 'sha256=' + snap.sha256);
  } finally {
    await db.close();
  }
}
