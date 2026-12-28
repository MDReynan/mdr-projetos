import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 13)) {
  console.error('Use Node.js 22.13 ou superior.');
  process.exit(1);
}

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32' && command === 'npm',
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!existsSync(join(root, 'node_modules/vinext/dist/cli.js'))) {
  console.log('Instalando as dependencias para a demonstracao...');
  run('npm', ['ci']);
}

console.log('Preparando a demonstracao local...');
run('npm', ['run', 'build']);

// Initializes only the exported demo's initial schema and preserves saved local records.
const migration = readFileSync(join(root, 'drizzle/0000_jazzy_vertigo.sql'), 'utf8');
const runtime = join(root, '.sites-runtime');
mkdirSync(runtime, { recursive: true });
const localSchema = join(runtime, 'demo-schema.sql');
writeFileSync(localSchema, migration.replaceAll('CREATE TABLE ', 'CREATE TABLE IF NOT EXISTS '));
run(process.execPath, [
  '--import', './scripts/sites-env.mjs',
  './node_modules/wrangler/bin/wrangler.js',
  'd1', 'execute', 'DB', '--local',
  '--config', 'dist/server/wrangler.json',
  '--persist-to', '.wrangler/state', '--file', localSchema,
]);

console.log('\nAbra http://localhost:5173 quando o servidor estiver pronto.');
console.log('Mantenha esta janela aberta durante a demonstracao.\n');
run('npm', ['run', 'dev', '--', '--hostname', '127.0.0.1', '--strictPort']);
