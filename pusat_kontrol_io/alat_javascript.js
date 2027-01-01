/* KERNEL PUSAT KONTROL IO PLANETBINTANG
   Seluruh masukan divalidasi sebelum diteruskan ke keluaran.
   Penyimpanan peramban hanya untuk sesi lokal perangkat ini. */
"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const keadaan = {
    objek: [],
    sesi: "langsung",
    indeks: 0,
    catatan: [],
    urutanDesimal: "012345678910",
    urutanKendali: "101234567891"
  };
  const ukuranAman = (nilai) => Number.isSafeInteger(nilai) && nilai >= 0;
  const tulis = (pesan) => {
    const waktu = new Date().toLocaleTimeString("id-ID");
    keadaan.catatan.unshift("[" + waktu + "] " + pesan);
    keadaan.catatan = keadaan.catatan.slice(0, 40);
    $("keluaran").textContent = keadaan.catatan.join("\n");
  };
  const formatUkuran = (byte) => {
    if (byte < 1024) return byte + " B";
    const satuan = ["KB", "MB", "GB", "TB", "PB"];
    let nilai = byte, tingkat = -1;
    do { nilai /= 1024; tingkat++; } while (nilai >= 1024 && tingkat < satuan.length - 1);
    return nilai.toFixed(2) + " " + satuan[tingkat];
  };
  const validasiAlamat = (jenis, nama) => {
    if (jenis === "domain") return /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(nama);
    if (jenis === "host") {
      try { const alamat = new URL(nama.includes("://") ? nama : "https://" + nama); return Boolean(alamat.hostname); }
      catch { return false; }
    }
    return true;
  };
  const hitung = () => {
    const jumlah = keadaan.objek.length;
    const direktori = keadaan.objek.filter((x) => x.jenis === "direktori").length;
    const berkas = keadaan.objek.filter((x) => x.jenis === "berkas").length;
    const byte = keadaan.objek.reduce((total, x) => total + x.ukuran, 0);
    $("jumlahObjek").textContent = jumlah;
    $("jumlahDirektori").textContent = direktori;
    $("jumlahBerkas").textContent = berkas;
    $("jumlahUkuran").textContent = formatUkuran(byte);
    $("jumlahBit").textContent = (byte * 8).toLocaleString("id-ID") + " bit";
    $("jumlahByte").textContent = byte.toLocaleString("id-ID") + " byte";
    $("indeksTerakhir").textContent = keadaan.indeks;
  };
  const render = () => {
    const cari = $("pencarian").value.trim().toLocaleLowerCase("id-ID");
    const cocok = keadaan.objek.filter((x) => (x.nama + " " + x.jenis + " " + x.nilai).toLocaleLowerCase("id-ID").includes(cari));
    const badan = $("daftarObjek");
    badan.replaceChildren();
    if (!cocok.length) {
      const baris = document.createElement("tr"), sel = document.createElement("td");
      sel.colSpan = 6; sel.textContent = "Tidak ada objek yang cocok."; baris.append(sel); badan.append(baris);
    }
    cocok.forEach((objek) => {
      const baris = document.createElement("tr");
      [objek.indeks, objek.jenis, objek.nama, formatUkuran(objek.ukuran), objek.status].forEach((nilai) => {
        const sel = document.createElement("td"); sel.textContent = String(nilai); baris.append(sel);
      });
      const selAksi = document.createElement("td"), tombol = document.createElement("button");
      tombol.className = "aksi"; tombol.type = "button"; tombol.textContent = "KELUARKAN";
      tombol.addEventListener("click", () => keluarkan(objek.indeks));
      selAksi.append(tombol); baris.append(selAksi); badan.append(baris);
    });
    hitung();
  };
  const masukkan = (data) => {
    if (!data || typeof data !== "object") throw new TypeError("Data masukan tidak sah.");
    const jenis = String(data.jenis || "");
    const nama = String(data.nama || "").trim();
    const nilai = String(data.nilai || "");
    const ukuran = Number(data.ukuran || 0);
    const jenisSah = ["aplikasi","berkas","direktori","domain","host","teks","simbol","angka"];
    if (!jenisSah.includes(jenis)) throw new Error("Jenis objek tidak dikenal.");
    if (!nama || nama.length > 240) throw new Error("Nama wajib diisi dan maksimal 240 karakter.");
    if (!ukuranAman(ukuran)) throw new Error("Ukuran harus berupa bilangan bulat aman dan tidak negatif.");
    if (!validasiAlamat(jenis, nama)) throw new Error("Format domain atau alamat host tidak sah.");
    if (keadaan.objek.some((x) => x.nama.toLowerCase() === nama.toLowerCase() && x.jenis === jenis)) throw new Error("Objek dengan jenis dan nama tersebut sudah terdaftar.");
    const objek = Object.freeze({ indeks: ++keadaan.indeks, jenis, nama, nilai, ukuran, status: "terdaftar", waktu: new Date().toISOString() });
    if (keadaan.sesi === "langsung") {
      keadaan.objek.push(objek);
      tulis("Masukan langsung diterima: " + jenis + " / " + nama);
    } else {
      antrean.push(objek);
      tulis("Masukan tidak langsung masuk antrean: " + nama);
    }
    render();
    return objek;
  };
  const antrean = [];
  const prosesAntrean = () => {
    let jumlah = 0;
    while (antrean.length) { keadaan.objek.push(antrean.shift()); jumlah++; }
    tulis("Keluaran diproses. " + jumlah + " objek diteruskan dari antrean.");
    render();
    $("pesanIO").textContent = jumlah + " objek berhasil diproses ke direktori pusat.";
  };
  const keluarkan = (indeks) => {
    const posisi = keadaan.objek.findIndex((x) => x.indeks === indeks);
    if (posisi < 0) return;
    const [objek] = keadaan.objek.splice(posisi, 1);
    tulis("Objek dikeluarkan dari indeks " + indeks + ": " + objek.nama);
    render();
  };
  $("formObjek").addEventListener("submit", (peristiwa) => {
    peristiwa.preventDefault();
    try {
      masukkan({ jenis: $("jenisObjek").value, nama: $("namaObjek").value, nilai: $("nilaiObjek").value, ukuran: Number($("ukuranObjek").value) });
      $("pesanIO").textContent = "Masukan berhasil divalidasi dan diteruskan sesuai mode sesi.";
      $("formObjek").reset(); $("ukuranObjek").value = "0";
    } catch (galat) {
      $("pesanIO").textContent = "Masukan ditolak: " + galat.message;
      tulis("Validasi gagal: " + galat.message);
    }
  });
  $("modeSesi").addEventListener("change", (peristiwa) => {
    keadaan.sesi = peristiwa.target.value;
    $("modeAktif").textContent = keadaan.sesi === "langsung" ? "SESI LANGSUNG" : "SESI TIDAK LANGSUNG";
    tulis("Mode sesi diubah menjadi " + keadaan.sesi);
  });
  $("prosesKeluaran").addEventListener("click", prosesAntrean);
  $("pencarian").addEventListener("input", render);
  const bidang = $("bidangSentuh");
  let mulai = 0, waktuMulai = 0, sentuhanTerakhir = 0, ketukTerakhir = 0;
  const lapor = (nama) => { $("hasilSentuh").textContent = "Aktivitas terdeteksi: " + nama; tulis("Perangkat: " + nama); };
  bidang.addEventListener("pointerdown", (peristiwa) => {
    mulai = Date.now(); waktuMulai = peristiwa.timeStamp;
    bidang.setPointerCapture?.(peristiwa.pointerId);
  });
  bidang.addEventListener("pointerup", () => {
    const lama = Date.now() - mulai;
    const sekarang = Date.now();
    if (lama >= 550) lapor("TEKAN LAMA (" + lama + " ms)");
    else if (sekarang - ketukTerakhir < 380) { lapor("KETUK DUA KALI"); ketukTerakhir = 0; }
    else { lapor("SENTUH ATAU TEKAN SINGKAT (" + lama + " ms)"); ketukTerakhir = sekarang; }
    sentuhanTerakhir = sekarang;
  });
  bidang.addEventListener("pointercancel", () => lapor("SENTUH DIBATALKAN"));
  bidang.addEventListener("click", (peristiwa) => { if (peristiwa.detail === 0) lapor("AKTIVASI KUNCI PAPAN"); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) tulis("Sesi tampilan berpindah ke latar belakang."); });
  $("statusKernel").textContent = "KERNEL SIAP";
  tulis("Kernel IO dimulai. Pengendali masukan, keluaran, sesi, dan hitungan aktif.");
  render();
  window.PusatKontrolIO = Object.freeze({ masukkan, keluarkan, prosesAntrean, hitung, status: () => ({ jumlah: keadaan.objek.length, antrean: antrean.length, sesi: keadaan.sesi }) });
})();