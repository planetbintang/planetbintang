/* Pengujian otomatis mesin sistem titik. Dapat dijalankan di peramban. */
(function (global) {
  'use strict';
  const mesin = global.PBTitik;
  if (!mesin) throw new Error('Mesin PBTitik belum dimuat.');

  const hasil = [];
  function uji(nama, fungsi) {
    try {
      const nilai = fungsi();
      if (nilai !== true) throw new Error('Hasil pengujian tidak bernilai benar.');
      hasil.push(Object.freeze({ nama: nama, status: 'LULUS' }));
    } catch (kesalahan) {
      hasil.push(Object.freeze({ nama: nama, status: 'GAGAL', pesan: kesalahan.message }));
    }
  }
  function sama(aktual, harapan) {
    if (aktual !== harapan) throw new Error('Diharapkan ' + harapan + ', diperoleh ' + aktual);
    return true;
  }

  uji('Akar titik menuju GitHub Pages', function () {
    return sama(mesin.uraikanAlamat('.').alamatTujuan, 'https://planetbintang.github.io/');
  });
  uji('Akar titik dua menuju GitHub Pages', function () {
    return sama(mesin.uraikanAlamat(':').alamatTujuan, 'https://planetbintang.github.io/');
  });
  uji('Skema PB menuju GitHub Pages', function () {
    return sama(mesin.uraikanAlamat('pb://planetbintang').alamatTujuan, 'https://planetbintang.github.io/');
  });
  uji('Domain com.planetbintang', function () {
    return sama(mesin.uraikanAlamat('pb://com.planetbintang').alamatTujuan, 'https://planetbintang.com/');
  });
  uji('Pemetaan jalur aplikasi', function () {
    return sama(mesin.uraikanAlamat('pb://planetbintang/galeri').alamatTujuan, 'https://planetbintang.github.io/galeri');
  });
  uji('Penjumlahan biner', function () { return sama(mesin.biner.tambah('1010', '10'), '1100'); });
  uji('Pengurangan biner', function () { return sama(mesin.biner.kurang('1010', '10'), '1000'); });
  uji('Perkalian biner', function () { return sama(mesin.biner.kali('101', '11'), '1111'); });
  uji('Pembagian biner', function () { return sama(mesin.biner.bagi('1100', '10').hasil, '110'); });
  uji('Sisa pembagian biner', function () { return sama(mesin.biner.bagi('1101', '10').sisa, '1'); });
  uji('Konversi ke desimal', function () { return sama(mesin.biner.keDesimal('11111111'), '255'); });
  uji('Konversi dari desimal', function () { return sama(mesin.biner.dariDesimal('256'), '100000000'); });
  uji('Penolakan lintasan keluar', function () {
    try { mesin.uraikanAlamat('pb://planetbintang/../rahasia'); }
    catch (kesalahan) { return true; }
    throw new Error('Lintasan keluar tidak ditolak.');
  });
  uji('Penolakan karakter biner tidak sah', function () {
    try { mesin.biner.tambah('102', '1'); }
    catch (kesalahan) { return true; }
    throw new Error('Karakter biner tidak sah diterima.');
  });
  uji('Penolakan pembagian dengan nol', function () {
    try { mesin.biner.bagi('101', '0'); }
    catch (kesalahan) { return true; }
    throw new Error('Pembagian dengan nol diterima.');
  });

  const lulus = hasil.filter(function (item) { return item.status === 'LULUS'; }).length;
  const laporan = Object.freeze({
    nama: 'PENGUJIAN SISTEM TITIK PLANETBINTANG',
    versi: mesin.versi,
    jumlah: hasil.length,
    lulus: lulus,
    gagal: hasil.length - lulus,
    status: lulus === hasil.length ? 'LULUS' : 'GAGAL',
    rincian: Object.freeze(hasil.slice()),
    waktu: new Date().toISOString()
  });

  global.PBTitikHasilUji = laporan;
  if (global.console) console.info('[PB TITIK] Hasil pengujian:', laporan);
  if (global.document) {
    global.document.dispatchEvent(new CustomEvent('pb:sistem_titik:pengujian', { detail: laporan }));
  }
})(window);
