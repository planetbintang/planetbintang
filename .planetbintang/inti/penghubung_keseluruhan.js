/* Penghubung Keseluruhan PlanetBintang — registrasi aplikasi dan pemeriksaan lapisan. */
(function (akar) {
  "use strict";

  const PB = akar.PB;
  const NAMA = "PENGHUBUNG_KESELURUHAN";
  const VERSI = "1.0.0";
  const lapisanPusat = Object.freeze([
    { id: "pusat_github_com", nama: "Sumber GitHub", jalur: "√/github.com/" },
    { id: "pusat_publik", nama: "Layanan √PB", jalur: "√/√PB/" },
    { id: "pusat_akun", nama: "Akun dan Sesi", jalur: "√/acct/" },
    { id: "pusat_sistem", nama: "Kendali Sistem", jalur: "√/sys/" },
    { id: "pusat_penyimpanan", nama: "Penyimpanan", jalur: "√/storage/" },
    { id: "pusat_arsip", nama: "Arsip Dokumentasi", jalur: "√/arsip_dokumentasi/" },
    { id: "pusat_aset", nama: "Aset Digital", jalur: "√/aset/" },
    { id: "pusat_data", nama: "Data Operasional", jalur: "√/data/" },
    { id: "pusat_dokumentasi", nama: "Dokumentasi", jalur: "√/dokumentasi/" },
    { id: "pusat_dokumentasi_planetbintang", nama: "Dokumentasi PlanetBintang", jalur: "√/dokumentasi_planetbintang/" },
    { id: "pusat_gambar", nama: "Gambar", jalur: "√/gambar/" },
    { id: "pusat_gambar_vektor", nama: "Gambar Vektor Dokumentasi", jalur: "√/gambar_vektor_dokumentasi/" },
    { id: "pusat_planetbintang", nama: "Komponen PlanetBintang", jalur: "√/planetbintang/" },
    { id: "pusat_re", nama: "Mesin REIC", jalur: "√/re_/" },
    { id: "pusat_pengujian", nama: "Pengujian", jalur: "√/tests/" },
    { id: "pusat_putihbiru", nama: "Layanan PutihBiru", jalur: "√/putihbiru/" },
    { id: "alias_acct", nama: "Jalur Akar Akun", jalur: "acct/" },
    { id: "alias_sys", nama: "Jalur Akar Sistem", jalur: "sys/" },
    { id: "alias_storage", nama: "Jalur Akar Penyimpanan", jalur: "storage/" }
  ]);

  const aplikasi = Object.freeze([
    { id: "galeri", nama: "Galeri", jalur: "galeri/" },
    { id: "vmdesktopreic", nama: "VM Desktop REIC", jalur: "vmdesktopreic/" },
    { id: "osmedia", nama: "OS Media", jalur: "osmedia/" },
    { id: "rile", nama: "RILE", jalur: "rile/" },
    { id: "aireber", nama: "Aireber", jalur: "aireber/" },
    { id: "aicair", nama: "Aicair", jalur: "aicair/" },
    { id: "vendordomain", nama: "VendorDomain", jalur: "vendordomain/" },
    { id: "webaplikasi", nama: "WebAplikasi", jalur: "webaplikasi/" }
  ]);

  function catatStatus(teks, status) {
    const sasaran = akar.document && akar.document.getElementById("statusSistem");
    if (!sasaran) return;
    sasaran.dataset.integrasi = status;
    const penanda = " · INTEGRASI PB " + status;
    if (!sasaran.textContent.includes("INTEGRASI PB")) sasaran.textContent += penanda;
  }

  function daftarkanLapisanPusat() {
    if (!PB || !PB.registriSistem) return false;
    const registri = PB.registriSistem;
    for (const item of lapisanPusat) {
      if (!registri.ambil(item.id)) {
        registri.daftar({ id: item.id, nama: item.nama, versi: VERSI,
          status: "TERSEDIA", jalur: item.jalur, dependensi: ["mesin_akar"] });
      }
    }
    return true;
  }

  function daftarkanAplikasi() {
    if (!PB || !PB.registriSistem) return false;
    const registri = PB.registriSistem;
    for (const item of aplikasi) {
      const lama = registri.ambil(item.id);
      if (!lama) {
        registri.daftar({
          id: item.id,
          nama: item.nama,
          versi: VERSI,
          status: "TERSEDIA",
          jalur: item.jalur,
          dependensi: ["mesin_akar"]
        });
      }
    }
    return true;
  }

  function periksaKeseluruhan() {
    const pemeriksaan = {
      protokol: Boolean(PB && PB.versi),
      mesinAkar: Boolean(PB && PB.akar),
      mesinIntegrasi: Boolean(PB && PB.integrasi),
      registri: Boolean(PB && PB.registriSistem),
      layananTerpadu: Boolean(PB && PB.mesinLayanan),
      pengujianLayanan: Boolean(PB && PB.ujiLayananTerpadu),
      aplikasiTerdaftar: Boolean(PB && PB.registriSistem &&
        aplikasi.every(item => PB.registriSistem.ambil(item.id))),
      lapisanPusatTerdaftar: Boolean(PB && PB.registriSistem &&
        lapisanPusat.every(item => PB.registriSistem.ambil(item.id)))
    };
    const jumlah = Object.keys(pemeriksaan).length;
    const lulus = Object.values(pemeriksaan).filter(Boolean).length;
    const hasil = Object.freeze({
      nama: NAMA,
      versi: VERSI,
      status: lulus === jumlah ? "TERHUBUNG" : "SEBAGIAN",
      jumlahPemeriksaan: jumlah,
      lulus,
      tertunda: jumlah - lulus,
      pemeriksaan: Object.freeze(pemeriksaan),
      jumlahAplikasi: aplikasi.length,
      jumlahLapisanPusat: lapisanPusat.length,
      waktu: new Date().toISOString()
    });
    if (PB) PB.hasilIntegrasiKeseluruhan = hasil;
    catatStatus(hasil.status, hasil.status);
    if (typeof akar.dispatchEvent === "function" && typeof akar.CustomEvent === "function") {
      akar.dispatchEvent(new CustomEvent("pb:keseluruhan:siap", { detail: hasil }));
    }
    return hasil;
  }

  function mulai() {
    daftarkanAplikasi();
    daftarkanLapisanPusat();
    if (PB && PB.registriSistem && typeof PB.registriSistem.muatInti === "function") {
      try { PB.registriSistem.muatInti(); } catch (galat) {
        if (akar.console) akar.console.warn("[PB] Pemeriksaan registri inti:", galat.message);
      }
    }
    const hasil = periksaKeseluruhan();
    if (PB && typeof PB.daftarkanLayanan === "function") {
      PB.daftarkanLayanan({
        nama: NAMA,
        versi: VERSI,
        status: hasil.status,
        catatan: "Penghubung aplikasi, protokol, mesin akar, registri, dan layanan."
      });
    }
    return hasil;
  }

  const api = Object.freeze({
    nama: NAMA,
    versi: VERSI,
    aplikasi,
    lapisanPusat,
    daftarAplikasi: () => aplikasi.map(item => ({ ...item })),
    daftarLapisanPusat: () => lapisanPusat.map(item => ({ ...item })),
    daftarkanAplikasi,
    daftarkanLapisanPusat,
    periksa: periksaKeseluruhan,
    mulai
  });

  if (PB) PB.keseluruhan = api;
  akar.PBKeseluruhan = api;
  if (akar.document) {
    if (akar.document.readyState === "loading") {
      akar.document.addEventListener("DOMContentLoaded", mulai, { once: true });
    } else {
      mulai();
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
