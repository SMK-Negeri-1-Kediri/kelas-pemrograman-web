const tombol = document.getElementById('tombol-sapa');
const pesan = document.getElementById('pesan');
let jumlahKlik = 0;

tombol.addEventListener('click', () => {
  jumlahKlik += 1;
  pesan.textContent = `Tombol diklik ${jumlahKlik} kali. JavaScript di halaman ini bekerja!`;
});
