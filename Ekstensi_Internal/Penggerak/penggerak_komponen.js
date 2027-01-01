(() => {
  "use strict";
  const basisRepositori = new URL("/", document.currentScript.src);
  const daftarBagian = new Map();
  const daftarJalurKomponen = new Map();
  const daftarFungsi = new Map();
  const aturanDimuat = new Map();
  let siap = false;

  async function bacaBerkas(jalur) {
    const alamat = new URL(String(jalur).replace(/^\/+/, ""), basisRepositori);
    const jawaban = await fetch(alamat.href, { cache: "force-cache" });
    if (!jawaban.ok) throw new Error("Berkas tidak dapat dibaca: " + jalur);
    return jawaban.text();
  }

  function pecah(baris) {
    return baris.split("|").map(nilai => nilai.trim());
  }

  function muatBagian(teks) {
    teks.split(String.fromCharCode(10)).forEach(baris => {
      if (!baris.trim() || baris.trim().startsWith("#")) return;
      const [perintah, nama, sasaran] = pecah(baris);
      if (perintah === "bagian" && nama && sasaran) daftarBagian.set(nama, sasaran);
    });
  }

  function muatDaftarKomponen(teks) {
    teks.split(String.fromCharCode(10)).forEach(baris => {
      if (!baris.trim() || baris.trim().startsWith("#")) return;
      const bagian = pecah(baris);
      if (bagian[0] !== "komponen" || bagian.length < 9) return;
      if (window.PBKomponen.daftarkanDefinisi(baris)) daftarJalurKomponen.set(bagian[1], bagian[8]);
    });
  }

  function muatFungsi(teks) {
    teks.split(String.fromCharCode(10)).forEach(baris => {
      if (!baris.trim() || baris.trim().startsWith("#")) return;
      const [perintah, nama, tindakan, sasaran] = pecah(baris);
      if (perintah === "fungsi" && nama && tindakan) daftarFungsi.set(nama, { tindakan, sasaran: sasaran || "" });
    });
  }

  const sumberDijalankan = new Map();

  function jalankanKodePBKI(teks) {
    const baris = String(teks || "").split(String.fromCharCode(10));
    const nilai = Object.create(null);
    const keluaran = [];
    const adaSitus = baris.some(x => /^\s*situs\s+"[^"]+"\s*\{\s*$/.test(x));
    const adaJudul = baris.some(x => /^\s*judul:\s*"[^"]+";\s*$/.test(x));
    const adaBahasa = baris.some(x => /^\s*bahasa:\s*"Indonesia";\s*$/.test(x));
    const adaMulai = baris.some(x => /^\s*fungsi\s+mulai\s*\(\s*\)\s*\{\s*$/.test(x));
    if (!adaSitus || !adaJudul || !adaBahasa || !adaMulai) throw new Error("Susunan kode PBKI atau penetapan Bahasa Indonesia tidak lengkap.");
    for (const isiAsli of baris) {
      const isi = isiAsli.trim();
      const variabel = isi.match(/^variabel\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*("(?:[^"\\]|\\.)*")\s*;$/);
      if (variabel) {
        nilai[variabel[1]] = JSON.parse(variabel[2]);
        continue;
      }
      const tampil = isi.match(/^tampilkan\(\s*([A-Za-z_][A-Za-z0-9_]*)\s*\)\s*;$/);
      const tampilTeks = isi.match(/^tampilkan\(\s*"([^"]*)"\s*\)\s*;$/);
      if (tampil) {
        if (!Object.prototype.hasOwnProperty.call(nilai, tampil[1])) {
          throw new Error("Nama nilai belum ditetapkan: " + tampil[1]);
        }
        keluaran.push(String(nilai[tampil[1]]));
        continue;
      }
      if (tampilTeks) {
        keluaran.push(tampilTeks[1]);
        continue;
      }
      if (
        isi === "}" ||
        /^situs\s+"[^"]+"\s*\{$/.test(isi) ||
        /^judul:\s*"[^"]+";$/.test(isi) ||
        /^bahasa:\s*"Indonesia";$/.test(isi) ||
        /^fungsi\s+mulai\s*\(\s*\)\s*\{$/.test(isi)
      ) continue;
      if (!isi) continue;
      throw new Error("Perintah PBKI tidak dikenal: " + isi);
    }
    if (!keluaran.length) throw new Error("Kode PBKI tidak menghasilkan keluaran.");
    return Object.freeze({ jumlahBaris: baris.length, jumlahKeluaran: keluaran.length, keluaran: Object.freeze(keluaran) });
  }

  function jalankanMesinLapisan(teks, namaBerkas) {
    const jumlah = String(teks || "").split(String.fromCharCode(10)).filter(x => x.trim()).length;
    if (jumlah < 150) throw new Error(namaBerkas + " harus memuat sedikitnya 150 baris kode aktif.");
    const hasil = jalankanKodePBKI(teks);
    return Object.freeze({ ...hasil, jumlahBarisKode: jumlah });
  }

  function uraikanAturanPBKI(teks, namaBerkas) {
    const baris = String(teks || "").split(String.fromCharCode(10)).filter(x => x.trim());
    if (baris.length < 150) throw new Error(namaBerkas + " harus memuat sedikitnya 150 baris aturan.");
    const bidang = new Set();
    for (let nomor = 0; nomor < baris.length; nomor++) {
      const bagian = baris[nomor].split("|");
      if (bagian.length !== 4 || bagian[0] !== "aturan" || !bagian[1] || !bagian[2] || bagian[3] !== "aktif") {
        throw new Error("Aturan " + namaBerkas + " tidak sah pada baris " + (nomor + 1) + ".");
      }
      bidang.add(bagian[1]);
    }
    if (bidang.size !== 15) throw new Error(namaBerkas + " harus memuat 15 kelompok aturan.");
    return Object.freeze({ jumlahBaris: baris.length, jumlahBidang: bidang.size, bidang: Object.freeze(Array.from(bidang)) });
  }

  async function panggilKomponen(nama, pilihan = {}) {
    const id = String(nama).toLocaleLowerCase("id");
    const jalur = daftarJalurKomponen.get(id);
    if (!jalur) throw new Error("Komponen belum terdaftar: " + nama);
    if (!aturanDimuat.has(id)) {
      const dasar = jalur.slice(0, jalur.lastIndexOf("/") + 1);
      const bagianJalur = dasar.slice(0, -1).split("/");
      const dasarJenis = bagianJalur.slice(0, 3).join("/") + "/";
      const dasarGaya = bagianJalur.slice(0, 4).join("/") + "/";
      const tugas = Promise.all([
        bacaBerkas(dasar + "indeks.aeea"),
        bacaBerkas(dasar + "komponen.aeea"),
        bacaBerkas(dasar + "perilaku.aeea"),
        bacaBerkas(dasar + "aktif.ae"),
        bacaBerkas(dasarJenis + "mesin.ae"),
        bacaBerkas(dasarGaya + "mesin.ae"),
        bacaBerkas(dasar + "mesin.ae")
      ]).then(daftarIsi => {
        const hasilIndeks = uraikanAturanPBKI(daftarIsi[0], "indeks.aeea");
        const hasilKomponen = uraikanAturanPBKI(daftarIsi[1], "komponen.aeea");
        const hasilPerilaku = uraikanAturanPBKI(daftarIsi[2], "perilaku.aeea");
        const jumlahBarisAktif = String(daftarIsi[3]).split(String.fromCharCode(10)).filter(x => x.trim()).length;
        if (jumlahBarisAktif < 150) throw new Error("aktif.ae harus memuat sedikitnya 150 baris kode PBKI.");
        const hasilMesinJenis = jalankanMesinLapisan(daftarIsi[4], "Mesin jenis");
        const hasilMesinGaya = jalankanMesinLapisan(daftarIsi[5], "Mesin gaya");
        const hasilMesinFungsi = jalankanMesinLapisan(daftarIsi[6], "Mesin fungsi");
        const hasilAturan = window.PBKomponen.daftarkanAturan(id, [daftarIsi[0], daftarIsi[1], daftarIsi[2]].join(String.fromCharCode(10)));
        const hasilAktif = jalankanKodePBKI(daftarIsi[3]);
        if (!hasilAturan) throw new Error("Aturan komponen tidak lengkap: " + id);
        sumberDijalankan.set(id, Object.freeze({
          indeks: hasilIndeks, komponen: hasilKomponen, perilaku: hasilPerilaku, aktif: hasilAktif,
          mesin: Object.freeze({ jenis: hasilMesinJenis, gaya: hasilMesinGaya, fungsi: hasilMesinFungsi })
        }));
        aturanDimuat.set(id, true);
        return true;
      });
      aturanDimuat.set(id, tugas);
      try { await tugas; } catch (kesalahan) { aturanDimuat.delete(id); throw kesalahan; }
    } else {
      await aturanDimuat.get(id);
    }
    const hasil = window.PBKomponen.buatJenisKomponen(id, pilihan);
    const sumber = sumberDijalankan.get(id);
    if (hasil && hasil.dataset && sumber && sumber.aktif) {
      hasil.dataset.pbkiProgramAktif = "ya";
      hasil.dataset.pbkiJumlahBaris = String(sumber.aktif.jumlahBaris);
      hasil.dataset.pbkiJumlahKeluaran = String(sumber.aktif.jumlahKeluaran);
    }
    return hasil;
  }
  async function pasangKomponen(nama, sasaran, pilihan = {}) {
    const tujuan = typeof sasaran === "string" ? document.querySelector(sasaran) : sasaran;
    if (!tujuan) throw new Error("Bagian tujuan tidak ditemukan: " + sasaran);
    return panggilKomponen(nama, { ...pilihan, sasaran: tujuan });
  }

  function ambilBagian(nama) {
    const sasaran = daftarBagian.get(String(nama));
    return sasaran ? document.querySelector(sasaran) : null;
  }

  function jalankanFungsi(nama, nilai) {
    const data = daftarFungsi.get(String(nama));
    if (!data) throw new Error("Fungsi belum terdaftar: " + nama);
    const sasaran = data.sasaran ? document.querySelector(data.sasaran) : null;
    if (data.tindakan === "jalur") {
      if (!window.PBEkstensi) throw new Error("Pengatur jalur belum siap.");
      return window.PBEkstensi.bukaJalur(data.sasaran);
    }
    if (data.tindakan === "klik") {
      if (!sasaran) throw new Error("Tombol tujuan tidak ditemukan.");
      sasaran.click();
      return true;
    }
    if (data.tindakan === "fokus") {
      if (!sasaran || typeof sasaran.focus !== "function") return false;
      sasaran.focus();
      return true;
    }
    if (data.tindakan === "cari") {
      if (!sasaran || !document.querySelector("#formPencarian")) return false;
      sasaran.value = String(nilai || "");
      document.querySelector("#formPencarian").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      return true;
    }
    if (data.tindakan === "tampilkan" || data.tindakan === "sembunyikan") {
      if (!sasaran) return false;
      sasaran.hidden = data.tindakan === "sembunyikan";
      return true;
    }
    if (data.tindakan === "pesan") {
      window.PBKomponen.tampilkanNotifikasi(String(nilai || data.sasaran), "info");
      return true;
    }
    if (data.tindakan === "tema") {
      if (!window.PBEkstensi) return false;
      return window.PBEkstensi.panggil("tampilan", "aturTema", nilai || data.sasaran);
    }
    throw new Error("Jenis tindakan tidak dikenal: " + data.tindakan);
  }

  async function terapkanKomponenPada(nama, sasaran, pilihan = {}) {
    const tujuan = typeof sasaran === "string" ? document.querySelector(sasaran) : sasaran;
    if (!tujuan) throw new Error("Bagian tujuan tidak ditemukan: " + sasaran);
    const hasil = await panggilKomponen(nama, pilihan);
    if (hasil && hasil.style && hasil.style.cssText) {
      tujuan.style.cssText = [tujuan.style.cssText, hasil.style.cssText].filter(Boolean).join(";");
    }
    if (hasil && hasil.dataset) {
      tujuan.dataset.pbkiKomponen = String(nama);
      tujuan.dataset.pbkiGaya = hasil.dataset.pbkiGaya || "";
      tujuan.dataset.pbkiFungsi = hasil.dataset.pbkiFungsi || "";
      tujuan.dataset.pbkiAturanAktif = hasil.dataset.pbkiAturanAktif || "ya";
      tujuan.dataset.pbkiProgramAktif = hasil.dataset.pbkiProgramAktif || "ya";
      tujuan.dataset.pbkiJumlahBaris = hasil.dataset.pbkiJumlahBaris || "";
      tujuan.dataset.pbkiJumlahKeluaran = hasil.dataset.pbkiJumlahKeluaran || "";
    }
    tujuan.dataset.pbkiMesin = "aktif";
    return tujuan;
  }

  function status() {
    return {
      siap,
      jumlahBagian: daftarBagian.size,
      jumlahKomponen: daftarJalurKomponen.size,
      jumlahAturanDimuat: Array.from(aturanDimuat.values()).filter(x => x === true).length,
      jumlahSumberAktif: sumberDijalankan.size,
      jumlahFungsi: daftarFungsi.size
    };
  }

  async function mulai() {
    const [susunan, fungsi, komponen] = await Promise.all([
      bacaBerkas("Ekstensi_Internal/Pemanggilan/daftar_pemanggilan.aeea"),
      bacaBerkas("Ekstensi_Internal/Fungsi/daftar_fungsi.ae"),
      bacaBerkas("Ekstensi_Internal/Pemanggilan/daftar_komponen.aeea")
    ]);
    muatBagian(susunan);
    muatFungsi(fungsi);
    muatDaftarKomponen(komponen);
    siap = true;
    window.PBPemanggil = Object.freeze({
      panggilKomponen,
      pasangKomponen,
      terapkanKomponenPada,
      ambilBagian,
      jalankanFungsi,
      jalankanSumberPBKI: teks => jalankanKodePBKI(teks),
      daftarKomponen: () => window.PBKomponen.daftarKomponen(),
      daftarBagian: () => Array.from(daftarBagian.keys()),
      daftarFungsi: () => Array.from(daftarFungsi.keys()),
      status
    });
    document.dispatchEvent(new CustomEvent("pb:pemanggil-siap", { detail: status() }));
  }

  function tungguPustaka() {
    if (window.PBKomponen && window.PBEkstensi) {
      mulai().catch(kesalahan => {
        console.error("Penggerak komponen gagal dimulai:", kesalahan);
        document.dispatchEvent(new CustomEvent("pb:pemanggil-gagal", { detail: { pesan: kesalahan.message } }));
      });
      return;
    }
    document.addEventListener("pb:komponen-terdaftar", tungguPustaka, { once: true });
    document.addEventListener("pb:ekstensi-siap", tungguPustaka, { once: true });
  }

  tungguPustaka();
})();