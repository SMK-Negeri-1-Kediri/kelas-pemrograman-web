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
app.use(
  express.static(path.join(__dirname, 'public'), {
    setHeaders(res, filePath) {
      // HTML selalu divalidasi ulang agar editan siswa langsung terlihat;
      // aset lain boleh di-cache singkat.
      res.set(
        'Cache-Control',
        filePath.endsWith('.html') ? 'no-cache' : 'public, max-age=3600',
      );
    },
  }),
);

app.use((req, res) => {
  res.status(404).type('text/plain').send('404 - Halaman tidak ditemukan');
});

// Handler error generik: jangan bocorkan stack trace ke pengunjung.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).type('text/plain').send('500 - Terjadi kesalahan di server');
});

function parsePort(value) {
  if (value === undefined || value === '') return 3000;
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `PORT tidak valid: "${value}". Isi angka bulat 1-65535, misalnya PORT=8080.`,
    );
  }
  return port;
}

function parseHost(value) {
  const host = (value || '127.0.0.1').trim();
  if (!host) throw new Error('HOST tidak boleh kosong, misalnya HOST=127.0.0.1.');
  return host;
}

if (require.main === module) {
  let port;
  let host;
  try {
    port = parsePort(process.env.PORT);
    host = parseHost(process.env.HOST);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
  const server = app.listen(port, host, () => {
    console.log(`Server berjalan di http://${host}:${port}`);
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(
        `Port ${port} sudah dipakai program lain. Tutup program itu atau ganti port, misalnya PORT=8080 pnpm start.`,
      );
    } else {
      console.error(`Server gagal berjalan: ${err.message}`);
    }
    process.exit(1);
  });
  // Berhenti dengan bersih saat Docker/terminal mengirim sinyal stop.
  for (const signal of ['SIGTERM', 'SIGINT']) {
    process.on(signal, () => {
      server.close(() => process.exit(0));
      if (server.closeIdleConnections) server.closeIdleConnections();
      setTimeout(() => process.exit(0), 10000).unref();
    });
  }
}

module.exports = app;
module.exports.parsePort = parsePort;
module.exports.parseHost = parseHost;
