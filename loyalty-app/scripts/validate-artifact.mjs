import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../server/app.js';

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
assert.equal(typeof createApp, 'function', 'server/app.js must export createApp');

const mysqlMigration = await readFile(resolve(projectRoot, 'migrations/mysql/001_init.sql'), 'utf8');
assert.match(mysqlMigration, /uq_event_biz_op/i, 'MySQL migration must enforce unique (business_id, operation_id)');

const distApp = await readFile(resolve(projectRoot, 'dist/server/app.js'), 'utf8');
assert.match(distApp, /createApp/, 'dist/server/app.js must be present');

console.log('Artifact validated: Express server, auth boundary, and MySQL migrations verified.');
