import { createConfiguredDb, runMigrations } from '../server/db.js';
import { seedStagingDemo } from '../server/catalog.js';

const db = await createConfiguredDb(process.env);
try {
  const ran = await runMigrations(db);
  console.log(`Migrations complete (${db.dialect}):`, ran.length ? ran.join(', ') : 'already up to date');
  if (String(process.env.SEED_DEMO || '').toLowerCase() === 'true') {
    const seeded = await seedStagingDemo(db);
    console.log(seeded ? 'Staging sample data seeded.' : 'Staging sample data skipped (businesses already exist).');
  }
} finally {
  await db.close();
}
