# Kelas Pemrograman Web

Template awal kelas pemrograman web SMK Negeri 1 Kediri: HTML, CSS,
JavaScript, dan server Express sederhana. Repo ini titik mulai latihan,
bukan kurikulum lengkap; urutan materi mengikuti arahan guru.

## Status

- Starter/template awal yang bisa dijalankan.
- Halaman contoh berbahasa Indonesia dengan satu interaksi JavaScript.
- Service MySQL di `docker-compose.yml` disiapkan untuk materi berikutnya
  dan **belum dipakai aplikasi saat ini**.

## Prasyarat

- Node.js 20 atau lebih baru (image CI/Docker/devcontainer memakai Node 22).
- pnpm sesuai field `packageManager` di `package.json`. Cara termudah:
  aktifkan Corepack (`corepack enable`), pnpm akan mengikuti versi itu.

## Menjalankan

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm start
```

Buka <http://127.0.0.1:3000>. Server secara bawaan hanya mendengarkan
`127.0.0.1`; atur `HOST` dan `PORT` lewat environment bila perlu,
misalnya `HOST=0.0.0.0 PORT=8080 pnpm start` untuk akses dari jaringan
lokal (lakukan hanya bila memang disengaja).

Menjalankan test:

```bash
pnpm test
```

## Struktur

| Path | Fungsi |
| --- | --- |
| `public/index.html` | Struktur dan isi halaman |
| `public/style.css` | Tampilan halaman |
| `public/script.js` | Interaksi JavaScript di browser |
| `server.js` | Server Express; hanya menyajikan folder `public/` |
| `test/server.test.js` | Test server dengan `node:test` |
| `docker-compose.yml` | Menjalankan web (dan MySQL persiapan) lewat Docker |
| `.devcontainer/` | Lingkungan GitHub Codespaces/devcontainer |

Hanya isi `public/` yang bisa diakses lewat HTTP. File seperti
`server.js`, `package.json`, dan `docker-compose.yml` sengaja tidak
disajikan server.

## Latihan pertama

1. Ubah judul dan teks di `public/index.html`.
2. Ubah warna latar/tombol di `public/style.css`.
3. Ubah pesan klik di `public/script.js`.
4. Muat ulang halaman dan periksa hasilnya. Jalankan `pnpm test`
   untuk memastikan server tetap sehat.

Checklist berhasil:

- [ ] Judul/teks halaman berubah sesuai editan `public/index.html`.
- [ ] Warna berubah sesuai editan `public/style.css`, dan teks tetap
      mudah dibaca (jaga kontras teks terhadap latar minimal 4.5:1
      saat mengubah warna).
- [ ] Klik tombol memunculkan pesan hitungan klik dari
      `public/script.js`.
- [ ] `pnpm test` lolos semua.

## Troubleshooting

| Gejala | Penyebab umum | Solusi |
| --- | --- | --- |
| `pnpm: command not found` | Corepack belum aktif | Jalankan `corepack enable`, lalu buka terminal baru |
| Error versi Node/pnpm | Node terlalu lama | Cek `node -v` (perlu 20+) dan `pnpm -v` |
| `EADDRINUSE` / port 3000 terpakai | Program lain memakai port 3000 | Tutup program itu, atau jalankan `PORT=8080 pnpm start` lalu buka port 8080 |
| `PORT tidak valid` | Nilai `PORT` bukan angka 1-65535 | Perbaiki, misalnya `PORT=8080 pnpm start` |
| Halaman tidak berubah | Browser cache / file yang diedit salah | Muat ulang paksa (Ctrl+Shift+R) dan cek file di `public/` |
| Tombol tidak bereaksi | JavaScript nonaktif atau ID elemen berubah | Aktifkan JavaScript; pastikan ID `tombol-sapa` dan `pesan` cocok antara HTML dan `script.js` |

## Docker

```bash
docker compose up --build web
```

Lalu buka <http://127.0.0.1:3000>. Port web hanya diterbitkan ke
localhost secara bawaan; mengubahnya ke akses LAN adalah keputusan
sadar guru/pengelola (pertimbangkan reverse proxy/TLS).

Service database bersifat opsional (profile `db`, tidak ikut `docker compose up` bawaan) dan belum dipakai aplikasi. Bila ingin
menjalankannya, salin `.env.example` menjadi `.env`, isi password yang
kuat, lalu jalankan `docker compose --profile db up db`. File `.env` tidak boleh
di-commit, dan MySQL hanya diterbitkan ke `127.0.0.1:3306`.

## Berkontribusi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md). Laporkan masalah lewat issue
dengan bukti: langkah reproduksi, perintah yang dijalankan, dan output
error. Jangan pernah menempel password atau token di issue.

## Lisensi

[MIT](LICENSE). Materi pihak ketiga, bila kelak ditambahkan, tetap
mengikuti lisensi pemiliknya dan harus ditandai dengan jelas.

## Devcontainer

Image devcontainer memasang dependensi saat build agar cache layer
terpakai, lalu `postCreateCommand` memasang lagi sesudah workspace
di-mount (mount menimpa `node_modules` dari image) — install kedua
memang disengaja, bukan duplikasi yang bisa asal dihapus. Ekstensi
Prettier memakai `.prettierrc.json`; ESLint sengaja tidak
direkomendasikan sampai guru memilih tooling lint.
