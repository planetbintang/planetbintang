(() => {
  "use strict";
  if (!window.PBPeramban) return;

  const sumber = "https://github.com/planetbintang/planetbintang.com/tree/io/Mesin_Peramban/POLISTIK";
  const buat = (tag, kelas, teks) => {
    const elemen = document.createElement(tag);
    if (kelas) elemen.className = kelas;
    if (teks !== undefined) elemen.textContent = teks;
    return elemen;
  };

  function halamanPolistik() {
    const akar = buat("section", "polistik");
    const kepala = buat("div", "polistik__kepala");
    kepala.append(
      buat("p", "polistik__alis", "PLANETBINTANG · MESIN PERAMBAN INDEPENDEN"),
      buat("h2", "", "POLISTIK"),
      buat("p", "polistik__uraian", "Fondasi mesin peramban internal PlanetBintang untuk alamat pb://. Penggantian mesin penggambar peramban sistem operasi belum selesai.")
    );
    const status = buat("div", "polistik__status");
    status.append(
      buat("span", "polistik__tanda", "FONDASI AKTIF"),
      buat("span", "polistik__versi", "Versi sumber 0.1.0")
    );
    const kelompok = buat("div", "polistik__kelompok");
    const tersedia = [
      ["Pengurai alamat", "Alamat internal pb:// yang terdaftar"],
      ["Pengurai HTML dasar", "Tokenisasi tag, teks, komentar, dan deklarasi"],
      ["Pohon dokumen", "Struktur simpul dan hubungan induk-anak"],
      ["Pembaca CSS dasar", "Selektor sederhana dan deklarasi gaya"],
      ["Tata letak blok", "Aliran vertikal dan perhitungan kotak dasar"],
      ["Sesi dan kebijakan", "Riwayat, skema, dan pemeriksaan navigasi"],
      ["Penghubung internal", "Pendaftaran jalur pb://"]
    ];
    const belum = [
      ["Mesin JavaScript", "Belum tersedia; tampilan halaman masih memakai mesin peramban perangkat"],
      ["WebAssembly", "Berkas mesin belum dibangun dan dipasang"],
      ["Transport TLS", "Belum tersedia sebagai transport jaringan produksi"],
      ["Isolasi proses sistem", "Belum diterapkan pada tingkat sistem operasi"],
      ["Penggambar perangkat", "Antarmuka perintah tersedia; pelaksana belum terpasang"],
      ["Standar web penuh", "HTML, CSS, media, dan aksesibilitas masih bertahap"]
    ];
    const buatDaftar = (judul, data, kelas) => {
      const bagian = buat("section", "polistik__bagian");
      bagian.append(buat("h3", "", judul));
      const daftar = buat("div", "polistik__daftar");
      data.forEach(([nama, uraian]) => {
        const baris = buat("article", "polistik__baris " + kelas);
        baris.append(buat("strong", "", nama), buat("p", "", uraian));
        daftar.append(baris);
      });
      bagian.append(daftar);
      return bagian;
    };
    kelompok.append(buatDaftar("KOMPONEN YANG SUDAH MEMILIKI KODE DASAR", tersedia, "tersedia"));
    kelompok.append(buatDaftar("KOMPONEN YANG MASIH MEMERLUKAN IMPLEMENTASI", belum, "belum"));
    const tindakan = buat("div", "polistik__tindakan");
    const tautan = buat("a", "polistik__tautan", "Lihat kode sumber POLISTIK");
    tautan.href = sumber;
    tautan.target = "_blank";
    tautan.rel = "noopener noreferrer";
    tindakan.append(tautan);
    akar.append(kepala, status, kelompok, tindakan);
    return akar;
  }

  window.PBPeramban.daftarkan("pb://polistik", "Mesin Peramban POLISTIK", halamanPolistik);
  document.dispatchEvent(new CustomEvent("pb:polistik-terdaftar"));
})();