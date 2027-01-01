/*
 * MESIN EKOSISTEM PLANETBINTANG
 * Registri layanan, kebijakan, perutean perintah, dependensi, audit, dan kesehatan.
 * Berkas ini menambah lapisan sistem tanpa mengganti mesin integrasi yang sudah ada.
 * Seluruh deskriptor di bawah digunakan langsung oleh mesin saat inisialisasi.
 */
"use strict";

(function (global) {
  const PB = global.PB || (global.PB = {});
  const NAMA = "MESIN_EKOSISTEM_PLANETBINTANG";
  const VERSI = "1.0.0";
  const layanan = new Map();
  const perintah = new Map();
  const penangan = new Map();
  const pendengar = new Map();
  const riwayat = [];
  const STATUS = new Set(["TERSEDIA", "AKTIF", "TERTUNDA", "GAGAL", "DINONAKTIFKAN"]);
  const BATAS_RIWAYAT = 1000;

  function teks(nilai, nama) {
    if (typeof nilai !== "string" || !nilai.trim()) throw new TypeError(nama + " wajib berupa teks.");
    return nilai.trim();
  }

  function objek(nilai, nama) {
    if (!nilai || typeof nilai !== "object" || Array.isArray(nilai)) throw new TypeError(nama + " wajib berupa objek.");
    return nilai;
  }

  function aman(nilai) {
    if (nilai === null || typeof nilai !== 'object') return nilai;
    if (Array.isArray(nilai)) return nilai.map(aman);
    const hasil = Object.create(null);
    for (const kunci of Object.keys(nilai)) {
      if (["__proto__", "prototype", "constructor"].includes(kunci)) throw new TypeError("Properti berbahaya ditolak.");
      hasil[kunci] = aman(nilai[kunci]);
    }
    return hasil;
  }

  function catat(peristiwa, rincian) {
    const entri = Object.freeze({ peristiwa: teks(peristiwa, 'Nama peristiwa'), rincian: aman(rincian || {}), waktu: new Date().toISOString() });
    riwayat.push(entri);
    if (riwayat.length > BATAS_RIWAYAT) riwayat.splice(0, riwayat.length - BATAS_RIWAYAT);
    terbitkan('audit:baru', entri);
    return entri;
  }

  function dengarkan(nama, fungsi) {
    nama = teks(nama, 'Nama saluran');
    if (typeof fungsi !== "function") throw new TypeError("Pendengar harus berupa fungsi.");
    if (!pendengar.has(nama)) pendengar.set(nama, new Set());
    pendengar.get(nama).add(fungsi);
    return () => pendengar.get(nama)?.delete(fungsi);
  }

  function terbitkan(nama, data) {
    const daftar = pendengar.get(nama);
    if (!daftar) return 0;
    let jumlah = 0;
    for (const fungsi of Array.from(daftar)) {
      try { fungsi(aman(data)); jumlah += 1; } catch (galat) { catat('PENDENGAR_GAGAL', { nama, pesan: galat.message }); }
    }
    return jumlah;
  }

  function daftarkanLayanan(definisi) {
    objek(definisi, 'Definisi layanan');
    const id = teks(definisi.id, 'Identitas layanan').toLowerCase();
    const status = String(definisi.status || 'TERSEDIA').toUpperCase();
    if (!STATUS.has(status)) throw new TypeError('Status layanan tidak dikenal: ' + status);
    const dependensi = Array.isArray(definisi.dependensi) ? definisi.dependensi.map(x => teks(x, 'Dependensi').toLowerCase()) : [];
    const entri = Object.freeze({ id, nama: teks(definisi.nama || id, 'Nama layanan'), uraian: teks(definisi.uraian || 'Layanan PlanetBintang', 'Uraian'), status, dependensi: Object.freeze(dependensi), versi: String(definisi.versi || VERSI), diperbarui: new Date().toISOString() });
    layanan.set(id, entri);
    catat('LAYANAN_DIDAFTARKAN', { id, status });
    return entri;
  }

  function daftarkanPerintah(definisi) {
    objek(definisi, 'Definisi perintah');
    const id = teks(definisi.id, 'Identitas perintah').toLowerCase();
    if (!layanan.has(definisi.layanan)) throw new Error('Layanan induk belum terdaftar: ' + definisi.layanan);
    const entri = Object.freeze({ id, layanan: definisi.layanan, uraian: teks(definisi.uraian || id, 'Uraian perintah'), izin: String(definisi.izin || 'baca'), masukan: Object.freeze(Array.isArray(definisi.masukan) ? definisi.masukan.slice() : []), keluaran: String(definisi.keluaran || 'objek'), aktif: definisi.aktif !== false });
    perintah.set(id, entri);
    return entri;
  }

  function pasangPenangan(id, fungsi) {
    id = teks(id, 'Identitas perintah').toLowerCase();
    if (!perintah.has(id)) throw new Error("Perintah belum terdaftar: " + id);
    if (typeof fungsi !== "function") throw new TypeError("Penangan wajib berupa fungsi.");
    penangan.set(id, fungsi);
    return true;
  }

  async function jalankan(id, masukan, konteks) {
    id = teks(id, 'Identitas perintah').toLowerCase();
    const definisi = perintah.get(id);
    if (!definisi || !definisi.aktif) throw new Error('Perintah tidak tersedia: ' + id);
    const induk = layanan.get(definisi.layanan);
    if (!induk || induk.status !== 'AKTIF') throw new Error('Layanan tidak aktif: ' + definisi.layanan);
    const fungsi = penangan.get(id);
    if (!fungsi) throw new Error('Penangan belum dipasang: ' + id);
    const data = aman(objek(masukan || {}, 'Masukan perintah'));
    const mulai = Date.now();
    catat('PERINTAH_DIMULAI', { id });
    try {
      const hasil = await fungsi(data, Object.freeze({ id, definisi, konteks: aman(konteks || {}) }));
      catat('PERINTAH_BERHASIL', { id, durasiMs: Date.now() - mulai });
      terbitkan('perintah:selesai', { id, berhasil: true });
      return Object.freeze({ berhasil: true, id, hasil, durasiMs: Date.now() - mulai });
    } catch (galat) {
      catat('PERINTAH_GAGAL', { id, pesan: galat.message, durasiMs: Date.now() - mulai });
      terbitkan('perintah:selesai', { id, berhasil: false });
      throw galat;
    }
  }

  function urutanDependensi() {
    const hasil = [], sementara = new Set(), tetap = new Set();
    function kunjungi(id) {
      if (tetap.has(id)) return;
      if (sementara.has(id)) throw new Error('Siklus dependensi: ' + id);
      const entri = layanan.get(id);
      if (!entri) throw new Error('Dependensi tidak ditemukan: ' + id);
      sementara.add(id);
      for (const dep of entri.dependensi) kunjungi(dep);
      sementara.delete(id); tetap.add(id); hasil.push(id);
    }
    for (const id of layanan.keys()) kunjungi(id);
    return hasil;
  }

  function periksa() {
    const rincian = Array.from(layanan.values()).map(item => ({ id: item.id, status: item.status, dependensiHilang: item.dependensi.filter(id => !layanan.has(id)) }));
    let kesalahan = null;
    try { urutanDependensi(); } catch (galat) { kesalahan = galat.message; }
    const gagal = rincian.filter(item => item.dependensiHilang.length || item.status === 'GAGAL').length;
    return Object.freeze({ nama: NAMA, versi: VERSI, jumlahLayanan: rincian.length, jumlahPerintah: perintah.size, gagal, kesalahan, status: gagal === 0 && !kesalahan ? 'LULUS' : 'PERLU_PERBAIKAN', rincian });
  }

  function daftarLayanan() { return Array.from(layanan.values()); }
  function daftarPerintah() { return Array.from(perintah.values()); }
  function daftarAudit(batas) { const n = Number.isInteger(batas) ? Math.max(0, Math.min(batas, BATAS_RIWAYAT)) : BATAS_RIWAYAT; return riwayat.slice(-n); }

  const DESKRIPTOR_LAYANAN = [
    {
      id: "identitas",
      nama: "Identitas",
      uraian: "Mengelola identitas akar, nama resmi, alias, dan pemetaan alamat pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: [],
      versi: VERSI
    },
    {
      id: "protokol",
      nama: "Protokol",
      uraian: "Mengelola penguraian dan validasi alamat pb pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "domain",
      nama: "Domain",
      uraian: "Mengelola pemetaan domain dan jalur situs pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "repositori",
      nama: "Repositori",
      uraian: "Mengelola metadata repositori dan referensi cabang pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "berkas",
      nama: "Berkas",
      uraian: "Mengelola indeks berkas, metadata, dan pemeriksaan ekstensi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "direktori",
      nama: "Direktori",
      uraian: "Mengelola struktur direktori dan aturan penamaan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "integritas",
      nama: "Integritas",
      uraian: "Mengelola pemeriksaan hash dan konsistensi isi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "keamanan",
      nama: "Keamanan",
      uraian: "Mengelola validasi masukan dan pembatasan akses pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "izin",
      nama: "Izin",
      uraian: "Mengelola peran pengguna dan matriks kewenangan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "autentikasi",
      nama: "Autentikasi",
      uraian: "Mengelola identitas sesi dan status autentikasi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "konfigurasi",
      nama: "Konfigurasi",
      uraian: "Mengelola pemuatan dan validasi konfigurasi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "lingkungan",
      nama: "Lingkungan",
      uraian: "Mengelola deteksi kemampuan lingkungan eksekusi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "runtime",
      nama: "Runtime",
      uraian: "Mengelola registrasi runtime dan siklus hidup pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "proses",
      nama: "Proses",
      uraian: "Mengelola pengelolaan proses dan status pekerjaan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "antrean",
      nama: "Antrean",
      uraian: "Mengelola antrean tugas dan urutan pelaksanaan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "peristiwa",
      nama: "Peristiwa",
      uraian: "Mengelola saluran peristiwa dan pendengar pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "catatan",
      nama: "Catatan",
      uraian: "Mengelola pencatatan kejadian dan audit pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "diagnostik",
      nama: "Diagnostik",
      uraian: "Mengelola diagnostik komponen dan pemeriksaan mandiri pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kesehatan",
      nama: "Kesehatan",
      uraian: "Mengelola status kesehatan sistem dan dependensi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pemulihan",
      nama: "Pemulihan",
      uraian: "Mengelola pemulihan keadaan dan penanganan kegagalan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "cadangan",
      nama: "Cadangan",
      uraian: "Mengelola manifest cadangan dan validasi pemulihan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "penyimpanan",
      nama: "Penyimpanan",
      uraian: "Mengelola penyimpanan data lokal dan abstraksi penyedia pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "basisdata",
      nama: "Basisdata",
      uraian: "Mengelola kontrak akses data dan transaksi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "cache",
      nama: "Cache",
      uraian: "Mengelola cache berumur terbatas dan invalidasi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "indeks",
      nama: "Indeks",
      uraian: "Mengelola indeks pencarian dan pembaruan metadata pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pencarian",
      nama: "Pencarian",
      uraian: "Mengelola pencarian teks dan penyaringan hasil pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pengurutan",
      nama: "Pengurutan",
      uraian: "Mengelola pengurutan stabil dan pembandingan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "aritmetika",
      nama: "Aritmetika",
      uraian: "Mengelola operasi aritmetika aman pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "biner",
      nama: "Biner",
      uraian: "Mengelola operasi bilangan biner dan bit pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "algoritma",
      nama: "Algoritma",
      uraian: "Mengelola algoritma dasar dan batas kompleksitas pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "jadwal",
      nama: "Jadwal",
      uraian: "Mengelola jadwal tugas dan kebijakan waktu pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "waktu",
      nama: "Waktu",
      uraian: "Mengelola jam sistem dan normalisasi waktu pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "lokalisasi",
      nama: "Lokalisasi",
      uraian: "Mengelola bahasa Indonesia dan format lokal pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "antarmuka",
      nama: "Antarmuka",
      uraian: "Mengelola kontrak antarmuka dan keadaan tampilan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "tema",
      nama: "Tema",
      uraian: "Mengelola warna, tipografi, dan token visual pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "navigasi",
      nama: "Navigasi",
      uraian: "Mengelola navigasi halaman dan rute internal pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "komponen",
      nama: "Komponen",
      uraian: "Mengelola registri komponen antarmuka pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "formulir",
      nama: "Formulir",
      uraian: "Mengelola validasi formulir dan sanitasi nilai pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "notifikasi",
      nama: "Notifikasi",
      uraian: "Mengelola notifikasi internal dan preferensi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pemberitahuan",
      nama: "Pemberitahuan",
      uraian: "Mengelola pusat pemberitahuan dan status baca pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "media",
      nama: "Media",
      uraian: "Mengelola metadata media dan pemeriksaan format pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "galeri",
      nama: "Galeri",
      uraian: "Mengelola koleksi galeri dan indeks aset pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "perpustakaan",
      nama: "Perpustakaan",
      uraian: "Mengelola koleksi pustaka dan metadata dokumen pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "peramban",
      nama: "Peramban",
      uraian: "Mengelola kontrak navigasi peramban internal pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "terminal",
      nama: "Terminal",
      uraian: "Mengelola perintah terminal yang diizinkan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "desktop",
      nama: "Desktop",
      uraian: "Mengelola lingkungan desktop dan sesi pengguna pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "jendela",
      nama: "Jendela",
      uraian: "Mengelola siklus hidup jendela aplikasi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "berkas_pengguna",
      nama: "Berkas Pengguna",
      uraian: "Mengelola ruang berkas pengguna dan kuota pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "sinkronisasi",
      nama: "Sinkronisasi",
      uraian: "Mengelola sinkronisasi metadata dan konflik pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "jaringan",
      nama: "Jaringan",
      uraian: "Mengelola status koneksi dan kebijakan permintaan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "api",
      nama: "Api",
      uraian: "Mengelola kontrak antarmuka pemrograman aplikasi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "webhook",
      nama: "Webhook",
      uraian: "Mengelola validasi webhook dan pengiriman peristiwa pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "integrasi",
      nama: "Integrasi",
      uraian: "Mengelola registri integrasi eksternal pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "ekstensi",
      nama: "Ekstensi",
      uraian: "Mengelola registri ekstensi internal pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "paket",
      nama: "Paket",
      uraian: "Mengelola manifest paket dan dependensi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "versi",
      nama: "Versi",
      uraian: "Mengelola versi skema dan kompatibilitas pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "migrasi",
      nama: "Migrasi",
      uraian: "Mengelola rencana migrasi data dan validasi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "penerapan",
      nama: "Penerapan",
      uraian: "Mengelola status penerapan dan pemeriksaan hasil pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "publikasi",
      nama: "Publikasi",
      uraian: "Mengelola manifest publikasi dan jalur keluaran pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "halaman",
      nama: "Halaman",
      uraian: "Mengelola metadata halaman dan resolusi rute pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "situs",
      nama: "Situs",
      uraian: "Mengelola konfigurasi situs dan alamat kanonis pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "seo",
      nama: "Seo",
      uraian: "Mengelola metadata indeks mesin pencari pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "aksesibilitas",
      nama: "Aksesibilitas",
      uraian: "Mengelola pemeriksaan aksesibilitas antarmuka pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "analitik",
      nama: "Analitik",
      uraian: "Mengelola agregasi metrik dan statistik pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "laporan",
      nama: "Laporan",
      uraian: "Mengelola pembuatan laporan operasional pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pemantauan",
      nama: "Pemantauan",
      uraian: "Mengelola metrik runtime dan pemantauan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kinerja",
      nama: "Kinerja",
      uraian: "Mengelola pengukuran latensi dan penggunaan sumber daya pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kapasitas",
      nama: "Kapasitas",
      uraian: "Mengelola perhitungan kapasitas berkas dan penyimpanan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kuota",
      nama: "Kuota",
      uraian: "Mengelola batas penggunaan dan pemeriksaan kuota pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "sumberdaya",
      nama: "Sumberdaya",
      uraian: "Mengelola alokasi sumber daya sistem pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pekerja",
      nama: "Pekerja",
      uraian: "Mengelola pengelolaan pekerja latar pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "tugas",
      nama: "Tugas",
      uraian: "Mengelola kontrak tugas dan hasil eksekusi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "alur",
      nama: "Alur",
      uraian: "Mengelola alur kerja dan transisi status pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "persetujuan",
      nama: "Persetujuan",
      uraian: "Mengelola gerbang persetujuan perubahan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "perubahan",
      nama: "Perubahan",
      uraian: "Mengelola catatan perubahan dan jejak revisi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "versi_berkas",
      nama: "Versi Berkas",
      uraian: "Mengelola riwayat versi dan pembandingan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "validasi",
      nama: "Validasi",
      uraian: "Mengelola aturan validasi data dan skema pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "serialisasi",
      nama: "Serialisasi",
      uraian: "Mengelola serialisasi dan pembacaan data aman pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "enkripsi",
      nama: "Enkripsi",
      uraian: "Mengelola abstraksi operasi kriptografi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "hash",
      nama: "Hash",
      uraian: "Mengelola pembuatan dan verifikasi sidik berkas pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "token",
      nama: "Token",
      uraian: "Mengelola validasi token akses pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "sesi",
      nama: "Sesi",
      uraian: "Mengelola masa berlaku dan penutupan sesi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "privasi",
      nama: "Privasi",
      uraian: "Mengelola kebijakan minimisasi data pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "retensi",
      nama: "Retensi",
      uraian: "Mengelola kebijakan retensi catatan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "arsip",
      nama: "Arsip",
      uraian: "Mengelola pengelolaan arsip dan indeks pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "impor",
      nama: "Impor",
      uraian: "Mengelola validasi paket impor pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "ekspor",
      nama: "Ekspor",
      uraian: "Mengelola pembuatan paket ekspor pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "konversi",
      nama: "Konversi",
      uraian: "Mengelola konversi format data pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "bahasa",
      nama: "Bahasa",
      uraian: "Mengelola normalisasi teks bahasa Indonesia pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kamus",
      nama: "Kamus",
      uraian: "Mengelola registri istilah dan kata pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "leksikon",
      nama: "Leksikon",
      uraian: "Mengelola indeks leksikal dan pencarian kata pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "terjemahan",
      nama: "Terjemahan",
      uraian: "Mengelola kontrak terjemahan antarmuka pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "perangkat",
      nama: "Perangkat",
      uraian: "Mengelola deteksi perangkat dan kemampuan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "seluler",
      nama: "Seluler",
      uraian: "Mengelola adaptasi tampilan perangkat seluler pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "desktop_web",
      nama: "Desktop Web",
      uraian: "Mengelola adaptasi tampilan desktop web pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "penyimpanan_lokal",
      nama: "Penyimpanan Lokal",
      uraian: "Mengelola pengelolaan penyimpanan peramban pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pekerjaan_latar",
      nama: "Pekerjaan Latar",
      uraian: "Mengelola koordinasi pekerjaan latar pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pembaruan",
      nama: "Pembaruan",
      uraian: "Mengelola pemeriksaan pembaruan sistem pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kompatibilitas",
      nama: "Kompatibilitas",
      uraian: "Mengelola pemeriksaan kompatibilitas komponen pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kebijakan",
      nama: "Kebijakan",
      uraian: "Mengelola registri kebijakan operasional pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "batas",
      nama: "Batas",
      uraian: "Mengelola penerapan batas ukuran dan waktu pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "kegagalan",
      nama: "Kegagalan",
      uraian: "Mengelola klasifikasi dan penanganan kegagalan pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pengujian",
      nama: "Pengujian",
      uraian: "Mengelola registri pengujian dan hasil uji pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "penerimaan",
      nama: "Penerimaan",
      uraian: "Mengelola kriteria penerimaan sistem pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "orkestrasi",
      nama: "Orkestrasi",
      uraian: "Mengelola orkestrasi layanan dan dependensi pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
    {
      id: "pusat_kendali",
      nama: "Pusat Kendali",
      uraian: "Mengelola pusat kendali operasi PlanetBintang pada ekosistem PlanetBintang.",
      status: "AKTIF",
      dependensi: ["identitas"],
      versi: VERSI
    },
  ];

  const DESKRIPTOR_PERINTAH = [
    {
      id: "identitas_daftar",
      layanan: "identitas",
      uraian: "daftar identitas akar, nama resmi, alias, dan pemetaan alamat",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "protokol_ambil",
      layanan: "protokol",
      uraian: "ambil penguraian dan validasi alamat pb",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "domain_buat",
      layanan: "domain",
      uraian: "buat pemetaan domain dan jalur situs",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "repositori_ubah",
      layanan: "repositori",
      uraian: "ubah metadata repositori dan referensi cabang",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "berkas_hapus",
      layanan: "berkas",
      uraian: "hapus indeks berkas, metadata, dan pemeriksaan ekstensi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "direktori_validasi",
      layanan: "direktori",
      uraian: "validasi struktur direktori dan aturan penamaan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "integritas_periksa",
      layanan: "integritas",
      uraian: "periksa pemeriksaan hash dan konsistensi isi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "keamanan_hitung",
      layanan: "keamanan",
      uraian: "hitung validasi masukan dan pembatasan akses",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "izin_indeks",
      layanan: "izin",
      uraian: "indeks peran pengguna dan matriks kewenangan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "autentikasi_cari",
      layanan: "autentikasi",
      uraian: "cari identitas sesi dan status autentikasi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "konfigurasi_urutkan",
      layanan: "konfigurasi",
      uraian: "urutkan pemuatan dan validasi konfigurasi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "lingkungan_konversi",
      layanan: "lingkungan",
      uraian: "konversi deteksi kemampuan lingkungan eksekusi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "runtime_normalisasi",
      layanan: "runtime",
      uraian: "normalisasi registrasi runtime dan siklus hidup",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "proses_ekspor",
      layanan: "proses",
      uraian: "ekspor pengelolaan proses dan status pekerjaan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "antrean_impor",
      layanan: "antrean",
      uraian: "impor antrean tugas dan urutan pelaksanaan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "peristiwa_arsipkan",
      layanan: "peristiwa",
      uraian: "arsipkan saluran peristiwa dan pendengar",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "catatan_pulihkan",
      layanan: "catatan",
      uraian: "pulihkan pencatatan kejadian dan audit",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "diagnostik_sinkronkan",
      layanan: "diagnostik",
      uraian: "sinkronkan diagnostik komponen dan pemeriksaan mandiri",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kesehatan_bandingkan",
      layanan: "kesehatan",
      uraian: "bandingkan status kesehatan sistem dan dependensi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pemulihan_ukur",
      layanan: "pemulihan",
      uraian: "ukur pemulihan keadaan dan penanganan kegagalan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "cadangan_mulai",
      layanan: "cadangan",
      uraian: "mulai manifest cadangan dan validasi pemulihan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "penyimpanan_hentikan",
      layanan: "penyimpanan",
      uraian: "hentikan penyimpanan data lokal dan abstraksi penyedia",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "basisdata_jeda",
      layanan: "basisdata",
      uraian: "jeda kontrak akses data dan transaksi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "cache_lanjutkan",
      layanan: "cache",
      uraian: "lanjutkan cache berumur terbatas dan invalidasi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "indeks_jadwalkan",
      layanan: "indeks",
      uraian: "jadwalkan indeks pencarian dan pembaruan metadata",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pencarian_batalkan",
      layanan: "pencarian",
      uraian: "batalkan pencarian teks dan penyaringan hasil",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pengurutan_setujui",
      layanan: "pengurutan",
      uraian: "setujui pengurutan stabil dan pembandingan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "aritmetika_tolak",
      layanan: "aritmetika",
      uraian: "tolak operasi aritmetika aman",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "biner_terbitkan",
      layanan: "biner",
      uraian: "terbitkan operasi bilangan biner dan bit",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "algoritma_muat",
      layanan: "algoritma",
      uraian: "muat algoritma dasar dan batas kompleksitas",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "jadwal_simpan",
      layanan: "jadwal",
      uraian: "simpan jadwal tugas dan kebijakan waktu",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "waktu_baca",
      layanan: "waktu",
      uraian: "baca jam sistem dan normalisasi waktu",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "lokalisasi_bersihkan",
      layanan: "lokalisasi",
      uraian: "bersihkan bahasa Indonesia dan format lokal",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "antarmuka_verifikasi",
      layanan: "antarmuka",
      uraian: "verifikasi kontrak antarmuka dan keadaan tampilan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "tema_diagnosis",
      layanan: "tema",
      uraian: "diagnosis warna, tipografi, dan token visual",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "navigasi_pantau",
      layanan: "navigasi",
      uraian: "pantau navigasi halaman dan rute internal",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "komponen_laporkan",
      layanan: "komponen",
      uraian: "laporkan registri komponen antarmuka",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "formulir_ringkas",
      layanan: "formulir",
      uraian: "ringkas validasi formulir dan sanitasi nilai",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "notifikasi_filter",
      layanan: "notifikasi",
      uraian: "filter notifikasi internal dan preferensi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pemberitahuan_kelompokkan",
      layanan: "pemberitahuan",
      uraian: "kelompokkan pusat pemberitahuan dan status baca",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "media_autentikasi",
      layanan: "media",
      uraian: "autentikasi metadata media dan pemeriksaan format",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "galeri_otorisasi",
      layanan: "galeri",
      uraian: "otorisasi koleksi galeri dan indeks aset",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "perpustakaan_daftarkan",
      layanan: "perpustakaan",
      uraian: "daftarkan koleksi pustaka dan metadata dokumen",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "peramban_aktifkan",
      layanan: "peramban",
      uraian: "aktifkan kontrak navigasi peramban internal",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "terminal_nonaktifkan",
      layanan: "terminal",
      uraian: "nonaktifkan perintah terminal yang diizinkan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "desktop_hubungkan",
      layanan: "desktop",
      uraian: "hubungkan lingkungan desktop dan sesi pengguna",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "jendela_putuskan",
      layanan: "jendela",
      uraian: "putuskan siklus hidup jendela aplikasi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "berkas_pengguna_konfigurasikan",
      layanan: "berkas_pengguna",
      uraian: "konfigurasikan ruang berkas pengguna dan kuota",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "sinkronisasi_migrasikan",
      layanan: "sinkronisasi",
      uraian: "migrasikan sinkronisasi metadata dan konflik",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "jaringan_cadangkan",
      layanan: "jaringan",
      uraian: "cadangkan status koneksi dan kebijakan permintaan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "api_pulihkan_indeks",
      layanan: "api",
      uraian: "pulihkan indeks kontrak antarmuka pemrograman aplikasi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "webhook_perbarui",
      layanan: "webhook",
      uraian: "perbarui validasi webhook dan pengiriman peristiwa",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "integrasi_uji",
      layanan: "integrasi",
      uraian: "uji registri integrasi eksternal",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "ekstensi_simulasikan_status",
      layanan: "ekstensi",
      uraian: "simulasikan status registri ekstensi internal",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "paket_rekam",
      layanan: "paket",
      uraian: "rekam manifest paket dan dependensi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "versi_telusuri",
      layanan: "versi",
      uraian: "telusuri versi skema dan kompatibilitas",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "migrasi_temukan",
      layanan: "migrasi",
      uraian: "temukan rencana migrasi data dan validasi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "penerapan_hitung_hash",
      layanan: "penerapan",
      uraian: "hitung hash status penerapan dan pemeriksaan hasil",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "publikasi_hitung_biner",
      layanan: "publikasi",
      uraian: "hitung biner manifest publikasi dan jalur keluaran",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "halaman_hitung_fpb",
      layanan: "halaman",
      uraian: "hitung fpb metadata halaman dan resolusi rute",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "situs_hitung_kpk",
      layanan: "situs",
      uraian: "hitung kpk konfigurasi situs dan alamat kanonis",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "seo_hitung_prima",
      layanan: "seo",
      uraian: "hitung prima metadata indeks mesin pencari",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "aksesibilitas_hitung_fibonacci",
      layanan: "aksesibilitas",
      uraian: "hitung fibonacci pemeriksaan aksesibilitas antarmuka",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "analitik_urutkan_stabil",
      layanan: "analitik",
      uraian: "urutkan stabil agregasi metrik dan statistik",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "laporan_cari_biner",
      layanan: "laporan",
      uraian: "cari biner pembuatan laporan operasional",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pemantauan_cek_kuota",
      layanan: "pemantauan",
      uraian: "cek kuota metrik runtime dan pemantauan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kinerja_cek_izin",
      layanan: "kinerja",
      uraian: "cek izin pengukuran latensi dan penggunaan sumber daya",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kapasitas_cek_integritas",
      layanan: "kapasitas",
      uraian: "cek integritas perhitungan kapasitas berkas dan penyimpanan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kuota_cek_kesehatan",
      layanan: "kuota",
      uraian: "cek kesehatan batas penggunaan dan pemeriksaan kuota",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "sumberdaya_cek_kompatibilitas",
      layanan: "sumberdaya",
      uraian: "cek kompatibilitas alokasi sumber daya sistem",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pekerja_buat_manifest",
      layanan: "pekerja",
      uraian: "buat manifest pengelolaan pekerja latar",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "tugas_baca_manifest",
      layanan: "tugas",
      uraian: "baca manifest kontrak tugas dan hasil eksekusi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "alur_validasi_manifest",
      layanan: "alur",
      uraian: "validasi manifest alur kerja dan transisi status",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "persetujuan_daftar_dependensi",
      layanan: "persetujuan",
      uraian: "daftar dependensi gerbang persetujuan perubahan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "perubahan_urutkan_dependensi",
      layanan: "perubahan",
      uraian: "urutkan dependensi catatan perubahan dan jejak revisi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "versi_berkas_cek_siklus",
      layanan: "versi_berkas",
      uraian: "cek siklus riwayat versi dan pembandingan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "validasi_buat_laporan",
      layanan: "validasi",
      uraian: "buat laporan aturan validasi data dan skema",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "serialisasi_buat_ringkasan",
      layanan: "serialisasi",
      uraian: "buat ringkasan serialisasi dan pembacaan data aman",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "enkripsi_eksekusi_tugas",
      layanan: "enkripsi",
      uraian: "eksekusi tugas abstraksi operasi kriptografi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "hash_ambil_status",
      layanan: "hash",
      uraian: "ambil status pembuatan dan verifikasi sidik berkas",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "token_ubah_status",
      layanan: "token",
      uraian: "ubah status validasi token akses",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "sesi_tambah_catatan",
      layanan: "sesi",
      uraian: "tambah catatan masa berlaku dan penutupan sesi",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "privasi_baca_catatan",
      layanan: "privasi",
      uraian: "baca catatan kebijakan minimisasi data",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "retensi_hapus_cache",
      layanan: "retensi",
      uraian: "hapus cache kebijakan retensi catatan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "arsip_atur_cache",
      layanan: "arsip",
      uraian: "atur cache pengelolaan arsip dan indeks",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "impor_buat_sesi",
      layanan: "impor",
      uraian: "buat sesi validasi paket impor",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "ekspor_tutup_sesi",
      layanan: "ekspor",
      uraian: "tutup sesi pembuatan paket ekspor",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "konversi_periksa_sesi",
      layanan: "konversi",
      uraian: "periksa sesi konversi format data",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "bahasa_buat_token",
      layanan: "bahasa",
      uraian: "buat token normalisasi teks bahasa Indonesia",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kamus_validasi_token",
      layanan: "kamus",
      uraian: "validasi token registri istilah dan kata",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "leksikon_baca_konfigurasi",
      layanan: "leksikon",
      uraian: "baca konfigurasi indeks leksikal dan pencarian kata",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "terjemahan_ubah_konfigurasi",
      layanan: "terjemahan",
      uraian: "ubah konfigurasi kontrak terjemahan antarmuka",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "perangkat_daftar_rute",
      layanan: "perangkat",
      uraian: "daftar rute deteksi perangkat dan kemampuan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "seluler_cocokkan_rute",
      layanan: "seluler",
      uraian: "cocokkan rute adaptasi tampilan perangkat seluler",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "desktop_web_buat_peristiwa",
      layanan: "desktop_web",
      uraian: "buat peristiwa adaptasi tampilan desktop web",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "penyimpanan_lokal_terbitkan_peristiwa",
      layanan: "penyimpanan_lokal",
      uraian: "terbitkan peristiwa pengelolaan penyimpanan peramban",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pekerjaan_latar_dengarkan_peristiwa",
      layanan: "pekerjaan_latar",
      uraian: "dengarkan peristiwa koordinasi pekerjaan latar",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "pembaruan_hitung_kapasitas",
      layanan: "pembaruan",
      uraian: "hitung kapasitas pemeriksaan pembaruan sistem",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kompatibilitas_hitung_barisan",
      layanan: "kompatibilitas",
      uraian: "hitung barisan pemeriksaan kompatibilitas komponen",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kebijakan_cek_batas",
      layanan: "kebijakan",
      uraian: "cek batas registri kebijakan operasional",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "batas_cek_format",
      layanan: "batas",
      uraian: "cek format penerapan batas ukuran dan waktu",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
    {
      id: "kegagalan_cek_nama",
      layanan: "kegagalan",
      uraian: "cek nama klasifikasi dan penanganan kegagalan",
      izin: "baca",
      masukan: ["permintaan"],
      keluaran: "objek",
      aktif: true
    },
  ];

  function inisialisasi() {
    for (const definisi of DESKRIPTOR_LAYANAN) {
      if (!layanan.has(definisi.id)) daftarkanLayanan(definisi);
    }
    for (const definisi of DESKRIPTOR_PERINTAH) {
      if (!perintah.has(definisi.id)) daftarkanPerintah(definisi);
    }
    catat('EKOSISTEM_DIAKTIFKAN', { layanan: layanan.size, perintah: perintah.size });
    return periksa();
  }

  function jalankanUji() {
    const hasil = [];
    const uji = (nama, fungsi) => { try { fungsi(); hasil.push({ nama, status: 'LULUS' }); } catch (galat) { hasil.push({ nama, status: 'GAGAL', pesan: galat.message }); } };
    uji('registri layanan tersedia', () => { if (layanan.size < 100) throw new Error('Jumlah layanan kurang dari 100.'); });
    uji('registri perintah tersedia', () => { if (perintah.size < 90) throw new Error('Jumlah perintah kurang dari 90.'); });
    uji('identitas akar', () => { if (!layanan.has('identitas')) throw new Error('Layanan identitas tidak terdaftar.'); });
    uji('semua perintah memiliki layanan', () => { for (const item of perintah.values()) if (!layanan.has(item.layanan)) throw new Error(item.id); });
    uji('semua dependensi dapat diurutkan', () => { if (urutanDependensi().length !== layanan.size) throw new Error('Urutan dependensi tidak lengkap.'); });
    uji('status layanan valid', () => { for (const item of layanan.values()) if (!STATUS.has(item.status)) throw new Error(item.id); });
    uji('deskriptor perintah unik', () => { if (new Set(DESKRIPTOR_PERINTAH.map(item => item.id)).size !== DESKRIPTOR_PERINTAH.length) throw new Error('Identitas perintah ganda.'); });
    uji('deskriptor layanan unik', () => { if (new Set(DESKRIPTOR_LAYANAN.map(item => item.id)).size !== DESKRIPTOR_LAYANAN.length) throw new Error('Identitas layanan ganda.'); });
    return Object.freeze({ jumlah: hasil.length, lulus: hasil.filter(x => x.status === 'LULUS').length, gagal: hasil.filter(x => x.status === 'GAGAL').length, hasil });
  }

  const API = Object.freeze({
    nama: NAMA, versi: VERSI,
    inisialisasi, periksa, jalankanUji,
    layanan: Object.freeze({ daftar: daftarLayanan, daftarkan: daftarkanLayanan }),
    perintah: Object.freeze({ daftar: daftarPerintah, daftarkan: daftarkanPerintah, pasang: pasangPenangan, jalankan }),
    dependensi: Object.freeze({ urutan: urutanDependensi }),
    peristiwa: Object.freeze({ dengarkan, terbitkan }),
    audit: Object.freeze({ catat, daftar: daftarAudit })
  });

  PB.ekosistem = API;
  global.PBEkosistem = API;
  const hasilAwal = inisialisasi();
  if (typeof global.dispatchEvent === 'function' && typeof global.CustomEvent === 'function') {
    global.dispatchEvent(new global.CustomEvent('pb:ekosistem:siap', { detail: hasilAwal }));
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
