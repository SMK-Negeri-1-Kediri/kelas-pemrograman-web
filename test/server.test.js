const assert = require('node:assert/strict');
const http = require('node:http');
const { after, before, test } = require('node:test');
const app = require('../server');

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
