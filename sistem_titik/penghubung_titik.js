/* Penghubung antarmuka ruang titik dua ke mesin inti bersama. */
(function () {
  'use strict';
  const status = document.getElementById('status');
  const alamat = document.getElementById('alamat');
  const hasilAlamat = document.getElementById('hasilAlamat');
  const angkaA = document.getElementById('angkaA');
  const angkaB = document.getElementById('angkaB');
  const operasi = document.getElementById('operasi');
  const hasilBiner = document.getElementById('hasilBiner');

  function tampilkan(elemen, pesan) {
    elemen.textContent = pesan;
  }

  function jalankan() {
    if (!window.PBTitik) {
      tampilkan(status, 'MESIN TIDAK TERSEDIA. Periksa jalur pemuatan mesin inti.');
      return;
    }
    const pemeriksaan = window.PBTitik.periksa();
    tampilkan(status, pemeriksaan.status + ' · Versi ' + pemeriksaan.versi +
      ' · ' + pemeriksaan.pengujianLulus + '/' + pemeriksaan.jumlahPengujian + ' pengujian lulus.');
  }

  function terjemahkan() {
    try {
      const hasil = window.PBTitik.uraikanAlamat(alamat.value);
      tampilkan(hasilAlamat, hasil.alamatAsal + ' → ' + hasil.alamatTujuan);
    } catch (kesalahan) {
      tampilkan(hasilAlamat, 'ALAMAT DITOLAK: ' + kesalahan.message);
    }
  }

  function hitung() {
    try {
      const mesin = window.PBTitik.biner;
      const a = angkaA.value.trim();
      const b = angkaB.value.trim();
      const jenis = operasi.value;
      const hasil = mesin.operasi(jenis, a, b);
      const teks = typeof hasil === 'object'
        ? 'Hasil: ' + hasil.hasil + ' · Sisa: ' + hasil.sisa
        : 'Hasil biner: ' + hasil;
      tampilkan(hasilBiner, teks + ' · Desimal: ' + mesin.keDesimal(
        typeof hasil === 'object' ? hasil.hasil : hasil
      ));
    } catch (kesalahan) {
      tampilkan(hasilBiner, 'PERHITUNGAN DITOLAK: ' + kesalahan.message);
    }
  }

  document.getElementById('terjemahkan').addEventListener('click', terjemahkan);
  document.getElementById('hitung').addEventListener('click', hitung);
  const jalurMesin = '../../.planetbintang/sistem_titik/mesin_titik.js';
  const skrip = document.createElement('script');
  skrip.src = jalurMesin;
  skrip.onload = jalankan;
  skrip.onerror = function () {
    tampilkan(status, 'GAGAL MEMUAT MESIN INTI DARI ' + jalurMesin);
  };
  document.head.appendChild(skrip);
})();
