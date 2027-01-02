const assert = require('node:assert/strict');
const http = require('node:http');
const { after, before, test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const app = require('../server');
const { parseHost, parsePort } = require('../server');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((err) => (err ? reject(err) : resolve())),
  );
});

function get(path) {
  return new Promise((resolve, reject) => {
    http
      .get(`${baseUrl}${path}`, (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
      })
      .on('error', reject);
  });
}

test('halaman utama dan aset publik tersaji', async () => {
  const home = await get('/');
  assert.equal(home.status, 200);
  assert.match(home.body, /Kelas Pemrograman Web/);
  assert.equal(home.headers['x-content-type-options'], 'nosniff');

  assert.equal((await get('/style.css')).status, 200);
  assert.equal((await get('/script.js')).status, 200);
});

test('file root repo tidak tersaji lewat HTTP', async () => {
  for (const path of ['/server.js', '/package.json', '/docker-compose.yml', '/pnpm-lock.yaml']) {
    assert.equal((await get(path)).status, 404, `${path} harus 404`);
  }
});

test('rute tak dikenal menjawab 404', async () => {
  assert.equal((await get('/tidak-ada')).status, 404);
});

test('header keamanan terpasang di halaman utama', async () => {
  const home = await get('/');
  assert.match(home.headers['content-security-policy'], /default-src 'self'/);
  assert.equal(home.headers['referrer-policy'], 'no-referrer');
  assert.equal(home.headers['x-frame-options'], 'DENY');
  assert.equal(home.headers['x-powered-by'], undefined);
});

test('404 berbadan teks jelas dan metode POST tidak menyajikan file', async () => {
  const missing = await get('/tidak-ada');
  assert.match(missing.headers['content-type'], /text\/plain/);
  assert.match(missing.body, /404/);

  const postStatus = await new Promise((resolve, reject) => {
    const req = http.request(`${baseUrl}/`, { method: 'POST' }, (res) => {
      res.resume();
      res.on('end', () => resolve(res.statusCode));
    });
    req.on('error', reject);
    req.end();
  });
  assert.equal(postStatus, 404);
});

test('traversal ter-encode dan dotfile tidak bocor', async () => {
  for (const path of ['/%2e%2e/server.js', '/..%2fserver.js', '/.env', '/.git/config']) {
    assert.equal((await get(path)).status, 404, `${path} harus 404`);
  }
});

test('favicon tersaji agar console bersih', async () => {
  assert.equal((await get('/favicon.svg')).status, 200);
});

test('parsePort dan parseHost memvalidasi konfigurasi', () => {
  assert.equal(parsePort(undefined), 3000);
  assert.equal(parsePort('8080'), 8080);
  assert.throws(() => parsePort('abc'), /PORT tidak valid/);
  assert.throws(() => parsePort('99999'), /PORT tidak valid/);
  assert.throws(() => parsePort('3.5'), /PORT tidak valid/);
  assert.equal(parseHost(undefined), '127.0.0.1');
  assert.equal(parseHost(' 0.0.0.0 '), '0.0.0.0');
  assert.throws(() => parseHost('   '), /HOST tidak boleh kosong/);
});

test('HEAD halaman utama 200 tanpa badan, cache header terpasang', async () => {
  const head = await new Promise((resolve, reject) => {
    const req = http.request(`${baseUrl}/`, { method: 'HEAD' }, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.end();
  });
  assert.equal(head.status, 200);
  assert.equal(head.body, '');
  assert.equal(head.headers['cache-control'], 'no-cache');
  const css = await get('/style.css');
  assert.equal(css.headers['cache-control'], 'public, max-age=3600');
});

test('script.js tombol sapa menghitung klik (DOM palsu)', () => {
  const listeners = {};
  const tombol = { addEventListener: (ev, fn) => { listeners[ev] = fn; } };
  const pesan = { textContent: '' };
  const document = {
    getElementById: (id) => (id === 'tombol-sapa' ? tombol : pesan),
  };
  const code = fs.readFileSync(path.join(__dirname, '..', 'public', 'script.js'), 'utf8');
  vm.runInNewContext(code, { document });
  listeners.click();
  listeners.click();
  assert.match(pesan.textContent, /diklik 2 kali/);
});
