const path = require('node:path');
const express = require('express');

const app = express();
app.disable('x-powered-by');

// Header keamanan dasar tanpa dependensi tambahan.
app.use((req, res, next) => {
  res.set({
    'Content-Security-Policy':
      "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
  });
  next();
});

// Hanya folder public/ yang boleh diakses lewat HTTP.
// File root seperti server.js, package.json, dan docker-compose.yml
// sengaja tidak disajikan.
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => {
  res.status(404).type('text/plain').send('404 - Halaman tidak ditemukan');
});

// Handler error generik: jangan bocorkan stack trace ke pengunjung.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).type('text/plain').send('500 - Terjadi kesalahan di server');
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '127.0.0.1';
  app.listen(port, host, () => {
    console.log(`Server berjalan di http://${host}:${port}`);
  });
}

module.exports = app;
