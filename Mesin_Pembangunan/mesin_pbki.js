(() => {
  "use strict";

  const ambil = (id) => document.getElementById(id);
  const editor = ambil("editorKode");
  const konsol = ambil("konsol");
  const keluaran = ambil("keluaran");

  const kodeAwal = [
    'situs "PlanetBintang" {',
    '  judul: "Ruang Pembangunan PBKI";',
    '  bahasa: "Indonesia";',
    '',
    '  fungsi mulai() {',
    '    variabel nama = "PlanetBintang";',
    '    tampilkan("Selamat datang di " + nama);',
    '    tampilkan("Kode memakai kata Indonesia dan simbol umum.");',
    '  }',
    '}'
  ].join("\n");

  const kataPerintah = new Set([
    "situs", "fungsi", "variabel", "tetap", "jika", "selain",
    "ulangi", "selama", "tampilkan", "kembali", "benar", "salah"
  ]);
  const kataKeterangan = new Set(["judul", "bahasa"]);
  const simbolSah = new Set([
    "{", "}", "(", ")", "[", "]", ";", ":", ",", ".", "=",
    "+", "-", "*", "/", "%", "!", "<", ">", "<=", ">=",
    "==", "!=", "&&", "||"
  ]);

  function catat(jenis, pesan) {
    const baris = document.createElement("p");
    baris.className = "baris-konsol " + jenis;
    const label = document.createElement("span");
    label.textContent = jenis === "gagal" ? "KESALAHAN" : jenis === "sukses" ? "BERHASIL" : "INFO";
    baris.append(label, document.createTextNode(" " + pesan));
    konsol.appendChild(baris);
    konsol.scrollTop = konsol.scrollHeight;
    if (window.PBKomponen) window.PBKomponen.catatAktivitas({jenis, pesan});
  }

  function uraikan(teks) {
    const token = [];
    let posisi = 0;
    while (posisi < teks.length) {
      const sisa = teks.slice(posisi);
      const kosong = sisa.match(/^\s+/);
      if (kosong) { posisi += kosong[0].length; continue; }
      if (sisa.startsWith("//")) {
        const akhir = sisa.indexOf("\n");
        posisi += akhir < 0 ? sisa.length : akhir;
        continue;
      }
      const teksPetik = sisa.match(/^"(?:[^"\\]|\\.)*"/);
      if (teksPetik) {
        let nilai;
        try { nilai = JSON.parse(teksPetik[0]); }
        catch (_) { return {baik:false,pesan:"Teks berkutip tidak sah pada posisi " + (posisi + 1) + "."}; }
        token.push({jenis:"teks",nilai:teksPetik[0],isi:nilai,posisi});
        posisi += teksPetik[0].length;
        continue;
      }
      const angka = sisa.match(/^-?\d+(?:\.\d+)?/);
      if (angka) {
        token.push({jenis:"angka",nilai:angka[0],isi:Number(angka[0]),posisi});
        posisi += angka[0].length;
        continue;
      }
      const nama = sisa.match(/^[A-Za-z_][A-Za-z0-9_]*/);
      if (nama) {
        token.push({jenis:"nama",nilai:nama[0],isi:nama[0],posisi});
        posisi += nama[0].length;
        continue;
      }
      const tanda = sisa.match(/^(?:==|!=|<=|>=|&&|\|\||[{}()[\];:,.=+*/%!<>-])/);
      if (tanda) {
        if (!simbolSah.has(tanda[0])) return {baik:false,pesan:"Simbol tidak didukung: " + tanda[0]};
        token.push({jenis:"simbol",nilai:tanda[0],isi:tanda[0],posisi});
        posisi += tanda[0].length;
        continue;
      }
      return {baik:false,pesan:"Karakter tidak dikenal pada posisi " + (posisi + 1) + ": " + sisa[0]};
    }
    return {baik:true,token};
  }

  function periksa(teks) {
    const hasilUrai = uraikan(teks);
    if (!hasilUrai.baik) return hasilUrai;
    const token = hasilUrai.token;
    const tumpukan = [];
    const pasangan = {")":"(","]":"[","}":"{"};
    for (const bagian of token) {
      if (["(", "[", "{"].includes(bagian.nilai)) tumpukan.push(bagian);
      if ([")", "]", "}"].includes(bagian.nilai)) {
        const buka = tumpukan.pop();
        if (!buka || buka.nilai !== pasangan[bagian.nilai]) {
          return {baik:false,pesan:"Pasangan simbol tidak sesuai pada posisi " + (bagian.posisi + 1) + "."};
        }
      }
      if (bagian.jenis === "nama" &&
          !kataPerintah.has(bagian.nilai) &&
          !kataKeterangan.has(bagian.nilai) &&
          !["mulai"].includes(bagian.nilai)) {
        const sebelumnya = token[token.indexOf(bagian) - 1];
        if (!sebelumnya || !["variabel", "tetap"].includes(sebelumnya.nilai)) {
          // Nama variabel dan nilai yang dirujuk diperiksa saat proses dijalankan.
        }
      }
    }
    if (tumpukan.length) return {baik:false,pesan:"Simbol pembuka belum ditutup: " + tumpukan[tumpukan.length - 1].nilai};
    if (!/^situs\s+"[^"]+"\s*\{/.test(teks.trim())) {
      return {baik:false,pesan:'Awali kode dengan situs "Nama Situs" { ... }.'};
    }
    if (!/\bfungsi\s+mulai\s*\(\s*\)\s*\{/.test(teks)) {
      return {baik:false,pesan:"Fungsi mulai() wajib tersedia sebagai titik awal."};
    }
    return {baik:true,pesan:"Susunan program dan pasangan simbol umum dinyatakan benar.",token};
  }

  function pecahNilai(teks, nilai) {
    const sumber = teks.trim();
    if (/^"(?:[^"\\]|\\.)*"$/.test(sumber)) return JSON.parse(sumber);
    if (/^-?\d+(?:\.\d+)?$/.test(sumber)) return Number(sumber);
    if (sumber === "benar") return true;
    if (sumber === "salah") return false;
    if (Object.prototype.hasOwnProperty.call(nilai, sumber)) return nilai[sumber];

    const bagian = sumber.match(/^(.+?)\s*([+*/%-])\s*(.+)$/);
    if (bagian) {
      const kiri = pecahNilai(bagian[1], nilai);
      const kanan = pecahNilai(bagian[3], nilai);
      if (bagian[2] === "+") return typeof kiri === "string" || typeof kanan === "string" ? String(kiri) + String(kanan) : Number(kiri) + Number(kanan);
      if (bagian[2] === "-") return Number(kiri) - Number(kanan);
      if (bagian[2] === "*") return Number(kiri) * Number(kanan);
      if (bagian[2] === "/") {
        if (Number(kanan) === 0) throw new Error("Pembagian dengan nol tidak diperbolehkan.");
        return Number(kiri) / Number(kanan);
      }
      if (bagian[2] === "%") return Number(kiri) % Number(kanan);
    }
    throw new Error("Nilai tidak dikenal: " + sumber);
  }

  async function jalankan(teks) {
    if (!tataBahasaSiap) return {baik:false,pesan:"Tata bahasa internal PBKI belum selesai dimuat.",hasil:[]};
    const pemeriksaan = periksa(teks);
    if (!pemeriksaan.baik) return {baik:false,pesan:pemeriksaan.pesan,hasil:[]};

    const nilai = Object.create(null);
    const hasil = [];
    const komponen = [];
    const baris = teks.split("\n");
    let dalamFungsi = false;
    let kedalamanFungsi = 0;

    for (let nomor = 0; nomor < baris.length; nomor++) {
      const isi = baris[nomor].replace(/\/\/.*$/, "").trim();
      if (!isi) continue;
      if (/^fungsi\s+mulai\s*\(\s*\)\s*\{$/.test(isi)) {
        dalamFungsi = true;
        kedalamanFungsi = 1;
        continue;
      }
      if (!dalamFungsi) continue;
      if (isi === "}") {
        kedalamanFungsi--;
        if (kedalamanFungsi <= 0) dalamFungsi = false;
        continue;
      }
      if (isi === "kembali;") break;

      const buat = isi.match(/^(variabel|tetap)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/);
      if (buat) {
        if (Object.prototype.hasOwnProperty.call(nilai, buat[2])) {
          return {baik:false,pesan:"Nama sudah digunakan pada baris " + (nomor + 1) + ": " + buat[2],hasil:[]};
        }
        try { nilai[buat[2]] = pecahNilai(buat[3], nilai); }
        catch (kesalahan) { return {baik:false,pesan:"Baris " + (nomor + 1) + ": " + kesalahan.message,hasil:[]}; }
        continue;
      }

      const tampil = isi.match(/^tampilkan\s*\((.*)\)\s*;$/);
      if (tampil) {
        try { hasil.push(String(pecahNilai(tampil[1], nilai))); }
        catch (kesalahan) { return {baik:false,pesan:"Baris " + (nomor + 1) + ": " + kesalahan.message,hasil:[]}; }
        continue;
      }

      const gunakan = isi.match(/^gunakan_komponen\s*\(\s*"([^"]+)"\s*\)\s*;$/);
      if (gunakan) {
        if (!window.PBPemanggil) return {baik:false,pesan:"Pemanggil komponen belum siap.",hasil:[]};
        try {
          const node = await window.PBPemanggil.panggilKomponen(gunakan[1], { judul: gunakan[1], teks: gunakan[1] });
          komponen.push({ node, sasaran: "#keluaran" });
          hasil.push("Komponen dipanggil: " + gunakan[1]);
        } catch (kesalahan) {
          return {baik:false,pesan:"Komponen " + gunakan[1] + " gagal dipanggil: " + kesalahan.message,hasil:[]};
        }
        continue;
      }

      const bukaPeramban = isi.match(/^buka_peramban\s*\(\s*"([^"]+)"\s*\)\s*;$/);
      if (bukaPeramban) {
        const peramban = window.parent && window.parent.PBPeramban;
        if (!peramban) return {baik:false,pesan:"Peramban internal belum siap.",hasil:[]};
        peramban.tampilkan(bukaPeramban[1]);
        hasil.push("Peramban internal dibuka: " + bukaPeramban[1]);
        continue;
      }

      const ubahTeks = isi.match(/^ubah_teks\s*\(\s*"([^"]+)"\s*,\s*(.+)\)\s*;$/);
      if (ubahTeks) {
        const induk = window.parent && window.parent.document;
        const tujuan = induk && induk.querySelector(ubahTeks[1]);
        if (!tujuan) return {baik:false,pesan:"Bagian tampilan tidak ditemukan: " + ubahTeks[1],hasil:[]};
        try { tujuan.textContent = String(pecahNilai(ubahTeks[2], nilai)); }
        catch (kesalahan) { return {baik:false,pesan:"Nilai perubahan tidak sah: " + kesalahan.message,hasil:[]}; }
        hasil.push("Teks bagian tampilan berhasil diubah.");
        continue;
      }

      const indukTampilan = window.parent && window.parent.document;
      const aturGaya = isi.match(/^atur_gaya\s*\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)\s*;$/);
      if (aturGaya) {
        const tujuan = indukTampilan && indukTampilan.querySelector(aturGaya[1]);
        const petaBidang = {
          warna:"color",latar:"backgroundColor",warna_garis:"borderColor",tebal_garis:"borderWidth",
          jenis_garis:"borderStyle",lengkung:"borderRadius",jarak_dalam:"padding",jarak_luar:"margin",
          tampilan:"display",lebar:"width",tinggi:"height",ukuran_teks:"fontSize",tebal_teks:"fontWeight",
          rata_teks:"textAlign",jarak_antar:"gap",arah_isi:"justifyContent",rata_isi:"alignItems",
          tembus_pandang:"opacity",luapan:"overflow",bayang:"boxShadow"
        };
        const petaWarna = {biru:"#2368c8",putih:"#ffffff",hitam:"#14243b",kelabu:"#718198",hijau:"#16845b",merah:"#c04444",ungu:"#7254a5",jingga:"#b96b24",bening:"transparent"};
        if (!tujuan || !petaBidang[aturGaya[2]]) return {baik:false,pesan:"Bagian atau gaya tidak ditemukan.",hasil:[]};
        tujuan.style[petaBidang[aturGaya[2]]] = petaWarna[aturGaya[3]] || aturGaya[3];
        hasil.push("Gaya lapisan tampilan berhasil diubah.");
        continue;
      }

      const aturAtribut = isi.match(/^atur_atribut\s*\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]*)"\s*\)\s*;$/);
      if (aturAtribut) {
        const tujuan = indukTampilan && indukTampilan.querySelector(aturAtribut[1]);
        const petaAtribut = {judul:"title",peran:"role",nama:"name",jenis:"type",petunjuk:"placeholder",nilai:"value",label:"aria-label"};
        if (!tujuan || !petaAtribut[aturAtribut[2]]) return {baik:false,pesan:"Bagian atau atribut tidak ditemukan.",hasil:[]};
        tujuan.setAttribute(petaAtribut[aturAtribut[2]],aturAtribut[3]);
        hasil.push("Atribut lapisan tampilan berhasil diubah.");
        continue;
      }

      const buatBagian = isi.match(/^buat_bagian\s*\(\s*"([^"]+)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]+)"\s*\)\s*;$/);
      if (buatBagian) {
        const petaTag = {wadah:"div",bagian:"section",artikel:"article",bilahan:"aside",navigasi:"nav",kepala:"header",kaki:"footer",uraian:"p",judul:"h2",teks:"span",tombol:"button",label:"label"};
        const tag = petaTag[buatBagian[1]];
        const tujuan = indukTampilan && indukTampilan.querySelector(buatBagian[4]);
        if (!tag || !tujuan) return {baik:false,pesan:"Jenis bagian atau sasaran tidak ditemukan.",hasil:[]};
        const bagianBaru = indukTampilan.createElement(tag);
        bagianBaru.className = buatBagian[2];
        bagianBaru.textContent = String(pecahNilai(buatBagian[3], nilai));
        tujuan.append(bagianBaru);
        hasil.push("Bagian baru berhasil ditambahkan ke tampilan.");
        continue;
      }

      const jalankanFungsi = isi.match(/^jalankan_fungsi\s*\(\s*"([^"]+)"(?:\s*,\s*(.+))?\)\s*;$/);
      if (jalankanFungsi) {
        if (!window.PBPemanggil) return {baik:false,pesan:"Pemanggil fungsi belum siap.",hasil:[]};
        try {
          const nilaiMasukan = jalankanFungsi[2] ? pecahNilai(jalankanFungsi[2], nilai) : undefined;
          const hasilFungsi = await window.PBPemanggil.jalankanFungsi(jalankanFungsi[1], nilaiMasukan);
          hasil.push("Fungsi internal dijalankan: " + jalankanFungsi[1]);
          if (hasilFungsi !== undefined) hasil.push(String(hasilFungsi));
        } catch (kesalahan) {
          return {baik:false,pesan:"Fungsi internal gagal: " + kesalahan.message,hasil:[]};
        }
        continue;
      }

      const terapkanLapisan = isi.match(/^terapkan_lapisan\s*\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)\s*;$/);
      if (terapkanLapisan) {
        if (!window.PBPemanggil || typeof window.PBPemanggil.terapkanKomponenPada !== "function") return {baik:false,pesan:"Mesin lapisan belum siap.",hasil:[]};
        try {
          await window.PBPemanggil.terapkanKomponenPada(terapkanLapisan[1], terapkanLapisan[2]);
          hasil.push("Lapisan sistem diperbarui dengan komponen " + terapkanLapisan[1] + ".");
        } catch (kesalahan) {
          return {baik:false,pesan:"Penerapan lapisan gagal: " + kesalahan.message,hasil:[]};
        }
        continue;
      }

      const pasang = isi.match(/^pasang_komponen\s*\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)\s*;$/);
      if (pasang) {
        if (!window.PBPemanggil) return {baik:false,pesan:"Pemanggil komponen belum siap.",hasil:[]};
        try {
          const tujuan = document.querySelector(pasang[2]);
          if (!tujuan) throw new Error("Bagian tujuan tidak ditemukan: " + pasang[2]);
          const node = await window.PBPemanggil.panggilKomponen(pasang[1], { judul: pasang[1], teks: pasang[1] });
          komponen.push({ node, sasaran: pasang[2] });
          hasil.push("Komponen dipasang: " + pasang[1]);
        } catch (kesalahan) {
          return {baik:false,pesan:"Pemasangan komponen gagal: " + kesalahan.message,hasil:[]};
        }
        continue;
      }

      return {baik:false,pesan:"Perintah belum didukung pada baris " + (nomor + 1) + ": " + isi,hasil:[]};
    }
    return {baik:true,pesan:"Proses selesai. " + hasil.length + " keluaran dibuat dan " + komponen.length + " komponen dipanggil.",hasil,komponen};
  }

  function tampilkanHasil(daftar, komponen = []) {
    keluaran.replaceChildren();
    if (!daftar.length) {
      const kosong = document.createElement("div");
      kosong.className = "kosong";
      const judul = document.createElement("strong");
      judul.textContent = "Proses selesai tanpa keluaran";
      const uraian = document.createElement("p");
      uraian.textContent = "Tambahkan perintah tampilkan(...) di dalam fungsi mulai().";
      kosong.append(judul, uraian);
      keluaran.append(kosong);
    } else {
      daftar.forEach((isi) => {
        const elemen = document.createElement("div");
        elemen.className = "hasil-baris";
        elemen.textContent = isi;
        keluaran.append(elemen);
      });
    }
    komponen.forEach(item => {
      const sasaran = item.sasaran === "#keluaran" ? keluaran : document.querySelector(item.sasaran);
      if (sasaran && item.node) sasaran.append(item.node);
    });
    ambil("jumlahKeluaran").textContent = daftar.length + " keluaran · " + komponen.length + " komponen";
    ambil("statusPratinjau").textContent = "Hasil proses tersedia";
  }

  function hitungBaris() {
    const jumlah = editor.value.split("\n").length;
    ambil("jumlahBaris").textContent = jumlah + " baris";
  }

  function periksaAksi() {
    if (!tataBahasaSiap) { catat("gagal", "Tata bahasa PBKI belum siap."); return false; }
    const hasil = periksa(editor.value);
    ambil("statusSintaks").textContent = hasil.baik ? "Sintaks dasar valid" : "Perlu perbaikan";
    ambil("statusEditor").textContent = hasil.baik ? "Pemeriksaan berhasil" : "Ada kesalahan";
    catat(hasil.baik ? "sukses" : "gagal", hasil.pesan);
    if (window.PBKomponen) window.PBKomponen.tampilkanNotifikasi(hasil.pesan, hasil.baik ? "sukses" : "gagal");
    ambil("statusSistem").textContent = hasil.baik ? "Pemeriksaan selesai" : "Perlu pemeriksaan";
    return hasil.baik;
  }

  async function jalankanAksi() {
    const hasil = await jalankan(editor.value);
    if (!hasil.baik) {
      ambil("statusEksekusi").textContent = "Proses dihentikan";
      ambil("statusEditor").textContent = "Proses gagal";
      ambil("statusSistem").textContent = "Kesalahan proses";
      catat("gagal", hasil.pesan);
      if (window.PBKomponen) window.PBKomponen.tampilkanNotifikasi(hasil.pesan, "gagal");
      return;
    }
    tampilkanHasil(hasil.hasil, hasil.komponen || []);
    ambil("statusEksekusi").textContent = "Proses selesai";
    ambil("statusEditor").textContent = "Berhasil dijalankan";
    ambil("statusSistem").textContent = "Proses selesai";
    catat("sukses", hasil.pesan);
    if (window.PBKomponen) window.PBKomponen.tampilkanNotifikasi(hasil.pesan, "sukses");
  }

  editor.addEventListener("input", () => {
    hitungBaris();
    ambil("statusEditor").textContent = "Ada perubahan kode";
    try { localStorage.setItem("pbki_kode_terakhir", editor.value); } catch (_) {}
  });
  editor.addEventListener("keydown", (peristiwa) => {
    if (peristiwa.key === "Tab") {
      peristiwa.preventDefault();
      editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
    }
  });
  ambil("tombolPeriksa").addEventListener("click", periksaAksi);
  ambil("tombolJalankan").addEventListener("click", jalankanAksi);
  ambil("tombolContoh").addEventListener("click", () => {
    editor.value = kodeAwal;
    hitungBaris();
    ambil("statusEditor").textContent = "Kode awal dimuat";
    catat("info", "Kode awal PBKI dimuat ke editor.");
  });
  ambil("tombolBersihkan").addEventListener("click", () => {
    konsol.replaceChildren();
    catat("info", "Konsol dibersihkan.");
  });

  const perintahPBKI = Object.freeze(["situs", "fungsi", "variabel", "tetap", "tampilkan", "gunakan_komponen", "pasang_komponen", "buka_peramban", "ubah_teks", "atur_gaya", "atur_atribut", "buat_bagian", "jalankan_fungsi", "terapkan_lapisan", "kembali"]);
  let tataBahasaSiap = false;
  let aturanBahasa = new Map();

  async function muatTataBahasa() {
    const jawaban = await fetch("../../Ekstensi_Internal/PBKI/tata_bahasa.nz", { cache: "no-cache" });
    if (!jawaban.ok) throw new Error("Berkas tata bahasa PBKI tidak dapat dibaca.");
    const baris = (await jawaban.text()).split(/\r?\n/).filter(x => x.trim());
    if (baris.length < 150) throw new Error("Tata bahasa PBKI memerlukan sedikitnya 150 baris aturan aktif.");
    const sementara = new Map();
    for (let nomor = 0; nomor < baris.length; nomor++) {
      const bagian = baris[nomor].split("|");
      if (bagian.length !== 4 || bagian[0] !== "aturan" || !bagian[1] || !bagian[2] || bagian[3] !== "aktif") {
        throw new Error("Aturan tata bahasa tidak sah pada baris " + (nomor + 1) + ".");
      }
      if (!sementara.has(bagian[1])) sementara.set(bagian[1], new Set());
      sementara.get(bagian[1]).add(bagian[2]);
    }
    const belumAda = perintahPBKI.filter(perintah => !sementara.has(perintah));
    if (belumAda.length) throw new Error("Perintah belum memiliki aturan: " + belumAda.join(", "));
    aturanBahasa = sementara;
    tataBahasaSiap = true;
    return Object.freeze({ jumlahBaris: baris.length, jumlahKelompok: sementara.size, jumlahPerintah: perintahPBKI.length });
  }
  const mesinPBKI = Object.freeze({
    nama: "PBKI",
    bahasa: "Indonesia",
    periksa,
    jalankan,
    daftarPerintah: () => perintahPBKI.slice(),
    statusTataBahasa: () => Object.freeze({ siap: tataBahasaSiap, jumlahKelompok: aturanBahasa.size, jumlahAturan: Array.from(aturanBahasa.values()).reduce((jumlah, daftar) => jumlah + daftar.size, 0) })
  });
  window.PBMesinKode = mesinPBKI;
  window.PBKI = mesinPBKI;

  async function muatIntiPBKI() {
    try {
      const hasilTataBahasa = await muatTataBahasa();
      catat("sukses", "Tata bahasa PBKI aktif: " + hasilTataBahasa.jumlahBaris + " aturan pada " + hasilTataBahasa.jumlahKelompok + " kelompok.");
      const jawaban = await fetch("../../Ekstensi_Internal/PBKI/inti_pbki.ae", { cache: "no-cache" });
      if (!jawaban.ok) throw new Error("Berkas inti PBKI tidak dapat dibaca.");
      const hasilInti = await jalankan(await jawaban.text());
      if (!hasilInti.baik) throw new Error(hasilInti.pesan);
      ambil("statusSistem").textContent = "Mesin PBKI aktif · Bahasa Indonesia";
      catat("sukses", "Inti PBKI berhasil diperiksa dan dijalankan.");
    } catch (kesalahan) {
      ambil("statusSistem").textContent = "Mesin PBKI memerlukan pemeriksaan";
      catat("gagal", "Pemuatan inti PBKI gagal: " + kesalahan.message);
    }
  }
  muatIntiPBKI();

  try {
    const tersimpan = localStorage.getItem("pbki_kode_terakhir");
    if (tersimpan) editor.value = tersimpan;
  } catch (_) {}
  hitungBaris();
  catat("info", "Mesin PBKI siap. Kata kunci berbahasa Indonesia dan simbol umum aktif.");
})();