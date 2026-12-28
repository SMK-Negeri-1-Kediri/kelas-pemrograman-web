# AGENTS.md

Panduan untuk agen AI dan kontributor otomatis di repo ini.

## Tentang repo

Template awal kelas pemrograman web SMK Negeri 1 Kediri (HTML, CSS,
JavaScript, Express). Jaga materi tetap sederhana dan berbahasa
Indonesia; jangan mengarang kurikulum, nama kelas, atau URL resmi.

## Struktur

- `public/` — satu-satunya folder yang disajikan server lewat HTTP.
- `server.js` — server Express, mengekspor `app`, listen hanya bila
  dijalankan langsung. Default `HOST=127.0.0.1`, `PORT=3000`.
- `test/` — test `node:test` tanpa dependensi tambahan.
- `docker-compose.yml` + `Dockerfile` — jalur Docker; MySQL belum
  dipakai aplikasi.
- `.devcontainer/` — Codespaces/devcontainer berbasis Node 22 + pnpm.

## Perintah

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm test
pnpm start
```

Package manager resmi adalah pnpm (lihat `packageManager` di
`package.json`). Jangan memakai npm dan jangan membuat
`package-lock.json`.

## Aturan

- CI hanya Woodpecker ci.dijoki.in (`.woodpecker.yaml`). Jangan membuat
  workflow GitHub Actions dan jangan menyalakan Actions.
- Jangan commit `node_modules/`, `.env`, password, atau token.
  Kredensial contoh hanya placeholder di `.env.example`.
- Jangan menyajikan file di luar `public/` lewat server.
- `allowBuilds` di `pnpm-workspace.yaml` kosong; tambah entri hanya
  untuk paket yang terbukti butuh build script dan sudah ditinjau.
- Issue wajib berisi bukti yang bisa dicek ulang: path file dan nomor
  baris, output perintah, atau hash commit. Nilai secret selalu
  disamarkan.
- Keputusan kurikulum, rotasi kredensial, penghapusan branch, dan
  upgrade mayor dependensi adalah keputusan pemilik/guru; tulis sebagai
  saran di issue, jangan kerjakan sepihak.
- Bila alur menjalankan berubah, perbarui README di commit yang sama.
