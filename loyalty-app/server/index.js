import { createConfiguredDb, runMigrations } from './db.js';
import { seedStagingDemo } from './catalog.js';
import { bootstrapSuperAdmin } from './auth.js';
import { createApp } from './app.js';

async function main() {
  const db = await createConfiguredDb(process.env);
  await runMigrations(db);

  if (String(process.env.SEED_DEMO || '').toLowerCase() === 'true') {
    await seedStagingDemo(db);
  }

  // Optional automated one-time Super Admin bootstrap when BOTH ADMIN_EMAIL & ADMIN_BOOTSTRAP_PASSWORD env vars are supplied
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_BOOTSTRAP_PASSWORD) {
    try {
      await bootstrapSuperAdmin(db, {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_BOOTSTRAP_PASSWORD,
        name: process.env.ADMIN_NAME || 'Platform Owner'
      });
      console.log('Super Admin bootstrapped for', process.env.ADMIN_EMAIL);
    } catch (err) {
      if (err.status !== 403) {
        console.warn('Super Admin bootstrap notice:', err.message);
      }
    }
  }

  const port = Number(process.env.PORT || 3000);
  const app = createApp(db, { env: process.env });
  const server = app.listen(port, () => {
    console.log(`LoyalLoop Express + ${db.dialect.toUpperCase()} listening on port ${port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      try { await db.close(); } catch {}
      process.exit(0);
    });
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

main().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
