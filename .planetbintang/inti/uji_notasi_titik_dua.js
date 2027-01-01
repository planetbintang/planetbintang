/* Pengujian mesin notasi titik dan titik dua PlanetBintang. */
'use strict';
const assert = require('node:assert/strict');
const mesin = require('./mesin_notasi_titik_dua.js');

function jalankan() {
  const halaman = 'https://planetbintang.github.io/';
  const domain = 'https://planetbintang.com/';
  const uji = [];
  function periksa(nama, fungsi) {
    fungsi();
    uji.push(nama);
  }

  periksa('alias titik menuju halaman', () => assert.equal(mesin.uraikan('.').alamat, halaman));
  periksa('alias titik dua dikenali sebagai pemisah', () => assert.equal(mesin.uraikan(':').jenis, 'PEMISAH'));
  periksa('identitas planetbintang menuju halaman', () => assert.equal(mesin.uraikan('planetbintang').alamat, halaman));
  periksa('identitas halaman lengkap menuju halaman', () => assert.equal(mesin.uraikan('planetbintang/planetbintang.github.io').alamat, halaman));
  periksa('protokol PB halaman menuju halaman', () => assert.equal(mesin.uraikan('pb://planetbintang').alamat, halaman));
  periksa('protokol PB domain menuju domain', () => assert.equal(mesin.uraikan('pb://planetbintang.com').alamat, domain));
  periksa('alias com.planetbintang menuju domain', () => assert.equal(mesin.uraikan('pb://com.planetbintang').alamat, domain));
  periksa('alamat HTTPS halaman diterima', () => assert.equal(mesin.uraikan(halaman).alamat, halaman));
  periksa('alamat HTTPS domain diterima', () => assert.equal(mesin.uraikan(domain).alamat, domain));
  periksa('jalur halaman dipertahankan', () => assert.equal(mesin.uraikan('pb://planetbintang/galeri').alamat, halaman + 'galeri'));
  periksa('jalur domain dipertahankan', () => assert.equal(mesin.uraikan('pb://planetbintang.com/layanan').alamat, domain + 'layanan'));
  periksa('penjumlahan biner', () => assert.equal(mesin.biner.tambah('1', '1'), '10'));
  periksa('pengurangan biner', () => assert.equal(mesin.biner.kurang('10', '1'), '1'));
  periksa('perkalian biner', () => assert.equal(mesin.biner.kali('10', '11'), '110'));
  periksa('pembagian dan sisa biner', () => assert.deepEqual(mesin.biner.bagi('111', '10'), { hasil: '11', sisa: '1' }));
  periksa('konversi biner ke desimal', () => assert.equal(mesin.biner.keDesimal('1111'), '15'));
  periksa('konversi desimal ke biner', () => assert.equal(mesin.biner.dariDesimal('15'), '1111'));
  periksa('perbandingan biner', () => assert.equal(mesin.biner.bandingkan('100', '11'), 1));
  periksa('lintasan keluar akar ditolak', () => assert.throws(() => mesin.uraikan('pb://planetbintang/../../rahasia')));
  periksa('host asing ditolak', () => assert.throws(() => mesin.uraikan('pb://alamat-asing')));
  periksa('HTTP tidak aman ditolak', () => assert.throws(() => mesin.uraikan('http://planetbintang.com')));
  periksa('pembagian nol ditolak', () => assert.throws(() => mesin.biner.bagi('10', '0')));
  periksa('digit biner tidak sah ditolak', () => assert.throws(() => mesin.biner.tambah('102', '1')));

  const hasilMandiri = mesin.periksa();
  assert.equal(hasilMandiri.status, 'LULUS');
  return Object.freeze({
    sistem: mesin.nama,
    versi: mesin.versi,
    status: 'LULUS',
    jumlahPengujian: uji.length + 1,
    daftarPengujian: uji.concat(['pemeriksaan mandiri mesin'])
  });
}

if (require.main === module) {
  const hasil = jalankan();
  process.stdout.write(JSON.stringify(hasil, null, 2) + '\n');
}
module.exports = jalankan;
