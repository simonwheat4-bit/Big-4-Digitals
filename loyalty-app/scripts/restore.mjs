import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createConfiguredDb, runMigrations } from '../server/db.js';

const TABLES = ['businesses', 'users', 'role_grants', 'customers', 'loyalty_events', 'campaign_runs', 'audit_logs'];

export async function restoreSnapshot(db, snap) {
  if (!snap || !snap.tables) throw new Error('Invalid backup snapshot format.');
  const actualHash = createHash('sha256').update(JSON.stringify(snap.tables)).digest('hex');
  if (snap.sha256 && snap.sha256 !== actualHash) {
    throw new Error('Backup checksum mismatch — file may be corrupted.');
  }
  await db.withTransaction(async (tx) => {
    for (const t of [...TABLES].reverse()) {
      await tx.execute(`DELETE FROM ${t}`);
    }
    for (const t of TABLES) {
      const rows = snap.tables[t] || [];
      for (const row of rows) {
        const cols = Object.keys(row);
        if (cols.length === 0) continue;
        const placeholders = cols.map(() => '?').join(',');
        await tx.execute(`INSERT INTO ${t} (${cols.join(',')}) VALUES (${placeholders})`, cols.map((c) => row[c]));
      }
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: npm run restore -- backups/loyalloop-backup-....json');
    process.exit(1);
  }
  const snap = JSON.parse(await readFile(resolve(file), 'utf8'));
  const db = await createConfiguredDb(process.env);
  try {
    await runMigrations(db);
    await restoreSnapshot(db, snap);
    console.log('Restore completed cleanly from:', file);
  } finally {
    await db.close();
  }
}
