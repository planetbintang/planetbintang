(() => {
  "use strict";
  const jalur = new Map();
  const riwayat = [];
  let posisi = -1;
  let wadah = null;
  let isi = null;
  let alamat = null;
  let judul = null;
  let mesinPOLISTIK = null;
  let statusPOLISTIK = "mesin_internal_pbki_aktif_runtime_wasm_belum_dibangun";

  function buat(tag, kelas, teks) {
    const node = document.createElement(tag);
    if (kelas) node.className = kelas;
    if (teks !== undefined) node.textContent = teks;
    return node;
  }

  function daftarkan(nama, namaTampilan, pembentuk) {
    if (!/^pb:\/\/[a-z0-9_]+$/.test(nama)) throw new Error("Alamat internal tidak sah.");
    jalur.set(nama, Object.freeze({ namaTampilan, pembentuk }));
  }

  async function muatMesinPOLISTIK() {
    let intiPBKIAktif = false;
    try {
      const sumber = await fetch("Mesin_Peramban/POLISTIK/inti_polistik.ae", { cache: "no-cache" });
      if (!sumber.ok) throw new Error("Inti POLISTIK PBKI tidak ditemukan.");
      const teks = await sumber.text();
      if (!window.PBPemanggil) {
        await new Promise(selesaikan => {
          let selesai = false;
          const akhiri = nilai => {
            if (selesai) return;
            selesai = true;
            window.clearTimeout(waktuTunggu);
            document.removeEventListener("pb:pemanggil-siap", saatSiap);
            document.removeEventListener("pb:pemanggil-gagal", saatGagal);
            selesaikan(nilai);
          };
          const saatSiap = () => akhiri(Boolean(window.PBPemanggil));
          const saatGagal = () => akhiri(false);
          const waktuTunggu = window.setTimeout(() => akhiri(Boolean(window.PBPemanggil)), 12000);
          document.addEventListener("pb:pemanggil-siap", saatSiap);
          document.addEventListener("pb:pemanggil-gagal", saatGagal);
          if (window.PBPemanggil) akhiri(true);
        });
      }
      if (!window.PBPemanggil || typeof window.PBPemanggil.jalankanSumberPBKI !== "function") {
        throw new Error("Pemanggil PBKI belum siap; peramban melanjutkan dengan pemeriksaan alamat dasar.");
      }
      const hasilKode = window.PBPemanggil.jalankanSumberPBKI(teks);
      if (!hasilKode || hasilKode.jumlahBaris < 150) throw new Error("Inti POLISTIK PBKI tidak memenuhi ketentuan.");
      intiPBKIAktif = true;
      statusPOLISTIK = "mesin_internal_pbki_aktif_runtime_wasm_belum_dibangun";
    } catch (kesalahan) {
      console.warn("Inti POLISTIK PBKI belum siap:", kesalahan.message);
    }
    try {
      if (typeof WebAssembly === "undefined") throw new Error("Perangkat tidak menyediakan pelaksana WebAssembly.");
      const jawaban = await fetch("Mesin_Peramban/POLISTIK/polistik.wasm", { cache: "no-cache" });
      if (!jawaban.ok) throw new Error("Berkas mesin POLISTIK WebAssembly belum dibangun.");
      const hasil = await WebAssembly.instantiate(await jawaban.arrayBuffer(), {});
      const ekspor = hasil.instance.exports;
      if (!ekspor.memory || typeof ekspor.polistik_penampung !== "function" ||
          typeof ekspor.polistik_ukuran_penampung !== "function" ||
          typeof ekspor.polistik_periksa !== "function") throw new Error("Antarmuka mesin POLISTIK tidak lengkap.");
      const ukuran = Number(ekspor.polistik_ukuran_penampung());
      mesinPOLISTIK = Object.freeze({
        versi: typeof ekspor.polistik_versi === "function" ? ekspor.polistik_versi() : 0,
        periksa(teks) {
          const isi = new TextEncoder().encode(String(teks || ""));
          if (!isi.length || isi.length > ukuran) return { baik: false, kode: -1, pesan: "Alamat kosong atau terlalu panjang." };
          const penunjuk = Number(ekspor.polistik_penampung());
          new Uint8Array(ekspor.memory.buffer, penunjuk, isi.length).set(isi);
          const kode = ekspor.polistik_periksa(isi.length);
          const pesan = kode === 1 ? "Alamat disetujui POLISTIK." : kode === 0 ? "Alamat ditolak oleh kebijakan POLISTIK." : kode === -2 ? "Alamat bukan teks UTF-8 yang sah." : kode === -3 ? "Bentuk alamat tidak sah menurut POLISTIK." : "Alamat tidak memenuhi batas pemeriksaan POLISTIK.";
          return { baik: kode === 1, kode, pesan };
        }
      });
      statusPOLISTIK = "wasm_aktif";
      return true;
    } catch (kesalahan) {
      mesinPOLISTIK = null;
      if (!intiPBKIAktif) statusPOLISTIK = "sumber_rust_tersedia_runtime_belum_dibangun";
      console.info("Mesin WebAssembly POLISTIK belum tersedia:", kesalahan.message);
      return intiPBKIAktif;
    }
  }
  function periksaAlamat(teks) {
    if (mesinPOLISTIK) return mesinPOLISTIK.periksa(teks);
    const nilai = String(teks || "").trim().toLowerCase();
    const baik = /^pb:\/\/[a-z0-9_]+$/.test(nilai);
    return { baik, kode: baik ? 1 : -3, pesan: baik ? "Alamat internal diterima." : "Alamat internal tidak sah." };
  }

  function siapkan() {
    if (wadah) return;
    wadah = buat("section", "pb-peramban");
    wadah.setAttribute("aria-label", "Peramban internal PlanetBintang");
    const kepala = buat("header", "pb-peramban__kepala");
    const mundur = buat("button", "pb-peramban__arah", "‹");
    mundur.type = "button";
    mundur.setAttribute("aria-label", "Kembali");
    mundur.addEventListener("click", () => gerakRiwayat(-1));
    const maju = buat("button", "pb-peramban__arah", "›");
    maju.type = "button";
    maju.setAttribute("aria-label", "Maju");
    maju.addEventListener("click", () => gerakRiwayat(1));
    const muat = buat("button", "pb-peramban__arah", "↻");
    muat.type = "button";
    muat.setAttribute("aria-label", "Muat ulang");
    muat.addEventListener("click", () => buka(alamat.value, false));
    const formulir = buat("form", "pb-peramban__alamat");
    alamat = buat("input");
    alamat.value = "pb://beranda";
    alamat.setAttribute("aria-label", "Alamat internal");
    alamat.autocomplete = "off";
    const tombol = buat("button", "", "Buka");
    tombol.type = "submit";
    formulir.append(alamat, tombol);
    formulir.addEventListener("submit", peristiwa => {
      peristiwa.preventDefault();
      buka(alamat.value, true);
    });
    kepala.append(mundur, maju, muat, formulir);
    judul = buat("div", "pb-peramban__judul", "Ruang internal PlanetBintang");
    isi = buat("main", "pb-peramban__isi");
    wadah.append(kepala, judul, isi);
  }

  function halamanBeranda() {
    const bagian = buat("section", "pb-peramban__halaman");
    bagian.append(
      buat("p", "pb-peramban__alis", "JARINGAN INTERNAL"),
      buat("h2", "", "Peramban PlanetBintang"),
      buat("p", "", "Akses aplikasi dan bagian sistem melalui alamat pb://. Peramban ini hanya membuka jalur internal yang terdaftar.")
    );
    const daftar = buat("div", "pb-peramban__daftar");
    jalur.forEach((data, nama) => {
      const tombol = buat("button", "pb-peramban__tautan");
      tombol.type = "button";
      tombol.append(buat("strong", "", data.namaTampilan), buat("small", "", nama));
      tombol.addEventListener("click", () => buka(nama, true));
      daftar.append(tombol);
    });
    bagian.append(daftar);
    return bagian;
  }

  function halamanPBKI() {
    const bingkai = buat("iframe", "pb-peramban__bingkai");
    bingkai.title = "Ruang pembangunan PBKI";
    bingkai.src = "Aplikasi/PBKI/index.html";
    bingkai.loading = "eager";
    return bingkai;
  }

  function halamanBiasa(data) {
    if (typeof data.pembentuk === "function") return data.pembentuk();
    const bagian = buat("section", "pb-peramban__halaman");
    if (data.namaTampilan === "Mesin POLISTIK") {
      const status = mesinPOLISTIK
        ? "Mesin POLISTIK WebAssembly aktif."
        : statusPOLISTIK === "mesin_internal_pbki_aktif_runtime_wasm_belum_dibangun"
          ? "Inti PBKI POLISTIK aktif; mesin WebAssembly belum dibangun."
          : "Sumber mesin tersedia; pelaksana mandiri belum dibangun.";
      bagian.append(
        buat("p", "pb-peramban__alis", "MESIN PERAMBAN INDEPENDEN"),
        buat("h2", "", "POLISTIK"),
        buat("p", "", status),
        buat("p", "", "Pengurai alamat internal dijalankan melalui lapisan PBKI. Mesin penggambar halaman mandiri, tata letak web penuh, keamanan jaringan, dan media masih memerlukan pembangunan tersendiri.")
      );
      return bagian;
    }
    bagian.append(
      buat("p", "pb-peramban__alis", "HALAMAN INTERNAL"),
      buat("h2", "", data.namaTampilan),
      buat("p", "", "Bagian ini disediakan oleh sistem internal PlanetBintang.")
    );
    return bagian;
  }

  function simpanRiwayat(nama) {
    riwayat.splice(posisi + 1);
    riwayat.push(nama);
    posisi = riwayat.length - 1;
  }

  function buka(nilai, catat = true) {
    siapkan();
    const nama = String(nilai || "").trim().toLowerCase();
    const pemeriksaan = periksaAlamat(nama);
    if (!pemeriksaan.baik || !nama.startsWith("pb://")) {
      window.PBKomponen?.tampilkanNotifikasi(pemeriksaan.pesan || "Peramban internal hanya menerima alamat pb://.", "peringatan");
      return false;
    }
    if (catat) simpanRiwayat(nama);
    alamat.value = nama;
    if (nama === "pb://beranda") {
      judul.textContent = "Ruang internal PlanetBintang";
      isi.replaceChildren(halamanBeranda());
      return true;
    }
    const data = jalur.get(nama);
    if (!data) {
      judul.textContent = "Alamat tidak ditemukan";
      isi.replaceChildren(buat("p", "pb-peramban__kosong", "Alamat internal tidak ditemukan: " + nama));
      return false;
    }
    judul.textContent = data.namaTampilan;
    isi.replaceChildren(nama === "pb://pbki" ? halamanPBKI() : halamanBiasa(data));
    return true;
  }

  function gerakRiwayat(arah) {
    const tujuan = posisi + arah;
    if (tujuan < 0 || tujuan >= riwayat.length) return;
    posisi = tujuan;
    buka(riwayat[posisi], false);
  }

  function tampilkan(nama = "pb://beranda") {
    siapkan();
    const modal = window.PBKomponen.buatModal("PERAMBAN INTERNAL PLANETBINTANG", wadah);
    window.PBKomponen.bukaModal(modal);
    buka(nama, true);
    return modal;
  }

  daftarkan("pb://beranda", "Beranda");
  daftarkan("pb://direktori", "Direktori Aplikasi");
  daftarkan("pb://pbki", "Ruang Pembangunan PBKI");
  daftarkan("pb://dokumentasi", "Dokumentasi Sistem");
  daftarkan("pb://pengaturan", "Pengaturan Sistem");
  daftarkan("pb://pengelola", "Pengelola Sistem");
  daftarkan("pb://polistik", "Mesin POLISTIK");

  async function muatEkstensiInternal() {
    const jawaban = await fetch("Ekstensi_Internal/Peramban/peramban.ieje", { cache: "no-cache" });
    if (!jawaban.ok) throw new Error("Berkas ekstensi peramban tidak dapat dibaca.");
    const baris = (await jawaban.text()).split(/\r?\n/);
    baris.forEach(isi => {
      const bagian = isi.split("|").map(nilai => nilai.trim());
      if (bagian[0] === "jalur" && bagian[1] && bagian[2]) daftarkan(bagian[1], bagian[2]);
    });
    await muatMesinPOLISTIK();
    document.dispatchEvent(new CustomEvent("pb:peramban-siap", { detail: status() }));
  }

  function status() {
    return Object.freeze({
      namaMesin: "POLISTIK",
      statusMesin: statusPOLISTIK,
      runtimeWasm: Boolean(mesinPOLISTIK),
      jumlahAlamat: jalur.size,
      jumlahRiwayat: riwayat.length,
      alamatAktif: alamat?.value || ""
    });
  }

  window.PBPeramban = Object.freeze({
    buka,
    tampilkan,
    daftarkan,
    periksaAlamat,
    daftarAlamat: () => Array.from(jalur.keys()),
    riwayat: () => riwayat.slice(),
    status
  });
  muatEkstensiInternal().catch(kesalahan => {
    console.error("Pemuatan ekstensi peramban gagal:", kesalahan);
  });
})();