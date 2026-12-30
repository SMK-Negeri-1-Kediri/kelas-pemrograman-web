const tombol = document.getElementById('tombol-sapa');
const pesan = document.getElementById('pesan');
let jumlahKlik = 0;

// Periksa dulu elemennya ada: ID bisa berubah saat latihan, halaman
// tidak boleh berhenti error hanya karena satu elemen hilang.
if (tombol && pesan) {
  tombol.addEventListener('click', () => {
    jumlahKlik += 1;
    pesan.textContent = `Tombol diklik ${jumlahKlik} kali. JavaScript di halaman ini bekerja!`;
  });
}
