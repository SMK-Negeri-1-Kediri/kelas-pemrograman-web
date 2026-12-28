# Berkontribusi

Terima kasih sudah membantu kelas pemrograman web ini. Repo ini template
awal untuk siswa dan guru; kontribusi yang paling berguna adalah
perbaikan yang jelas, kecil, dan terbukti.

## Menyiapkan lingkungan

Prasyarat: Node.js 20+ dan Corepack.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm test
pnpm start
```

Buka <http://127.0.0.1:3000>. Package manager resmi adalah pnpm;
jangan memakai npm agar lockfile tetap satu sumber kebenaran.

## Aturan main

- Buat branch dari `main`, commit kecil dengan pesan yang menjelaskan
  perubahan, lalu buka pull request.
- Jalankan `pnpm test` sebelum membuka PR dan sebutkan hasilnya.
- Jangan commit `node_modules/`, file `.env`, password, atau token.
  Untuk contoh konfigurasi gunakan placeholder di `.env.example`.
- Aset yang boleh diakses browser taruh di `public/`; file lain tidak
  disajikan server.
- Materi baru atau perubahan urutan belajar perlu persetujuan guru
  terlebih dahulu lewat issue.

## Melaporkan masalah

Gunakan template issue yang tersedia. Sertakan bukti: langkah
reproduksi, perintah yang dijalankan, output error, versi Node/pnpm,
dan tangkapan layar bila relevan. Jangan menempel password/token.
