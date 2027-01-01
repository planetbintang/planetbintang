(() => {
  "use strict";

  const keadaan = {
    mulai: Date.now(),
    inti: false,
    komponen: false,
    pemanggil: false,
    peramban: false,
    kesalahan: []
  };

  const status = document.getElementById("statusSistemUtama");

  function perbarui(pesan) {
    if (status) status.textContent = pesan;
    document.documentElement.dataset.pbStartup = pesan;
  }

  function catat(jenis, pesan) {
    const data = Object.freeze({
      jenis: String(jenis || "kesalahan"),
      pesan: String(pesan || "Kesalahan tidak diketahui"),
      waktu: new Date().toISOString()
    });
    keadaan.kesalahan.push(data);
    if (keadaan.kesalahan.length > 30) keadaan.kesalahan.shift();
    console.error("[PLANETBINTANG STARTUP]", data.jenis, data.pesan);
    perbarui("Gangguan pemuatan · " + data.jenis);
  }

  function periksa() {
    keadaan.inti = Boolean(window.PBInti);
    keadaan.komponen = Boolean(window.PBKomponen);
    keadaan.pemanggil = Boolean(window.PBPemanggil);

    const belumSiap = [];
    if (!keadaan.inti) belumSiap.push("sistem inti");
    if (!keadaan.komponen) belumSiap.push("mesin komponen");
    if (!keadaan.pemanggil) belumSiap.push("pemanggil ekstensi");
    if (!keadaan.peramban) belumSiap.push("peramban internal");

    if (belumSiap.length) {
      perbarui("Menyiapkan sistem · " + belumSiap.join(" · "));
      return false;
    }

    perbarui("Sistem inti PlanetBintang aktif");
    return true;
  }

  window.addEventListener("error", peristiwa => {
    const sumber = peristiwa.filename ? " · " + peristiwa.filename : "";
    catat("galat_jalannya_sistem", (peristiwa.message || "Galat skrip") + sumber);
  });

  window.addEventListener("unhandledrejection", peristiwa => {
    const alasan = peristiwa.reason;
    catat("janji_gagal", alasan && alasan.message ? alasan.message : String(alasan));
  });

  document.addEventListener("pb:inti-siap", () => {
    keadaan.inti = true;
    periksa();
  });

  document.addEventListener("pb:komponen-terdaftar", () => {
    keadaan.komponen = true;
    periksa();
  });

  document.addEventListener("pb:pemanggil-siap", () => {
    keadaan.pemanggil = true;
    periksa();
  });

  document.addEventListener("pb:pemanggil-gagal", peristiwa => {
    const pesan = peristiwa.detail && peristiwa.detail.pesan;
    catat("pemanggil_gagal", pesan || "Penggerak komponen gagal dimulai.");
  });

  document.addEventListener("pb:peramban-siap", () => {
    keadaan.peramban = true;
    periksa();
  });

  window.PBStartup = Object.freeze({
    status: () => Object.freeze({
      ...keadaan,
      inti: Boolean(window.PBInti),
      komponen: Boolean(window.PBKomponen),
      pemanggil: Boolean(window.PBPemanggil),
      peramban: keadaan.peramban,
      kesalahan: keadaan.kesalahan.slice()
    }),
    periksa
  });

  window.setTimeout(() => {
    if (!periksa()) {
      const belumSiap = [];
      if (!window.PBInti) belumSiap.push("sistem inti");
      if (!window.PBKomponen) belumSiap.push("mesin komponen");
      if (!window.PBPemanggil) belumSiap.push("pemanggil ekstensi");
      if (!keadaan.peramban) belumSiap.push("peramban internal");
      catat("batas_waktu_startup", "Bagian yang belum siap setelah 15 detik: " + belumSiap.join(", ") + ".");
    }
  }, 15000);

  periksa();
})();