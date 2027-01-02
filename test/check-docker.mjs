// Pemeriksaan struktur Docker/Compose yang bisa jalan di CI Woodpecker
// tanpa daemon Docker. Bukan pengganti `docker compose config` lokal.
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

assert.ok(existsSync('Dockerfile'), 'Dockerfile root harus ada');
const dockerfile = readFileSync('Dockerfile', 'utf8');
assert.match(dockerfile, /^USER node$/m, 'container harus non-root');
assert.match(dockerfile, /--frozen-lockfile/, 'install harus frozen');

const compose = readFileSync('docker-compose.yml', 'utf8');
assert.match(compose, /"127\.0\.0\.1:3000:3000"/, 'web hanya localhost');
assert.match(compose, /"127\.0\.0\.1:3306:3306"/, 'db hanya localhost');
assert.match(compose, /profiles: \["db"\]/, 'db opsional lewat profile');
assert.match(compose, /read_only: true/, 'web read_only');
assert.match(compose, /cap_drop:/, 'web cap_drop');
assert.doesNotMatch(compose, /^\s*MYSQL_(ROOT_)?PASSWORD:\s*[^$\s]/m, 'password DB dari env');
console.log('check-docker: ok');
