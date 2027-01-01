"use strict";

/*
 * PANEL PB AWAN √
 * Penghubung tampilan PB INTI ke API peladen mandiri.
 * Tidak menyimpan token, rahasia, atau membuat sumber daya.
 */
(() => {
  const pilih = (pemilih, akar = document) => akar.querySelector(pemilih);
  const buat = (tag, kelas, isi) => {
    const elemen = document.createElement(tag);
    if (kelas) elemen.className = kelas;
    if (isi !== undefined) elemen.textContent = isi;
    return elemen;
  };

  function alamatApi() {
    const meta = pilih('meta[name="pb-api-base"]');
    const nilai = meta && meta.content.trim();
    const dasar = nilai || window.location.origin;
    const alamat = new URL(dasar, window.location.href);
    if (!["https:", "http:"].includes(alamat.protocol)) {
      throw new Error("Alamat API harus menggunakan HTTPS atau HTTP lokal.");
    }
    return alamat.origin;
  }

  const dasar = (() => {
    try { return alamatApi(); }
    catch (galat) { return ""; }
  })();

  function buatPanel() {
    const ringkasan = pilih('.pb_hosting_bagian[data_bagian="ringkasan"]');
    const kisi = pilih(".pb_hosting_kartu_grid", ringkasan || document);
    if (!kisi) return null;

    const panel = buat("article", "pb_hosting_kartu pb_awan_panel");
    const judul = buat("small", "", "PB AWAN √ · PELADEN MANDIRI");
    const status = buat("strong", "", "Belum diperiksa");
    status.id = "pb_awan_status";
    const uraian = buat("p", "", "Memeriksa gerbang API dan basis data pusat.");
    uraian.id = "pb_awan_uraian";

    const tindakan = buat("div", "pb_hosting_tindakan");
    const periksa = buat("button", "tombol", "Periksa koneksi");
    periksa.type = "button";
    periksa.id = "pb_awan_periksa";
    const masuk = buat("button", "tombol utama", "Masuk pemilik melalui GitHub");
    masuk.type = "button";
    masuk.id = "pb_awan_masuk";
    tindakan.append(periksa, masuk);
    panel.append(judul, status, uraian, tindakan);
    kisi.insertAdjacentElement("afterend", panel);
    periksa.addEventListener("click", periksaLayanan);
    masuk.addEventListener("click", mulaiMasuk);
    return { status, uraian, masuk, periksa };
  }

  let tampilan = null;
  function tampilkan(status, uraian) {
    if (!tampilan) return;
    tampilan.status.textContent = status;
    tampilan.uraian.textContent = uraian;
  }

  async function ambil(path) {
    const jawaban = await fetch(dasar + path, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    let data = {};
    try { data = await jawaban.json(); } catch (_) {}
    return { jawaban, data };
  }

  async function periksaLayanan() {
    if (!dasar) {
      tampilkan("Alamat API belum sah", "Atur meta pb-api-base ke alamat HTTPS API PB Awan.");
      return;
    }
    tampilkan("Memeriksa…", "Menghubungi gerbang API pusat.");
    try {
      const hasil = await ambil("/api/pb/status");
      if (!hasil.jawaban.ok || !hasil.data.ok) {
        tampilkan("Peladen belum aktif", "API atau basis data belum tersambung. Kode telah tersedia; pemasangan mesin belum dilakukan.");
        return;
      }
      const sesi = await ambil("/api/auth/sesi");
      if (sesi.jawaban.ok && sesi.data.ok) {
        const siap = await ambil("/api/pb/siap");
        const modul = siap.data.modul || {};
        const aktif = Object.values(modul).filter(nilai => nilai === "aktif").length;
        tampilkan("Terhubung · pemilik masuk", "Identitas acctsysstorage sah. " + aktif + " modul dasar aktif. Provisioning tetap dinonaktifkan.");
      } else {
        tampilkan("API dan basis data tersambung", "Masuk menggunakan akun GitHub pemilik planetbintang untuk membuka status internal.");
      }
    } catch (galat) {
      tampilkan("Koneksi belum tersedia", "Pastikan API PB Awan telah dipasang dan alamat API benar. Tidak ada sumber daya yang dibuat.");
    }
  }

  function mulaiMasuk() {
    if (!dasar) {
      tampilkan("Alamat API belum diatur", "Tetapkan meta pb-api-base setelah alamat HTTPS peladen tersedia.");
      return;
    }
    window.location.assign(dasar + "/api/auth/github");
  }

  function mulai() {
    tampilan = buatPanel();
    if (!tampilan) return;
    if (!dasar) {
      tampilan.masuk.disabled = true;
      tampilan.periksa.disabled = true;
      tampilkan("Konfigurasi API belum tersedia", "Atur alamat HTTPS API pada meta pb-api-base setelah peladen siap.");
      return;
    }
    periksaLayanan();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mulai, { once: true });
  } else {
    mulai();
  }
})();
