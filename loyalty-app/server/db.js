import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

function splitStatements(sql) {
  return sql
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function createMySqlDb(cfg) {
  const rawHost = String(cfg.host || '127.0.0.1').trim();
  // Node.js 17+ resolves 'localhost' to IPv6 ::1 which Hostinger MySQL rejects; force IPv4 127.0.0.1 unless explicitly overridden
  const host = (rawHost === 'localhost' && !cfg.allowLocalhostSocket) ? '127.0.0.1' : rawHost;
  const pool = mysql.createPool({
    host,
    port: Number(cfg.port || 3306),
    user: cfg.user,
    password: cfg.password,
    database: cfg.database,
    waitForConnections: true,
    connectionLimit: Number(cfg.connectionLimit || 10),
    queueLimit: 0,
    charset: 'utf8mb4',
    ssl: cfg.ssl ? { rejectUnauthorized: false } : undefined
  });

  const wrapConn = (conn) => ({
    dialect: 'mysql',
    async query(sql, params = []) {
      const [rows] = await conn.execute(sql, params);
      return rows;
    },
    async queryOne(sql, params = []) {
      const [rows] = await conn.execute(sql, params);
      return rows[0] || null;
    },
    async queryOneForUpdate(sql, params = []) {
      const [rows] = await conn.execute(sql + ' FOR UPDATE', params);
      return rows[0] || null;
    },
    async execute(sql, params = []) {
      const [res] = await conn.execute(sql, params);
      return { affectedRows: Number(res.affectedRows || 0) };
    }
  });

  const base = wrapConn(pool);
  return {
    ...base,
    async ping() {
      await pool.query('SELECT 1 AS ok');
      return true;
    },
    async withTransaction(fn) {
      const conn = await pool.getConnection();
      try {
        await conn.beginTransaction();
        const result = await fn(wrapConn(conn));
        await conn.commit();
        return result;
      } catch (err) {
        try { await conn.rollback(); } catch {}
        throw err;
      } finally {
        conn.release();
      }
    },
    async close() {
      await pool.end();
    }
  };
}

export async function createSqliteDb(filePath = ':memory:') {
  const { DatabaseSync } = await import('node:sqlite');
  const rawDb = new DatabaseSync(filePath);
  rawDb.exec('PRAGMA foreign_keys = ON;');
  if (filePath !== ':memory:') {
    rawDb.exec('PRAGMA journal_mode = WAL;');
  }

  let txDepth = 0;
  let txQueue = Promise.resolve();

  const runner = {
    dialect: 'sqlite',
    async query(sql, params = []) {
      return rawDb.prepare(sql).all(...params);
    },
    async queryOne(sql, params = []) {
      return rawDb.prepare(sql).get(...params) || null;
    },
    async queryOneForUpdate(sql, params = []) {
      return rawDb.prepare(sql).get(...params) || null;
    },
    async execute(sql, params = []) {
      const r = rawDb.prepare(sql).run(...params);
      return { affectedRows: Number(r.changes || 0) };
    }
  };

  return {
    ...runner,
    async ping() {
      rawDb.prepare('SELECT 1 AS ok').get();
      return true;
    },
    async withTransaction(fn) {
      // Serialize concurrent transactions cleanly on single-writer SQLite
      const run = txQueue.then(async () => {
        const outer = txDepth === 0;
        txDepth++;
        if (outer) rawDb.exec('BEGIN IMMEDIATE');
        try {
          const result = await fn(runner);
          if (outer) rawDb.exec('COMMIT');
          return result;
        } catch (err) {
          if (outer) {
            try { rawDb.exec('ROLLBACK'); } catch {}
          }
          throw err;
        } finally {
          txDepth--;
        }
      });
      txQueue = run.catch(() => {});
      return run;
    },
    async close() {
      rawDb.close();
    }
  };
}

export async function runMigrations(db) {
  const dir = resolve(ROOT, 'migrations', db.dialect);
  const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();
  if (files.length === 0) return [];

  // Ensure schema_migrations exists before querying it
  const firstSql = await readFile(resolve(dir, files[0]), 'utf8');
  for (const stmt of splitStatements(firstSql)) {
    if (/CREATE TABLE IF NOT EXISTS\s+schema_migrations/i.test(stmt)) {
      await db.execute(stmt);
      break;
    }
  }

  const appliedRows = await db.query('SELECT version FROM schema_migrations');
  const applied = new Set(appliedRows.map((r) => r.version));
  const ran = [];

  for (const file of files) {
    if (applied.has(file)) continue;
    const sql = await readFile(resolve(dir, file), 'utf8');
    for (const stmt of splitStatements(sql)) {
      await db.execute(stmt);
    }
    await db.execute('INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)', [file, new Date().toISOString()]);
    ran.push(file);
  }
  return ran;
}

export function resolveMySqlConfig(env = process.env) {
  const dbUrl = String(env.DATABASE_URL || '').trim();
  if (dbUrl && /^mysql2?:\/\//i.test(dbUrl)) {
    const u = new URL(dbUrl);
    return {
      dialect: 'mysql',
      host: decodeURIComponent(u.hostname || '127.0.0.1'),
      port: Number(u.port || 3306),
      user: decodeURIComponent(u.username || ''),
      password: decodeURIComponent(u.password || ''),
      database: decodeURIComponent(u.pathname.replace(/^\//, '')),
      ssl: env.DB_SSL === 'true' || u.searchParams.get('ssl') === 'true',
      allowLocalhostSocket: env.DB_ALLOW_LOCALHOST_SOCKET === 'true'
    };
  }
  const dialect = String(env.DB_DIALECT || (env.DB_NAME ? 'mysql' : 'sqlite')).toLowerCase();
  return {
    dialect,
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER || '',
    password: env.DB_PASSWORD || '',
    database: env.DB_NAME || '',
    ssl: env.DB_SSL === 'true',
    allowLocalhostSocket: env.DB_ALLOW_LOCALHOST_SOCKET === 'true'
  };
}

export async function createConfiguredDb(env = process.env) {
  const cfg = resolveMySqlConfig(env);
  if (cfg.dialect === 'mysql') {
    if (!cfg.database || !cfg.user) {
      throw new Error('MySQL configuration missing: set DATABASE_URL or DB_HOST, DB_NAME, DB_USER, DB_PASSWORD.');
    }
    return createMySqlDb(cfg);
  }
  return createSqliteDb(env.SQLITE_PATH || ':memory:');
}
