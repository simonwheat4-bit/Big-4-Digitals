import { createSqliteDb, runMigrations } from '../server/db.js';
import { seedStagingDemo } from '../server/catalog.js';
import { createApp } from '../server/app.js';

if (process.env.NODE_ENV === 'production') {
  throw new Error('The local demo server cannot start in production mode. Use npm start instead.');
}

const db = await createSqliteDb(':memory:');
await runMigrations(db);
await seedStagingDemo(db);

const port = Number(process.env.PORT || 3000);
const app = createApp(db, {
  env: { ...process.env, ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'admin@example.test', STAGING_LOCKDOWN: 'false' },
  devAutoAdmin: true
});

app.listen(port, '127.0.0.1', () => {
  console.log(`DEMO ONLY (automatic sample admin; in-memory SQLite) on http://127.0.0.1:${port}`);
});
