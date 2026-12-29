import { createConfiguredDb, runMigrations } from '../server/db.js';
import { bootstrapSuperAdmin } from '../server/auth.js';

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_BOOTSTRAP_PASSWORD;
const name = process.env.ADMIN_NAME || 'Platform Owner';

if (!email || !password) {
  console.error('Set ADMIN_EMAIL and ADMIN_BOOTSTRAP_PASSWORD in your environment before running bootstrap-admin.');
  process.exit(1);
}

const db = await createConfiguredDb(process.env);
try {
  await runMigrations(db);
  const res = await bootstrapSuperAdmin(db, { email, password, name });
  console.log('Super Admin created cleanly:', res.email);
} finally {
  await db.close();
}
