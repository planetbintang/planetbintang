(() => {
  "use strict";

  const keadaan = {
    riwayat: [],
    posisi: -1,
    bingkai: null,
    lapisan: null,
    alamat: null,
    judul: null,
    status: null,
    daftarJalur: new Map(),
    aktif: false
  };

  const buat = (nama, kelas, isi) => {
    const unsur = document.createElement(nama);
    if (kelas) unsur.className = kelas;
    if (isi !== undefined) unsur.textContent = String(isi);
    return unsur;
  };

  function alamatLokal(masukan) {
    const teks = String(masukan || "").trim();
    if (!teks) throw new Error("Alamat tujuan belum diisi.");
    if (/^pb:\/\//i.test(teks)) {
      const jalur = teks.slice(5).replace(/^\/+/, "").toLowerCase();
      const map = keadaan.daftarJalur.get(jalur);
      if (!map) throw new Error("Alamat PB tidak terdaftar: " + jalur);
      return new URL(map, location.href).href;
    }
    const tujuan = new URL(teks, location.href);
    if (tujuan.origin !== location.origin) {
      throw new Error("Peramban internal hanya membuka alamat dari situs PlanetBintang.");
    }
    if (!/^https?:$/.test(tujuan.protocol)) throw new Error("Jenis alamat tidak diizinkan.");
    return tujuan.href;
  }

  function ubahStatus(pesan) {
    if (keadaan.status) keadaan.status.textContent = pesan;
  }

  function simpanRiwayat(alamat) {
    keadaan.riwayat = keadaan.riwayat.slice(0, keadaan.posisi + 1);
    keadaan.riwayat.push(alamat);
    keadaan.posisi = keadaan.riwayat.length - 1;
    if (keadaan.alamat) keadaan.alamat.value = alamat.replace(location.origin, "");
  }

  function muatAlamat(alamat, simpan = true) {
    let tujuan;
    try {
      tujuan = alamatLokal(alamat);
    } catch (kesalahan) {
      ubahStatus(kesalahan.message);
      return false;
    }
    if (simpan) simpanRiwayat(tujuan);
    if (keadaan.alamat) keadaan.alamat.value = tujuan.replace(location.origin, "");
    if (keadaan.bingkai) {
      keadaan.bingkai.src = tujuan;
      ubahStatus("Memuat halaman internal PlanetBintang…");
    }
    return true;
  }

  function mundur() {
    if (keadaan.posisi <= 0) return;
    keadaan.posisi -= 1;
    muatAlamat(keadaan.riwayat[keadaan.posisi], false);
  }

  function maju() {
    if (keadaan.posisi >= keadaan.riwayat.length - 1) return;
    keadaan.posisi += 1;
    muatAlamat(keadaan.riwayat[keadaan.posisi], false);
  }

  function segarkan() {
    if (!keadaan.bingkai || !keadaan.bingkai.src) return;
    keadaan.bingkai.contentWindow.location.reload();
    ubahStatus("Halaman internal disegarkan.");
  }

  function tutup() {
    if (keadaan.lapisan) keadaan.lapisan.hidden = true;
    document.body.classList.remove("pb-peramban-terbuka");
    keadaan.aktif = false;
  }

  function buatAntarmuka() {
    if (keadaan.lapisan) return;
    const lapisan = buat("section", "pb-peramban");
    lapisan.hidden = true;
    lapisan.setAttribute("aria-label", "Peramban internal PlanetBintang");

    const kepala = buat("header", "pb-peramban__kepala");
    const merek = buat("strong", "pb-peramban__merek", "PB PERAMBAN");
    const tombolMundur = buat("button", "pb-peramban__tombol", "‹");
    const tombolMaju = buat("button", "pb-peramban__tombol", "›");
    const tombolSegarkan = buat("button", "pb-peramban__tombol", "↻");
    const alamat = buat("input", "pb-peramban__alamat");
    alamat.type = "text";
    alamat.placeholder = "pb://beranda atau alamat situs PlanetBintang";
    alamat.setAttribute("aria-label", "Alamat internal");
    const tombolBuka = buat("button", "pb-peramban__buka", "Buka");
    const tombolTutup = buat("button", "pb-peramban__tutup", "Tutup");
    kepala.append(merek, tombolMundur, tombolMaju, tombolSegarkan, alamat, tombolBuka, tombolTutup);

    const status = buat("div", "pb-peramban__status", "Peramban internal siap.");
    const bingkai = buat("iframe", "pb-peramban__isi");
    bingkai.title = "Halaman internal PlanetBintang";
    bingkai.referrerPolicy = "same-origin";
    bingkai.addEventListener("load", () => ubahStatus("Halaman internal selesai dimuat."));
    bingkai.addEventListener("error", () => ubahStatus("Halaman internal gagal dimuat."));

    lapisan.append(kepala, status, bingkai);
    document.body.append(lapisan);
    keadaan.lapisan = lapisan;
    keadaan.alamat = alamat;
    keadaan.status = status;
    keadaan.bingkai = bingkai;

    tombolMundur.addEventListener("click", mundur);
    tombolMaju.addEventListener("click", maju);
    tombolSegarkan.addEventListener("click", segarkan);
    tombolBuka.addEventListener("click", () => muatAlamat(alamat.value));
    tombolTutup.addEventListener("click", tutup);
    alamat.addEventListener("keydown", peristiwa => {
      if (peristiwa.key === "Enter") muatAlamat(alamat.value);
      if (peristiwa.key === "Escape") tutup();
    });
  }

  function daftarAlamat(nama, alamat) {
    const kunci = String(nama || "").replace(/^pb:\/\//i, "").toLowerCase();
    if (!kunci || typeof alamat !== "string") return false;
    try {
      const tujuan = new URL(alamat, location.href);
      if (tujuan.origin !== location.origin) return false;
      keadaan.daftarJalur.set(kunci, tujuan.href);
      return true;
    } catch (_) {
      return false;
    }
  }

  function tampilkan(alamat = "pb://beranda") {
    buatAntarmuka();
    keadaan.lapisan.hidden = false;
    document.body.classList.add("pb-peramban-terbuka");
    keadaan.aktif = true;
    if (alamat) muatAlamat(alamat);
    keadaan.alamat.focus();
    return true;
  }

  function status() {
    return Object.freeze({
      aktif: keadaan.aktif,
      jumlahAlamat: keadaan.daftarJalur.size,
      jumlahRiwayat: keadaan.riwayat.length,
      posisiRiwayat: keadaan.posisi,
      jenis: "Peramban internal berbasis lingkungan peramban perangkat"
    });
  }

  async function muatAturan() {
    try {
      const jawaban = await fetch("Ekstensi_Internal/Peramban/aturan_peramban.nz", { cache: "no-cache" });
      if (!jawaban.ok) throw new Error("Aturan peramban tidak dapat dibaca.");
      (await jawaban.text()).split(/\r?\n/).forEach(baris => {
        const bagian = baris.split("|");
        if (bagian[0] === "alamat" && bagian[1] && bagian[2]) daftarAlamat(bagian[1], bagian[2]);
      });
    } catch (kesalahan) {
      console.warn("Aturan peramban internal belum lengkap:", kesalahan);
    }
    daftarAlamat("beranda", "./");
    daftarAlamat("pbki", "Aplikasi/PBKI/index.html");
    daftarAlamat("dokumentasi", "Dokumentasi/");
    daftarAlamat("direktori", "./");
    document.dispatchEvent(new CustomEvent("pb:peramban-siap", { detail: status() }));
  }

  window.PBPeramban = Object.freeze({
    tampilkan,
    tutup,
    muatAlamat,
    daftarAlamat,
    mundur,
    maju,
    segarkan,
    status
  });

  muatAturan();
})();