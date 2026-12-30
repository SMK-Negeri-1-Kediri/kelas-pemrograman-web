# Keamanan

Jangan membuka issue publik untuk kerentanan atau secret yang ter-commit —
itu memperluas paparan sebelum sempat ditangani.

- Gunakan fitur **private vulnerability reporting** GitHub bila tersedia
  (tab Security repo ini), atau hubungi guru/pengelola repo secara privat.
- Sertakan bukti secukupnya (file/baris, langkah reproduksi) tanpa
  menyebarkan nilai secret itu sendiri.
- Bila password/token pernah ter-commit atau dipakai ulang di sistem
  nyata, anggap bocor dan rotasi; menghapus file saja tidak cukup karena
  riwayat Git tetap menyimpannya.

Laporan bug biasa dan bantuan latihan tetap lewat template issue.
