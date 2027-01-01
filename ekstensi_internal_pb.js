/* Mesin ekstensi internal PlanetBintang
 * Menyediakan registri, pemeriksaan struktur, penyimpanan lokal, dan ekspor.
 * Ekstensi PB tidak dieksekusi sebagai kode arbitrer.
 */
(function (global) {
  "use strict";

  const kunciPenyimpanan = "planetbintang.ekstensi.internal";
  const definisi = Object.freeze({
    AEEA: { nama: "Antarmuka dan fungsi", isi: "JSON", fungsi: "Deskripsi komponen antarmuka dan tindakan yang diizinkan." },
    AE: { nama: "Penyimpanan utama lokal", isi: "JSON", fungsi: "Rekaman data pada peramban pengguna." },
    EA: { nama: "Penyimpanan publik terpilih", isi: "JSON", fungsi: "Berkas yang disiapkan untuk ekspor atau penerbitan." },
    IEJE: { nama: "Penghubung komponen", isi: "JSON", fungsi: "Pemetaan hubungan antarkomponen dan dependensi." },
    NZ: { nama: "Kerangka antarmuka", isi: "JSON", fungsi: "Token warna, jarak, batas, dan tata letak." },
    PB: { nama: "Dokumen PlanetBintang", isi: "JSON", fungsi: "Amplop dokumen dengan identitas dan versi PB." },
    PEBE: { nama: "Berkas konfigurasi PB", isi: "JSON", fungsi: "Konfigurasi tervalidasi untuk sistem PB." }
  });

  function namaEkstensi(nama) {
    return String(nama || "").replace(/^\./, "").trim().toUpperCase();
  }

  function periksa(nama, isi) {
    const jenis = namaEkstensi(nama);
    if (!Object.prototype.hasOwnProperty.call(definisi, jenis)) {
      return { sah: false, ekstensi: jenis, pesan: "Ekstensi belum terdaftar." };
    }
    let data;
    try {
      data = typeof isi === "string" ? JSON.parse(isi) : isi;
    } catch (kesalahan) {
      return { sah: false, ekstensi: jenis, pesan: "Isi harus berupa JSON yang sah.", rincian: kesalahan.message };
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { sah: false, ekstensi: jenis, pesan: "Akar data harus berupa objek." };
    }
    if (jenis === "PB" || jenis === "PEBE") {
      if (!data.identitas || !data.versi) {
        return { sah: false, ekstensi: jenis, pesan: "Dokumen PB wajib memiliki identitas dan versi." };
      }
    }
    if (jenis === "IEJE" && !Array.isArray(data.komponen)) {
      return { sah: false, ekstensi: jenis, pesan: "IEJE wajib memiliki daftar komponen." };
    }
    if (jenis === "NZ" && !data.token) {
      return { sah: false, ekstensi: jenis, pesan: "NZ wajib memiliki objek token." };
    }
    return { sah: true, ekstensi: jenis, pesan: "Struktur dasar diterima.", data: data };
  }

  function bacaPenyimpanan() {
    try {
      return JSON.parse(global.localStorage.getItem(kunciPenyimpanan) || "{}");
    } catch (_) {
      return {};
    }
  }

  function simpan(nama, kunci, isi) {
    const jenis = namaEkstensi(nama);
    const hasil = periksa(jenis, isi);
    if (!hasil.sah) return hasil;
    const ruang = bacaPenyimpanan();
    if (!ruang[jenis]) ruang[jenis] = {};
    ruang[jenis][String(kunci)] = { data: hasil.data, diperbarui: new Date().toISOString() };
    try {
      global.localStorage.setItem(kunciPenyimpanan, JSON.stringify(ruang));
      return { sah: true, ekstensi: jenis, kunci: String(kunci), pesan: "Data tersimpan pada peramban ini." };
    } catch (kesalahan) {
      return { sah: false, ekstensi: jenis, pesan: "Penyimpanan peramban gagal.", rincian: kesalahan.message };
    }
  }

  function ambil(nama, kunci) {
    const jenis = namaEkstensi(nama);
    const ruang = bacaPenyimpanan();
    return ruang[jenis] && ruang[jenis][String(kunci)] ? ruang[jenis][String(kunci)] : null;
  }

  function daftar() {
    return Object.keys(definisi).map(function (jenis) {
      return { ekstensi: "." + jenis, nama: definisi[jenis].nama, isi: definisi[jenis].isi, fungsi: definisi[jenis].fungsi };
    });
  }

  function ekspor() {
    const isi = JSON.stringify(bacaPenyimpanan(), null, 2);
    const alamat = URL.createObjectURL(new Blob([isi], { type: "application/json" }));
    const tautan = document.createElement("a");
    tautan.href = alamat;
    tautan.download = "data_ekstensi_internal_pb.json";
    tautan.click();
    URL.revokeObjectURL(alamat);
  }

  global.PB = global.PB || {};
  global.PB.ekstensi = Object.freeze({
    versi: "1.0.0",
    definisi: definisi,
    daftar: daftar,
    periksa: periksa,
    simpan: simpan,
    ambil: ambil,
    ekspor: ekspor
  });

  function aktifkanPanel() {
    const wadah = document.querySelector("[data-pb-daftar-ekstensi]");
    const status = document.querySelector("[data-pb-status-ekstensi]");
    const tombolEkspor = document.querySelector("[data-pb-ekspor-ekstensi]");
    if (!wadah) return;
    wadah.innerHTML = daftar().map(function (item) {
      return '<article class="kartu-ekstensi"><b>' + item.ekstensi + '</b><strong>' + item.nama + '</strong><span>' + item.fungsi + '</span><small>Format isi: ' + item.isi + '</small></article>';
    }).join("");
    if (status) status.textContent = "MESIN EKSTENSI PB SIAP · " + daftar().length + " FORMAT TERDAFTAR";
    if (tombolEkspor) tombolEkspor.addEventListener("click", ekspor);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", aktifkanPanel);
  } else {
    aktifkanPanel();
  }
})(window);
