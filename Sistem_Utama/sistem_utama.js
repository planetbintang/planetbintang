(() => {
  "use strict";
  const $ = (pemilih, akar = document) => akar.querySelector(pemilih);
  const $$ = (pemilih, akar = document) => Array.from(akar.querySelectorAll(pemilih));
  const lapis = $("#lapisModal");
  const judulModal = $("#judulModal");
  const isiModal = $("#isiModal");
  const tombolTutup = $("#tutupModal");
  const pemberitahuan = $("#notifikasiUtama");
  let waktuPemberitahuan;

  const aplikasi = [
    {id:"pbki",nama:"PBKI",uraian:"Lingkungan pembangunan dengan bahasa kode Indonesia.",ikon:"⌘",jenis:"internal"},
    {id:"direktori",nama:"DIREKTORI PB",uraian:"Indeks sistem, layanan, dan alamat internal.",ikon:"▦",jenis:"informasi"},
    {id:"pencarian",nama:"PB PENCARIAN",uraian:"Pencarian jalur dan sumber daya lokal PlanetBintang.",ikon:"⌕",jenis:"informasi"},
    {id:"dokumentasi",nama:"DOKUMENTASI",uraian:"Dokumentasi sistem utama dan protokol PB.",ikon:"▤",jenis:"informasi"},
    {id:"pengelola",nama:"RILE MANAGER",uraian:"Pusat kendali antarmuka dan status komponen.",ikon:"√",jenis:"informasi"},
    {id:"pengaturan",nama:"PENGATURAN",uraian:"Preferensi antarmuka pada perangkat ini.",ikon:"⚙",jenis:"informasi"},
    {id:"peramban",nama:"PERAMBAN INTERNAL",uraian:"Penjelajahan sistem menggunakan alamat pb://.",ikon:"⌕",jenis:"internal"},
    {id:"pengelola_perangkat",nama:"PENGELOLA PERANGKAT",uraian:"Pengaturan dan pemantauan fitur lokal PlanetBintang.",ikon:"▣",jenis:"internal"},
    {id:"plugin_planetbintang",nama:"PUSAT PLUGIN PLANETBINTANG",uraian:"Pengelolaan registri, kesiapan, dan koneksi 50 plugin inti.",ikon:"√",jenis:"internal"}
  ];

  function beriPesan(teks) {
    pemberitahuan.textContent = teks;
    pemberitahuan.hidden = false;
    window.clearTimeout(waktuPemberitahuan);
    waktuPemberitahuan = window.setTimeout(() => { pemberitahuan.hidden = true; }, 3200);
  }

  function bukaModal(judul, isi, pilihan = {}) {
    judulModal.textContent = judul;
    isiModal.classList.toggle("tertanam", Boolean(pilihan.tertanam));
    isiModal.replaceChildren();
    if (isi instanceof Node) isiModal.append(isi);
    else isiModal.textContent = String(isi || "");
    lapis.hidden = false;
    document.body.style.overflow = "hidden";
    tombolTutup.focus();
  }

  function tutupModal() {
    lapis.hidden = true;
    isiModal.classList.remove("tertanam");
    isiModal.replaceChildren();
    document.body.style.overflow = "";
  }

  function elemen(tag, kelas, teks) {
    const node = document.createElement(tag);
    if (kelas) node.className = kelas;
    if (teks !== undefined) node.textContent = teks;
    return node;
  }

  function bukaPBKI() {
    const bingkai = document.createElement("iframe");
    bingkai.title = "Lingkungan pembangunan PBKI";
    bingkai.src = "Aplikasi/PBKI/index.html";
    bingkai.loading = "eager";
    bukaModal("PBKI · LINGKUNGAN PEMBANGUNAN", bingkai, {tertanam:true});
  }

  function buatPanelRile() {
    const wadah = elemen("div","rile-manager");
    const kepala = elemen("div","rile-kepala");
    kepala.append(
      elemen("p","rile-alis","PUSAT PEMANTAUAN PLANETBINTANG"),
      elemen("h2","rile-judul","RILE Manager"),
      elemen("p","rile-uraian","Pemeriksaan kemampuan antarmuka, komponen internal, penyimpanan lokal, dan kesiapan integrasi.")
    );
    const ringkasan = elemen("div","rile-ringkasan");
    const status = elemen("div","daftar-status rile-status");
    status.setAttribute("aria-live","polite");
    const catatan = elemen("p","catatan-integrasi","Pemeriksaan ini berjalan di peramban pengguna. Status daring tidak membuktikan bahwa layanan peladen, basis data, atau autentikasi tersedia.");
    const aksi = elemen("div","rile-aksi");
    const perbarui = elemen("button","tombol-kepala","Perbarui pemeriksaan");
    perbarui.type = "button";
    const salin = elemen("button","tombol-kepala","Salin laporan");
    salin.type = "button";
    const kelolaPlugin = elemen("button","tombol-kepala","Kelola 50 plugin");
    kelolaPlugin.type = "button";
    aksi.append(perbarui,salin,kelolaPlugin);
    const ruangPlugin = elemen("section","rile-plugin");
    ruangPlugin.setAttribute("aria-live","polite");
    wadah.append(kepala,ringkasan,status,aksi,catatan,ruangPlugin);
    kelolaPlugin.addEventListener("click", async () => {
      kelolaPlugin.disabled = true;
      kelolaPlugin.textContent = "Memuat plugin...";
      try {
        const modul = await import("../√_PLUGIN_PLANETBINTANG/pusat_kendali.js");
        await modul.tampilkanPusatPlugin(ruangPlugin);
      } catch (salah) {
        ruangPlugin.replaceChildren(elemen("p","catatan-integrasi","Pusat plugin gagal dimuat: "+salah.message));
      } finally {
        kelolaPlugin.disabled = false;
        kelolaPlugin.textContent = "Perbarui daftar 50 plugin";
      }
    });

    const periksa = async () => {
      perbarui.disabled = true;
      perbarui.textContent = "Memeriksa...";
      ringkasan.replaceChildren();
      status.replaceChildren();
      const hasil = [];
      const tambah = (nama,nilai,keadaan="info") => hasil.push({nama,nilai,keadaan});
      tambah("Antarmuka utama","Aktif pada dokumen ini","baik");
      tambah("Navigasi internal",document.querySelectorAll("[data-menu]").length+" tombol menu terdaftar","baik");
      tambah("Pengikat kejadian",typeof window.PBInti === "object" ? "Sistem inti tersedia" : "Sistem inti belum tersedia",typeof window.PBInti === "object" ? "baik" : "peringatan");
      tambah("Pustaka komponen",typeof window.PBKomponen === "object" ? "Pustaka komponen tersedia" : "Pustaka komponen belum tersedia",typeof window.PBKomponen === "object" ? "baik" : "peringatan");
      tambah("Pemanggil ekstensi",typeof window.PBPemanggil === "object" ? "Pemanggil ekstensi tersedia" : "Pemanggil ekstensi belum tersedia",typeof window.PBPemanggil === "object" ? "baik" : "peringatan");
      let statusPeramban = "Belum tersedia";
      if (window.PBPeramban && typeof window.PBPeramban.status === "function") {
        try {
          const data = window.PBPeramban.status();
          statusPeramban = data.statusMesin || "Status mesin tidak dilaporkan";
        } catch (_) { statusPeramban = "Pemeriksaan mesin gagal"; }
      }
      tambah("Mesin peramban PB",statusPeramban,window.PBPeramban ? "baik" : "peringatan");
      let penyimpanan = "Tidak dapat diuji";
      try {
        const kunciUji = "pb_uji_penyimpanan_sementara";
        localStorage.setItem(kunciUji,"aktif");
        penyimpanan = localStorage.getItem(kunciUji) === "aktif" ? "Baca dan tulis lokal berhasil" : "Uji baca gagal";
        localStorage.removeItem(kunciUji);
      } catch (_) { penyimpanan = "Akses penyimpanan lokal ditolak"; }
      tambah("Penyimpanan lokal",penyimpanan,penyimpanan.includes("berhasil") ? "baik" : "peringatan");
      tambah("Koneksi perangkat",navigator.onLine ? "Peramban melaporkan daring" : "Peramban melaporkan luring",navigator.onLine ? "baik" : "peringatan");
      tambah("Layanan peladen","Belum diuji; alamat layanan belum dikonfigurasi","peringatan");
      tambah("Basis data jarak jauh","Belum dihubungkan","peringatan");
      tambah("Autentikasi pengguna","Belum dihubungkan","peringatan");
      if (navigator.storage && typeof navigator.storage.estimate === "function") {
        try {
          const ruang = await navigator.storage.estimate();
          if (Number.isFinite(ruang.quota) && Number.isFinite(ruang.usage)) {
            const keMib = angka => (angka / 1048576).toFixed(2)+" MiB";
            tambah("Perkiraan ruang penyimpanan",keMib(ruang.usage)+" digunakan dari "+keMib(ruang.quota),"info");
          }
        } catch (_) { tambah("Perkiraan ruang penyimpanan","Tidak didukung oleh peramban","info"); }
      }
      hasil.forEach(item => {
        const baris = elemen("div","status-baris");
        baris.dataset.keadaan = item.keadaan;
        baris.append(elemen("strong","",item.nama),elemen("span","",item.nilai));
        status.append(baris);
      });
      const aktif = hasil.filter(x => x.keadaan === "baik").length;
      const peringatan = hasil.filter(x => x.keadaan === "peringatan").length;
      [["PEMERIKSAAN BERHASIL",String(aktif)],["PERLU PERHATIAN",String(peringatan)],["WAKTU PEMERIKSAAN",new Date().toLocaleTimeString("id-ID")]].forEach(([label,nilai]) => {
        const kartu = elemen("div","rile-kartu");
        kartu.append(elemen("small","",label),elemen("strong","",nilai));
        ringkasan.append(kartu);
      });
      perbarui.disabled = false;
      perbarui.textContent = "Perbarui pemeriksaan";
      wadah.dataset.pemeriksaan = new Date().toISOString();
    };
    perbarui.addEventListener("click",periksa);
    salin.addEventListener("click",async () => {
      const baris = Array.from(status.querySelectorAll(".status-baris")).map(item => {
        const bagian = item.querySelectorAll("strong,span");
        return bagian[0].textContent+": "+bagian[1].textContent;
      });
      const laporan = "LAPORAN RILE MANAGER PLANETBINTANG\nWaktu: "+(wadah.dataset.pemeriksaan || "Belum diperiksa")+"\n"+baris.join("\n");
      try {
        await navigator.clipboard.writeText(laporan);
        beriPesan("Laporan pemeriksaan berhasil disalin.");
      } catch (_) { beriPesan("Akses papan klip tidak tersedia pada konteks ini."); }
    });
    periksa();
    return wadah;
  }

  function bukaMenu(jenis) {
    if (jenis === "beranda") { tutupModal(); return; }
    if (jenis === "pbki") return bukaPBKI();
    if (jenis === "plugin_planetbintang") { const bingkai=document.createElement("iframe"); bingkai.title="Pusat kendali 50 plugin PlanetBintang"; bingkai.src="√_PLUGIN_PLANETBINTANG/panel_plugin.html"; bingkai.loading="eager"; bukaModal("PUSAT PLUGIN PLANETBINTANG",bingkai,{tertanam:true}); return; }
    if (jenis === "peramban") return window.PBPeramban ? window.PBPeramban.tampilkan("pb://beranda") : beriPesan("Peramban internal belum siap.");
    if (jenis === "pengelola_perangkat") return window.PBPengelolaPerangkat ? window.PBPengelolaPerangkat.buka() : beriPesan("Pengelola perangkat belum siap.");
    const isi = document.createElement("div");
    if (jenis === "pengelola") {
      isi.append(buatPanelRile());
    } else if (jenis === "pengaturan") {
      const keterangan = elemen("p","catatan-integrasi","Preferensi disimpan pada penyimpanan lokal peramban ini. Pengaturan tidak dikirim ke peladen.");
      const hapus = elemen("button","tombol-kepala","Hapus riwayat pencarian lokal");
      hapus.type = "button";
      hapus.addEventListener("click", () => {
        try { localStorage.removeItem("pb_riwayat_pencarian"); beriPesan("Riwayat pencarian lokal telah dibersihkan."); }
        catch (_) { beriPesan("Penyimpanan lokal tidak dapat diakses."); }
      });
      isi.append(keterangan,hapus);
    } else if (jenis === "pencarian") {
      const form = elemen("form","kotak-pencarian");
      const masukan = elemen("input");
      masukan.placeholder = "pb://nama_sistem";
      masukan.setAttribute("aria-label","Alamat atau nama sistem");
      const tombol = elemen("button","","Cari");
      tombol.type = "submit";
      form.append(masukan,tombol);
      form.addEventListener("submit", e => { e.preventDefault(); cari(masukan.value); tutupModal(); });
      isi.append(form,elemen("p","catatan-integrasi","Pencarian ini menelusuri indeks internal yang disediakan oleh antarmuka. Pencarian web umum belum dihubungkan ke layanan pencarian."));
    } else if (jenis === "dokumentasi") {
      isi.append(elemen("p","catatan-integrasi","Dokumentasi sistem utama menjelaskan pusat kendali PlanetBintang, batas integrasi, pemetaan aplikasi, dan status layanan."));
      const tautan = elemen("a","","Buka dokumentasi repositori");
      tautan.href = "https://github.com/planetbintang/planetbintang.com/tree/io/Dokumentasi";
      tautan.target = "_blank";
      tautan.rel = "noopener noreferrer";
      isi.append(tautan);
    } else {
      isi.append(elemen("p","catatan-integrasi","Direktori ini menampilkan aplikasi internal yang sudah tersedia di repositori. Layanan eksternal hanya akan diaktifkan setelah alamat layanan dan akses resminya dikonfigurasi."));
      isi.append(buatDaftarAplikasi());
    }
    bukaModal((aplikasi.find(a => a.id === jenis) || {nama:"SISTEM PLANETBINTANG"}).nama,isi);
  }

  function buatDaftarAplikasi() {
    const wadah = elemen("div","direktori-aplikasi");
    const pencarian = elemen("input","masukan-direktori");
    pencarian.type = "search";
    pencarian.placeholder = "Saring nama menu, fungsi, atau uraian...";
    pencarian.setAttribute("aria-label","Saring direktori aplikasi");
    const kisi = elemen("div","isi-menu");
    const kelompok = [
      {nama:"APLIKASI DAN AKSES",uraian:"Ruang kerja, pencarian, serta penjelajahan internal.",anggota:["pbki","direktori","pencarian","peramban","plugin_planetbintang"]},
      {nama:"PENGELOLAAN DAN REFERENSI",uraian:"Dokumentasi, kendali sistem, dan preferensi perangkat.",anggota:["dokumentasi","pengelola","pengaturan","pengelola_perangkat"]}
    ];
    const simpulMenu = new Map();
    kelompok.forEach(grup => {
      const bagian = elemen("section","kelompok-direktori");
      bagian.append(elemen("h3","judul-kelompok",grup.nama),elemen("p","uraian-kelompok",grup.uraian));
      const daftar = elemen("div","isi-menu");
      grup.anggota.forEach(id => {
        const app = aplikasi.find(item => item.id === id);
        if (!app) return;
        const tombol = elemen("button","pilihan-menu");
        tombol.type = "button";
        tombol.append(elemen("strong","",app.nama),elemen("small","",app.uraian));
        tombol.addEventListener("click",() => bukaMenu(app.id));
        daftar.append(tombol);
        simpulMenu.set(app.id,{tombol,bagian});
      });
      bagian.append(daftar);
      kisi.append(bagian);
    });
    pencarian.addEventListener("input",() => {
      const kata = pencarian.value.trim().toLocaleLowerCase("id");
      kelompok.forEach(grup => {
        const bagian = kisi.querySelectorAll(".kelompok-direktori")[kelompok.indexOf(grup)];
        let terlihat = 0;
        grup.anggota.forEach(id => {
          const app = aplikasi.find(item => item.id === id);
          const simpul = simpulMenu.get(id);
          const cocok = !kata || (app.nama+" "+app.id+" "+app.uraian).toLocaleLowerCase("id").includes(kata);
          simpul.tombol.hidden = !cocok;
          if (cocok) terlihat++;
        });
        bagian.hidden = terlihat === 0;
      });
    });
    wadah.append(pencarian,kisi);
    return wadah;
  }

  function cari(teks) {
    const sumber = String(teks || "").trim();
    if (/^pb:\/\//i.test(sumber) && window.PBPeramban) {
      const hasilAlamat = window.PBPeramban.buka(sumber);
      if (!hasilAlamat.baik) beriPesan(hasilAlamat.pesan);
      return;
    }
    const kueri = sumber.toLocaleLowerCase("id");
    if (!kueri) { beriPesan("Masukkan nama sistem atau alamat PB."); return; }
    try {
      const riwayat = JSON.parse(localStorage.getItem("pb_riwayat_pencarian") || "[]");
      localStorage.setItem("pb_riwayat_pencarian",JSON.stringify([kueri,...riwayat.filter(x => x !== kueri)].slice(0,8)));
    } catch (_) {}
    const cocok = aplikasi.filter(app => (app.nama+" "+app.id+" "+app.uraian).toLocaleLowerCase("id").includes(kueri));
    const hasil = elemen("div","hasil-cari");
    if (!cocok.length) {
      hasil.append(elemen("p","catatan-integrasi","Tidak ada jalur internal yang cocok. Sistem eksternal atau repositori lain tidak akan dibuka secara otomatis."));
    } else {
      cocok.forEach(app => {
        const tombol = elemen("button","");
        tombol.type = "button";
        tombol.append(elemen("strong","",app.nama),elemen("small","",app.uraian));
        tombol.addEventListener("click",() => bukaMenu(app.id));
        hasil.append(tombol);
      });
    }
    bukaModal("HASIL PENCARIAN PB",hasil);
  }

  let pengamatLapisan = null;

  const terapkanMesinKeLapisan = async () => {
    if (!window.PBPemanggil || typeof window.PBPemanggil.terapkanKomponenPada !== "function") return;
    const daftarLapisan = [
      ["navigasi/modern/pilih", ".navigasi-samping"],
      ["tombol/putih_biru/pilih", ".navigasi-samping button"],
      ["formulir/putih_biru/cari", ".pencarian-utama"],
      ["kolom_masukan/minimalis/cari", "#masukanPencarian"],
      ["kartu/putih_biru/buka", ".kartu-aplikasi"],
      ["panel/elit/perluas", ".panel-ringkas"],
      ["kontainer/modern/buka", ".isi-utama"],
      ["bilahan/elegan/buka", ".kepala-utama"],
      ["modal/elegan/buka", ".modal-utama"],
      ["pemberitahuan/putih_biru/kirim", ".status-inti"],
      ["kartu/modern/pratinjau", ".sambutan-utama"],
      ["panel/putih_biru/simpan", ".kartu-ringkas"],
      ["bilahan/modern/buka", ".kaki-utama"]
    ];
    const pekerjaan = [];
    daftarLapisan.forEach(([nama, pemilih]) => {
      document.querySelectorAll(pemilih).forEach(tujuan => {
        pekerjaan.push(window.PBPemanggil.terapkanKomponenPada(nama, tujuan).catch(kesalahan => {
          console.warn("Penerapan komponen lapisan tertunda:", nama, kesalahan);
        }));
      });
    });
    await Promise.all(pekerjaan);
    document.documentElement.dataset.pbkiMesinLapisan = "aktif";

    if (!pengamatLapisan && window.MutationObserver && document.body) {
      const terapkanPadaSimpul = async simpul => {
        if (!(simpul instanceof Element) || !window.PBPemanggil) return;
        const sasaranBaru = new Map();
        daftarLapisan.forEach(([nama, pemilih]) => {
          try {
            if (simpul.matches(pemilih)) sasaranBaru.set(simpul, nama);
            simpul.querySelectorAll(pemilih).forEach(tujuan => sasaranBaru.set(tujuan, nama));
          } catch (_) {}
        });
        for (const [tujuan, nama] of sasaranBaru) {
          if (tujuan.dataset.pbkiMesin === "aktif") continue;
          try {
            await window.PBPemanggil.terapkanKomponenPada(nama, tujuan);
          } catch (kesalahan) {
            console.warn("Penerapan lapisan baru tertunda:", nama, kesalahan);
          }
        }
      };
      pengamatLapisan = new MutationObserver(perubahan => {
        perubahan.forEach(perubahanSimpul => {
          perubahanSimpul.addedNodes.forEach(simpul => {
            if (simpul.nodeType === 1) terapkanPadaSimpul(simpul);
          });
        });
      });
      pengamatLapisan.observe(document.body, { childList: true, subtree: true });
      document.documentElement.dataset.pbkiPemantauLapisan = "aktif";
      document.dispatchEvent(new CustomEvent("pb:lapisan-dipantau"));
    }
    if (window.PBKomponen) window.PBKomponen.catatAktivitas({
      jenis: "sistem",
      pesan: "Mesin komponen diterapkan pada lapisan antarmuka utama."
    });
  };

  document.addEventListener("pb:pemanggil-siap", () => {
    terapkanMesinKeLapisan();
  }, { once: true });

  if (window.PBPemanggil) terapkanMesinKeLapisan();

  $$("[data-menu]").forEach(tombol => tombol.addEventListener("click",() => {
    $$(".navigasi-samping button").forEach(item => item.classList.remove("aktif"));
    tombol.classList.add("aktif");
    bukaMenu(tombol.dataset.menu);
  }));
  $$("[data-aplikasi]").forEach(tombol => tombol.addEventListener("click",() => bukaMenu(tombol.dataset.aplikasi)));
  $("#formPencarian").addEventListener("submit",e => {
    e.preventDefault();
    cari($("#masukanPencarian").value);
  });
  const tombolDaftarAplikasi = $("#tombolDaftarAplikasi");
  if (tombolDaftarAplikasi) tombolDaftarAplikasi.addEventListener("click",() => bukaMenu("direktori"));
  $("#tombolRegistrasi").addEventListener("click",() => beriPesan("Pendaftaran belum diaktifkan: layanan identitas belum terhubung."));
  $("#tombolMasuk").addEventListener("click",() => beriPesan("Masuk belum diaktifkan: penyedia autentikasi belum terhubung."));
  tombolTutup.addEventListener("click",tutupModal);
  lapis.addEventListener("click",e => { if (e.target === lapis) tutupModal(); });
  document.addEventListener("keydown",e => { if (e.key === "Escape" && !lapis.hidden) tutupModal(); });
  $("#tahunSistem").textContent = String(new Date().getFullYear());
  $("#statusSistemUtama").textContent = "Antarmuka utama aktif";
  if (window.PBInti) {
    window.PBInti.daftarkanJalur("beranda", () => tutupModal());
    aplikasi.forEach(app => window.PBInti.daftarkanJalur(app.id, () => bukaMenu(app.id)));
    window.PBInti.daftarkanJalur("pbki", bukaPBKI);
    try { window.PBInti.panggil("komponen","catatAktivitas",{jenis:"sistem",pesan:"Sistem utama PlanetBintang diinisialisasi."}); } catch (_) {}
    const status = window.PBInti.status();
    $("#statusSistemUtama").textContent = status.komponen ? "Sistem Inti PlanetBintang aktif" : "Sistem inti aktif · komponen belum siap";
  }
  document.addEventListener("pb:ekstensi-siap", () => {
    if (window.PBInti) $("#statusSistemUtama").textContent = "Sistem Inti PlanetBintang aktif";
  });
})();