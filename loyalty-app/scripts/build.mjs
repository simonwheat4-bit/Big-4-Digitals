import { mkdir, rm, cp, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = resolve(root, 'dist');

const result = spawnSync(process.execPath, ['scripts/assemble.mjs'], { cwd: root, stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status ?? 1);

await rm(dist, { recursive: true, force: true });
await mkdir(resolve(dist, 'server'), { recursive: true });
await cp(resolve(root, 'server'), resolve(dist, 'server'), { recursive: true });
await cp(resolve(root, 'migrations'), resolve(dist, 'migrations'), { recursive: true });
await cp(resolve(root, 'drizzle'), resolve(dist, 'drizzle'), { recursive: true });
await copyFile(resolve(root, 'package.json'), resolve(dist, 'package.json'));
console.log('Built dist/server/index.js, dist/migrations/, and legacy worker bundle.');
