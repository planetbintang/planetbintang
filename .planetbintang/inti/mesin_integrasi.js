/* Mesin integrasi akar PlanetBintang.
 * Menghubungkan identitas PB, algoritma biner, registri layanan, penyimpanan,
 * pemeriksaan jalur, pencatatan, dan pemeriksaan kesehatan tanpa mengganti kode lama.
 */
(function (global) {
  "use strict";

  const PB = global.PB || (global.PB = {});
  const NAMA = "MESIN_INTEGRASI_PLANETBINTANG";
  const VERSI = "1.0.0";
  const WAKTU_MULAI = Date.now();
  const layanan = new Map();
  const peristiwa = new Map();
  const catatan = [];
  const batasCatatan = 500;
  const statusDiizinkan = new Set([
    "TERSEDIA", "AKTIF", "TERTUNDA", "GAGAL", "DINONAKTIFKAN"
  ]);
  const akarResmi = Object.freeze({
    "planetbintang": "https://planetbintang.github.io/",
    "planetbintang.github.io": "https://planetbintang.github.io/",
    "planetbintang.com": "https://planetbintang.com/",
    "com.planetbintang": "https://planetbintang.com/"
  });

  function wajibTeks(nilai, nama) {
    if (typeof nilai !== "string" || !nilai.trim()) {
      throw new TypeError(nama + " harus berupa teks yang tidak kosong.");
    }
    return nilai.trim();
  }

  function wajibObjek(nilai, nama) {
    if (nilai === null || typeof nilai !== "object" || Array.isArray(nilai)) {
      throw new TypeError(nama + " harus berupa objek.");
    }
    return nilai;
  }

  function salinAman(nilai) {
    if (nilai === null || typeof nilai !== "object") return nilai;
    if (Array.isArray(nilai)) return nilai.map(salinAman);
    const hasil = Object.create(null);
    Object.keys(nilai).forEach(kunci => {
      if (kunci === "__proto__" || kunci === "constructor" || kunci === "prototype") {
        throw new TypeError("Kunci objek berbahaya ditolak.");
      }
      hasil[kunci] = salinAman(nilai[kunci]);
    });
    return hasil;
  }

  function catat(jenis, rincian) {
    const entri = Object.freeze({
      jenis: wajibTeks(jenis, "Jenis catatan"),
      rincian: rincian == null ? null : salinAman(rincian),
      waktu: new Date().toISOString()
    });
    catatan.push(entri);
    if (catatan.length > batasCatatan) catatan.splice(0, catatan.length - batasCatatan);
    terbitkan("catatan:baru", entri);
    return entri;
  }

  function daftarCatatan() {
    return catatan.map(item => salinAman(item));
  }

  function normalisasiJalur(jalur) {
    const teks = wajibTeks(jalur, "Jalur").replace(/\\/g, "/");
    if (teks.includes("\0")) throw new TypeError("Jalur mengandung karakter nol.");
    const bagian = teks.split("/").filter(Boolean);
    const hasil = [];
    for (const segmen of bagian) {
      if (segmen === ".") continue;
      if (segmen === "..") {
        if (!hasil.length) throw new RangeError("Jalur keluar dari akar sistem.");
        hasil.pop();
        continue;
      }
      if (segmen.length > 255) throw new RangeError("Nama bagian jalur terlalu panjang.");
      hasil.push(segmen);
    }
    return hasil.join("/");
  }

  function uraikanAlamat(masukan) {
    const teks = wajibTeks(masukan, "Alamat").trim();
    if (teks === "." || teks === ":" || teks.toLowerCase() === "planetbintang") {
      return Object.freeze({
        sah: true, protokol: "pb", akar: true,
        host: "planetbintang.github.io", jalur: "",
        tujuan: akarResmi["planetbintang.github.io"]
      });
    }

    let host;
    let jalur;
    let protokol;
    if (/^pb:\/\//i.test(teks)) {
      const cocok = teks.match(/^pb:\/\/([^/:?#]+)(?::([^/?#]+))?(?:\/([^?#]*))?(?:[?#].*)?$/i);
      if (!cocok) throw new TypeError("Bentuk alamat PB tidak sah.");
      host = cocok[1].toLowerCase();
      jalur = [cocok[2], cocok[3]].filter(Boolean).join("/");
      protokol = "pb";
      if (!Object.prototype.hasOwnProperty.call(akarResmi, host)) {
        throw new TypeError("Nama akar PB tidak terdaftar.");
      }
    } else {
      let url;
      try { url = new URL(teks); }
      catch (_) { throw new TypeError("Alamat web tidak sah."); }
      if (!["https:", "http:"].includes(url.protocol)) {
        throw new TypeError("Hanya alamat HTTP dan HTTPS yang diizinkan.");
      }
      host = url.hostname.toLowerCase();
      jalur = url.pathname.replace(/^\/+/, "");
      protokol = url.protocol.slice(0, -1);
    }

    let bagian = normalisasiJalur(jalur);
    if (protokol === "pb" && host === "planetbintang") {
      if (bagian === "planetbintang.github.io") bagian = "";
      else if (bagian.startsWith("planetbintang.github.io/")) bagian = bagian.slice("planetbintang.github.io/".length);
      else if (bagian === "planetbintang.com") { host = "planetbintang.com"; bagian = ""; }
      else if (bagian.startsWith("planetbintang.com/")) {
        host = "planetbintang.com";
        bagian = bagian.slice("planetbintang.com/".length);
      }
    }
    if ((protokol === "pb" || protokol === "http" || protokol === "https") &&
        (host === "planetbintang.com" || host === "com.planetbintang")) {
      if (bagian === ".com" || bagian === "planetbintang.github.io") bagian = "";
      else if (bagian.startsWith(".com/")) bagian = bagian.slice(".com/".length);
      else if (bagian.startsWith("planetbintang.github.io/")) {
        bagian = bagian.slice("planetbintang.github.io/".length);
      }
    }
    if ((protokol === "http" || protokol === "https") && host === "planetbintang.github.io" &&
        (bagian === ".com" || bagian === "planetbintang")) {
      bagian = "";
    }
    const tujuan = akarResmi[host] || (protokol === "http" ? "http://" + host + "/" : "https://" + host + "/");
    return Object.freeze({
      sah: true, protokol, akar: bagian === "", host,
      jalur: bagian, tujuan,
      alamatPenuh: tujuan + bagian
    });
  }

  function keBiner(nilai, lebar) {
    if (!Number.isSafeInteger(nilai) || nilai < 0) {
      throw new RangeError("Nilai harus bilangan bulat aman dan tidak negatif.");
    }
    const hasil = nilai.toString(2);
    if (lebar === undefined) return hasil;
    if (!Number.isInteger(lebar) || lebar < 1 || lebar > 4096 || hasil.length > lebar) {
      throw new RangeError("Lebar biner tidak sesuai.");
    }
    return hasil.padStart(lebar, "0");
  }

  function dariBiner(teks) {
    teks = wajibTeks(teks, "Bilangan biner");
    if (!/^[01]+$/.test(teks)) throw new TypeError("Bilangan biner hanya boleh berisi 0 dan 1.");
    const hasil = BigInt("0b" + teks);
    return hasil <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(hasil) : hasil;
  }

  function tambahBiner(a, b, lebarTetap) {
    if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b)) {
      throw new TypeError("Kedua operand harus berupa bilangan biner.");
    }
    const lebar = lebarTetap === undefined ? Math.max(a.length, b.length) : lebarTetap;
    if (!Number.isInteger(lebar) || lebar < Math.max(a.length, b.length) || lebar > 4096) {
      throw new RangeError("Lebar hasil tidak sah.");
    }
    a = a.padStart(lebar, "0");
    b = b.padStart(lebar, "0");
    let simpan = 0;
    let hasil = "";
    for (let i = lebar - 1; i >= 0; i -= 1) {
      const jumlah = Number(a[i]) + Number(b[i]) + simpan;
      hasil = String(jumlah % 2) + hasil;
      simpan = jumlah >= 2 ? 1 : 0;
    }
    return Object.freeze({ hasil, limpahan: simpan === 1, lebar });
  }

  function operasiBit(a, b, operasi) {
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 0 || b < 0) {
      throw new RangeError("Operand bit harus bilangan bulat aman nonnegatif.");
    }
    const kiri = BigInt(a);
    const kanan = BigInt(b);
    let hasil;
    switch (operasi) {
      case "DAN": hasil = kiri & kanan; break;
      case "ATAU": hasil = kiri | kanan; break;
      case "XOR": hasil = kiri ^ kanan; break;
      case "DAN_TIDAK": hasil = kiri & ~kanan; break;
      default: throw new TypeError("Operasi bit tidak dikenal.");
    }
    return hasil <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(hasil) : hasil;
  }

  function hitung(operasi, a, b) {
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) {
      throw new RangeError("Operand harus bilangan bulat aman.");
    }
    let hasil;
    switch (operasi) {
      case "tambah": hasil = a + b; break;
      case "kurang": hasil = a - b; break;
      case "kali": hasil = a * b; break;
      case "bagi":
        if (b === 0) throw new RangeError("Pembagian dengan nol ditolak.");
        hasil = a / b; break;
      case "sisa":
        if (b === 0) throw new RangeError("Operasi sisa dengan nol ditolak.");
        hasil = a % b; break;
      case "pangkat": hasil = a ** b; break;
      case "nilai_terkecil": hasil = Math.min(a, b); break;
      case "nilai_terbesar": hasil = Math.max(a, b); break;
      default: throw new TypeError("Operasi aritmetika tidak dikenal.");
    }
    if (!Number.isFinite(hasil) || !Number.isSafeInteger(hasil)) {
      throw new RangeError("Hasil di luar rentang bilangan bulat aman.");
    }
    return hasil;
  }

  function fpb(a, b) {
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) {
      throw new RangeError("FPB memerlukan bilangan bulat aman.");
    }
    a = Math.abs(a); b = Math.abs(b);
    while (b !== 0) { const sisa = a % b; a = b; b = sisa; }
    return a;
  }

  function kpk(a, b) {
    if (a === 0 || b === 0) return 0;
    const hasil = Math.abs((a / fpb(a, b)) * b);
    if (!Number.isSafeInteger(hasil)) throw new RangeError("Hasil KPK terlalu besar.");
    return hasil;
  }

  function faktorial(n) {
    if (!Number.isSafeInteger(n) || n < 0 || n > 170) {
      throw new RangeError("Faktorial menerima bilangan 0 sampai 170.");
    }
    let hasil = 1;
    for (let i = 2; i <= n; i += 1) hasil *= i;
    return hasil;
  }

  function prima(n) {
    if (!Number.isSafeInteger(n)) throw new TypeError("Nilai uji prima harus bilangan bulat.");
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let i = 3; i <= Math.sqrt(n); i += 2) if (n % i === 0) return false;
    return true;
  }

  function fibonacci(n) {
    if (!Number.isSafeInteger(n) || n < 0 || n > 78) {
      throw new RangeError("Indeks Fibonacci harus 0 sampai 78.");
    }
    let a = 0, b = 1;
    for (let i = 0; i < n; i += 1) [a, b] = [b, a + b];
    return a;
  }

  function daftarFaktor(n) {
    if (!Number.isSafeInteger(n) || n < 1) throw new RangeError("Nilai harus bilangan bulat positif.");
    const hasil = [];
    for (let i = 1; i <= Math.sqrt(n); i += 1) {
      if (n % i === 0) {
        hasil.push(i);
        if (i !== n / i) hasil.push(n / i);
      }
    }
    return hasil.sort((a, b) => a - b);
  }

  function urutGabung(data, pembanding) {
    if (!Array.isArray(data)) throw new TypeError("Data pengurutan harus berupa larik.");
    const banding = pembanding || ((a, b) => a < b ? -1 : a > b ? 1 : 0);
    if (typeof banding !== "function") throw new TypeError("Pembanding harus berupa fungsi.");
    if (data.length < 2) return data.slice();
    const tengah = Math.floor(data.length / 2);
    const kiri = urutGabung(data.slice(0, tengah), banding);
    const kanan = urutGabung(data.slice(tengah), banding);
    const hasil = [];
    let i = 0, j = 0;
    while (i < kiri.length && j < kanan.length) {
      if (banding(kiri[i], kanan[j]) <= 0) hasil.push(kiri[i++]);
      else hasil.push(kanan[j++]);
    }
    return hasil.concat(kiri.slice(i), kanan.slice(j));
  }

  function cariBiner(data, sasaran, pembanding) {
    if (!Array.isArray(data)) throw new TypeError("Data pencarian harus berupa larik.");
    const banding = pembanding || ((a, b) => a < b ? -1 : a > b ? 1 : 0);
    let kiri = 0, kanan = data.length - 1;
    while (kiri <= kanan) {
      const tengah = kiri + Math.floor((kanan - kiri) / 2);
      const nilai = banding(data[tengah], sasaran);
      if (nilai === 0) return tengah;
      if (nilai < 0) kiri = tengah + 1;
      else kanan = tengah - 1;
    }
    return -1;
  }

  function daftarPeristiwa(nama, fungsi) {
    nama = wajibTeks(nama, "Nama peristiwa");
    if (typeof fungsi !== "function") throw new TypeError("Pendengar harus berupa fungsi.");
    if (!peristiwa.has(nama)) peristiwa.set(nama, new Set());
    peristiwa.get(nama).add(fungsi);
    return function lepas() {
      const himpunan = peristiwa.get(nama);
      if (!himpunan) return false;
      const berhasil = himpunan.delete(fungsi);
      if (!himpunan.size) peristiwa.delete(nama);
      return berhasil;
    };
  }

  function terbitkan(nama, data) {
    nama = wajibTeks(nama, "Nama peristiwa");
    const himpunan = peristiwa.get(nama);
    if (!himpunan) return 0;
    const muatan = Object.freeze({
      nama, waktu: new Date().toISOString(), data: data == null ? null : salinAman(data)
    });
    let berhasil = 0;
    for (const fungsi of Array.from(himpunan)) {
      try { fungsi(muatan); berhasil += 1; }
      catch (galat) { catat("PERISTIWA_GAGAL", { nama, pesan: String(galat.message || galat) }); }
    }
    return berhasil;
  }

  function daftarkanLayanan(definisi) {
    wajibObjek(definisi, "Definisi layanan");
    const id = wajibTeks(definisi.id, "Identitas layanan").toLowerCase();
    if (!/^[a-z][a-z0-9_]*$/.test(id)) throw new TypeError("Identitas layanan tidak sesuai.");
    const nama = wajibTeks(definisi.nama, "Nama layanan");
    const versi = wajibTeks(definisi.versi || "1.0.0", "Versi layanan");
    const status = wajibTeks(definisi.status || "TERSEDIA", "Status layanan").toUpperCase();
    if (!statusDiizinkan.has(status)) throw new TypeError("Status layanan tidak dikenal.");
    const dependensi = Array.isArray(definisi.dependensi)
      ? Array.from(new Set(definisi.dependensi.map(x => wajibTeks(x, "Dependensi"))))
      : [];
    const lama = layanan.get(id);
    const item = Object.freeze({
      id, nama, versi, status, dependensi: Object.freeze(dependensi),
      jalur: definisi.jalur ? normalisasiJalur(definisi.jalur) : "",
      keterangan: typeof definisi.keterangan === "string" ? definisi.keterangan : "",
      diperbarui: new Date().toISOString()
    });
    layanan.set(id, item);
    catat(lama ? "LAYANAN_DIPERBARUI" : "LAYANAN_DIDAFTARKAN", { id, status });
    terbitkan("layanan:berubah", item);
    return item;
  }

  function ambilLayanan(id) {
    return layanan.get(wajibTeks(id, "Identitas layanan").toLowerCase()) || null;
  }

  function semuaLayanan() {
    return Array.from(layanan.values(), item => ({
      ...item, dependensi: Array.from(item.dependensi)
    }));
  }

  function ubahStatusLayanan(id, status) {
    id = wajibTeks(id, "Identitas layanan").toLowerCase();
    status = wajibTeks(status, "Status layanan").toUpperCase();
    if (!statusDiizinkan.has(status)) throw new TypeError("Status layanan tidak dikenal.");
    const lama = layanan.get(id);
    if (!lama) throw new Error("Layanan tidak ditemukan: " + id);
    return daftarkanLayanan({ ...lama, status });
  }

  function urutanLayanan() {
    const hasil = [];
    const sementara = new Set();
    const tetap = new Set();
    function kunjungi(id) {
      if (tetap.has(id)) return;
      if (sementara.has(id)) throw new Error("Siklus dependensi ditemukan: " + id);
      const item = layanan.get(id);
      if (!item) throw new Error("Dependensi tidak terdaftar: " + id);
      sementara.add(id);
      item.dependensi.forEach(kunjungi);
      sementara.delete(id);
      tetap.add(id);
      hasil.push(id);
    }
    layanan.forEach((_, id) => kunjungi(id));
    return hasil;
  }

  function periksaLayanan() {
    const komponen = semuaLayanan().map(item => {
      const hilang = item.dependensi.filter(id => !layanan.has(id));
      return {
        id: item.id, status: item.status,
        dependensiHilang: hilang,
        lulus: hilang.length === 0 && item.status !== "GAGAL"
      };
    });
    let kesalahanUrutan = null;
    try { urutanLayanan(); } catch (galat) { kesalahanUrutan = galat.message; }
    const gagal = komponen.filter(item => !item.lulus).length;
    return Object.freeze({
      jumlah: komponen.length,
      aktif: komponen.filter(item => item.status === "AKTIF").length,
      gagal, kesalahanUrutan,
      status: gagal === 0 && !kesalahanUrutan ? "LULUS" : "PERLU_PERBAIKAN",
      komponen: Object.freeze(komponen)
    });
  }

  function simpan(kunci, nilai) {
    kunci = wajibTeks(kunci, "Kunci penyimpanan");
    if (!global.localStorage) throw new Error("Penyimpanan lokal tidak tersedia.");
    const aman = salinAman(nilai);
    const paket = { versi: VERSI, waktu: new Date().toISOString(), nilai: aman };
    global.localStorage.setItem("pb:" + kunci, JSON.stringify(paket));
    catat("DATA_DISIMPAN", { kunci });
    return true;
  }

  function baca(kunci, bawaan) {
    kunci = wajibTeks(kunci, "Kunci penyimpanan");
    if (!global.localStorage) return bawaan === undefined ? null : bawaan;
    const teks = global.localStorage.getItem("pb:" + kunci);
    if (teks === null) return bawaan === undefined ? null : bawaan;
    try {
      const paket = JSON.parse(teks);
      if (!paket || paket.versi !== VERSI || !("nilai" in paket)) return bawaan === undefined ? null : bawaan;
      return paket.nilai;
    } catch (_) {
      catat("DATA_RUSAK", { kunci });
      return bawaan === undefined ? null : bawaan;
    }
  }

  function hapus(kunci) {
    kunci = wajibTeks(kunci, "Kunci penyimpanan");
    if (!global.localStorage) return false;
    global.localStorage.removeItem("pb:" + kunci);
    catat("DATA_DIHAPUS", { kunci });
    return true;
  }

  function kemampuanPeramban() {
    return Object.freeze({
      dokumen: !!global.document,
      penyimpananLokal: !!global.localStorage,
      webCrypto: !!(global.crypto && global.crypto.subtle),
      pekerja: typeof global.Worker === "function",
      modul: "noModule" in (global.document && global.document.createElement
        ? global.document.createElement("script") : {}),
      waktu: new Date().toISOString()
    });
  }

  function periksaKesehatan() {
    const hasilInti = PB.akar && typeof PB.akar.periksa === "function"
      ? PB.akar.periksa() : { status: "BELUM_DIMUAT" };
    const hasilRegistri = PB.registriSistem && typeof PB.registriSistem.periksa === "function"
      ? PB.registriSistem.periksa() : { status: "BELUM_DIMUAT" };
    const hasilLayanan = periksaLayanan();
    const sehat = hasilInti.status === "LULUS" &&
      hasilLayanan.status === "LULUS" &&
      hasilRegistri.status !== "PERLU_PERBAIKAN";
    return Object.freeze({
      nama: NAMA, versi: VERSI,
      status: sehat ? "SIAP" : "PERLU_PERHATIAN",
      waktuAktifMs: Date.now() - WAKTU_MULAI,
      inti: hasilInti, registri: hasilRegistri,
      layanan: hasilLayanan, kemampuan: kemampuanPeramban()
    });
  }

  function jalankanUjiMandiri() {
    const hasil = [];
    function uji(nama, fungsi) {
      try { fungsi(); hasil.push({ nama, status: "LULUS" }); }
      catch (galat) { hasil.push({ nama, status: "GAGAL", pesan: galat.message }); }
    }
    function sama(a, b) {
      if (!Object.is(a, b)) throw new Error("Nilai tidak sama: " + String(a) + " ≠ " + String(b));
    }
    function tolak(fungsi) {
      let gagal = false;
      try { fungsi(); } catch (_) { gagal = true; }
      if (!gagal) throw new Error("Kesalahan yang diharapkan tidak terjadi.");
    }
    uji("alamat titik", () => sama(uraikanAlamat(".").tujuan, akarResmi["planetbintang"]));
    uji("alamat titik dua", () => sama(uraikanAlamat(":").akar, true));
    uji("alamat PB domain", () => sama(uraikanAlamat("pb://planetbintang.com").tujuan, akarResmi["planetbintang.com"]));
    uji("tolak akar asing", () => tolak(() => uraikanAlamat("pb://asing.invalid")));
    uji("tolak lintas akar", () => tolak(() => normalisasiJalur("../../rahasia")));
    uji("normalisasi jalur", () => sama(normalisasiJalur("a/./b"), "a/b"));
    uji("biner 42", () => sama(keBiner(42), "101010"));
    uji("biner lebar", () => sama(keBiner(5, 8), "00000101"));
    uji("biner balik", () => sama(dariBiner("101010"), 42));
    uji("biner invalid", () => tolak(() => dariBiner("012")));
    uji("tambah biner", () => sama(tambahBiner("1010", "0011").hasil, "1101"));
    uji("limpahan biner", () => sama(tambahBiner("1111", "0001").limpahan, true));
    uji("operasi DAN", () => sama(operasiBit(6, 3, "DAN"), 2));
    uji("operasi ATAU", () => sama(operasiBit(6, 3, "ATAU"), 7));
    uji("operasi XOR", () => sama(operasiBit(6, 3, "XOR"), 5));
    uji("aritmetika tambah", () => sama(hitung("tambah", 19, 23), 42));
    uji("aritmetika kurang", () => sama(hitung("kurang", 19, 23), -4));
    uji("aritmetika kali", () => sama(hitung("kali", 7, 6), 42));
    uji("aritmetika bagi", () => sama(hitung("bagi", 42, 6), 7));
    uji("tolak pembagian nol", () => tolak(() => hitung("bagi", 2, 0)));
    uji("FPB", () => sama(fpb(84, 30), 6));
    uji("KPK", () => sama(kpk(12, 18), 36));
    uji("faktorial", () => sama(faktorial(5), 120));
    uji("bilangan prima", () => sama(prima(97), true));
    uji("Fibonacci", () => sama(fibonacci(10), 55));
    uji("faktor", () => sama(daftarFaktor(12).join(","), "1,2,3,4,6,12"));
    uji("urut gabung", () => sama(urutGabung([4, 1, 3, 2]).join(","), "1,2,3,4"));
    uji("cari biner", () => sama(cariBiner([1, 3, 5, 7], 5), 2));
    uji("cari tidak ditemukan", () => sama(cariBiner([1, 3, 5, 7], 4), -1));
    return Object.freeze({
      jumlah: hasil.length,
      lulus: hasil.filter(item => item.status === "LULUS").length,
      gagal: hasil.filter(item => item.status === "GAGAL").length,
      hasil: Object.freeze(hasil)
    });
  }

  const api = Object.freeze({
    nama: NAMA, versi: VERSI,
    alamat: Object.freeze({ uraikan: uraikanAlamat }),
    jalur: Object.freeze({ normalisasi: normalisasiJalur }),
    biner: Object.freeze({ keBiner, dariBiner, tambah: tambahBiner, operasi: operasiBit }),
    aritmetika: Object.freeze({ hitung, fpb, kpk, faktorial, prima, fibonacci, faktor: daftarFaktor }),
    algoritma: Object.freeze({ urutGabung, cariBiner }),
    peristiwa: Object.freeze({ dengarkan: daftarPeristiwa, terbitkan }),
    layanan: Object.freeze({
      daftar: daftarkanLayanan, ambil: ambilLayanan,
      semua: semuaLayanan, ubahStatus: ubahStatusLayanan,
      urutan: urutanLayanan, periksa: periksaLayanan
    }),
    penyimpanan: Object.freeze({ simpan, baca, hapus }),
    catatan: Object.freeze({ tambah: catat, semua: daftarCatatan }),
    kemampuan: kemampuanPeramban,
    kesehatan: periksaKesehatan,
    uji: jalankanUjiMandiri
  });

  PB.integrasi = api;
  function hubungkanKeRegistri() {
    if (!PB.registriSistem) return false;
    [
      { id: "mesin_integrasi", nama: "Mesin Integrasi", status: "AKTIF", jalur: ".planetbintang/inti/mesin_integrasi.js" },
      { id: "algoritma_biner", nama: "Algoritma Biner", status: "AKTIF", jalur: ".planetbintang/inti/mesin_integrasi.js" },
      { id: "alamat_pb", nama: "Resolusi Alamat PB", status: "AKTIF", jalur: ".planetbintang/inti/mesin_integrasi.js" }
    ].forEach(definisi => {
      try {
        if (!PB.registriSistem.ambil(definisi.id)) {
          PB.registriSistem.daftar({ ...definisi, versi: VERSI, dependensi: [] });
        }
      } catch (galat) {
        catat("REGISTRASI_TERTUNDA", { id: definisi.id, pesan: galat.message });
      }
    });
    return true;
  }

  if (!hubungkanKeRegistri() && typeof global.addEventListener === "function") {
    global.addEventListener("pb:registri:siap", hubungkanKeRegistri, { once: true });
  }

  catat("MESIN_INTEGRASI_SIAP", { versi: VERSI });
  global.PBIntegrasi = api;
  if (typeof global.dispatchEvent === "function" && typeof global.CustomEvent === "function") {
    global.dispatchEvent(new CustomEvent("pb:integrasi:siap", {
      detail: { nama: NAMA, versi: VERSI, uji: jalankanUjiMandiri() }
    }));
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
