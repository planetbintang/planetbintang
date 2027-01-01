"use strict";
(() => {
  const pemilik = "planetbintang";
  const urlPeta = "https://raw.githubusercontent.com/planetbintang/pb_/io/PB_PETA_INTEGRASI.json";
  const urlIndeks = "https://raw.githubusercontent.com/planetbintang/pb_/io/PB_INDEKS_DIREKTORI.json";
  let indeks = [];
  const api = "https://api.github.com/repos/";
  const cache = new Map();
  let daftar = [];
  let sedang = false;
  const ambil = id => document.getElementById(id);
  const tulis = (id, nilai) => { const e = ambil(id); if (e) e.textContent = String(nilai); };
  const jeda = ms => new Promise(resolve => setTimeout(resolve, ms));
  function buatPanel() {
    if (ambil("pb_pengendali_direktori")) return;
    const panel = document.createElement("section");
    panel.className = "panel";
    panel.id = "pb_pengendali_direktori";
    panel.innerHTML = '<h2>Pengendali Direktori Pusat √</h2><p class="muted">Peta seluruh direktori, subdirektori, dan berkas repositori terintegrasi. Mode pemindaian, audit, dan navigasi; tidak mengubah atau menghapus berkas.</p><div class="bar"><input id="pb_repo_struktur" placeholder="Nama repositori atau kosong untuk semua"><input id="pb_cari_struktur" placeholder="Kata pencarian jalur, folder, atau berkas"><button id="pb_pindai_semua">Pindai struktur</button><button id="pb_pindai_repo">Pindai pilihan</button></div><div class="bar"><button id="pb_cari_semua">Cari hasil pindai</button><button id="pb_ekspor">Ekspor peta JSON</button></div><p class="muted" id="pb_status_struktur">Peta direktori belum dipindai pada sesi ini.</p><pre id="pb_hasil_struktur">√ Pengendali direktori siap.</pre>';
    const terminal = [...document.querySelectorAll("section.panel")].find(x => x.textContent.includes("Terminal perintah pb_"));
    if (terminal) terminal.before(panel); else document.querySelector("main")?.append(panel);
    ambil("pb_pindai_semua").addEventListener("click", pindaiSemua);
    ambil("pb_pindai_repo").addEventListener("click", pindaiPilihan);
    ambil("pb_cari_semua").addEventListener("click", () => cariSemua());
    ambil("pb_ekspor").addEventListener("click", ekspor);
  }
  async function muatIndeks() {
    const r = await fetch(urlIndeks);
    if (!r.ok) throw new Error("Indeks direktori gagal dibaca: " + r.status);
    const data = await r.json();
    indeks = data.repositori || [];
    return indeks;
  }
  async function muatPeta() {
    if (daftar.length) return daftar;
    const r = await fetch(urlPeta);
    if (!r.ok) throw new Error("Peta pusat gagal dibaca: " + r.status);
    const p = await r.json();
    daftar = (p.repositori || []).map(x => ({ nama: x.nama, cabang: x.cabang_utama || "main" }));
    return daftar;
  }
  async function pindaiSatu(repo) {
    const kunci = repo.nama + "@" + repo.cabang;
    if (cache.has(kunci)) return cache.get(kunci);
    const url = api + pemilik + "/" + encodeURIComponent(repo.nama) + "/git/trees/" + encodeURIComponent(repo.cabang) + "?recursive=1";
    const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) throw new Error(repo.nama + ": GitHub API " + r.status);
    const d = await r.json();
    const hasil = { nama: repo.nama, cabang: repo.cabang, sha: d.sha || "", terpotong: !!d.truncated, dipindai: new Date().toISOString(), entri: (d.tree || []).map(x => ({ jalur: x.path, jenis: x.type, sha: x.sha || "", ukuran: typeof x.size === "number" ? x.size : null })) };
    cache.set(kunci, hasil);
    return hasil;
  }
  function hitung(x) { return { folder: x.entri.filter(y => y.jenis === "tree").length, berkas: x.entri.filter(y => y.jenis === "blob").length }; }
  function tampilkan(hasil, gagal) {
    const total = hasil.reduce((a, x) => { const j = hitung(x); a.folder += j.folder; a.berkas += j.berkas; return a; }, { folder: 0, berkas: 0 });
    const baris = hasil.map(x => { const j = hitung(x); const acuan = indeks.find(y => y.nama === x.nama); const status = x.terpotong ? " — POHON TERPOTONG" : !acuan ? " — BELUM ADA ACUAN" : acuan.sha === x.sha ? " — SESUAI INDEKS" : " — BERUBAH DARI INDEKS"; return x.nama + " [" + x.cabang + "] — " + j.folder + " folder, " + j.berkas + " berkas" + status; });
    tulis("pb_status_struktur", hasil.length + " repositori · " + total.folder + " folder · " + total.berkas + " berkas · " + gagal.length + " gagal.");
    tulis("pb_hasil_struktur", "√ PETA DIREKTORI PUSAT\n" + baris.join("\n") + (gagal.length ? "\n\nGAGAL\n" + gagal.join("\n") : ""));
  }
  async function proses(repos) {
    if (sedang) return;
    try { await muatIndeks(); } catch (e) { tulis("pb_status_struktur", e.message); }
    sedang = true;
    const hasil = []; const gagal = [];
    try {
      for (let i = 0; i < repos.length; i++) {
        tulis("pb_status_struktur", "Memindai " + (i + 1) + "/" + repos.length + ": " + repos[i].nama);
        try { hasil.push(await pindaiSatu(repos[i])); } catch (e) { gagal.push(repos[i].nama + ": " + e.message); }
        if (i < repos.length - 1) await jeda(180);
      }
      tampilkan(hasil, gagal);
    } finally { sedang = false; }
  }
  async function pindaiSemua() { try { const p = await muatPeta(); await proses(p); return { jumlah_repositori: cache.size, jumlah_entri: [...cache.values()].reduce((n, r) => n + r.entri.length, 0) }; } catch (e) { tulis("pb_status_struktur", e.message); throw e; } }
  async function pindaiPilihan() {
    try {
      const p = await muatPeta();
      const nama = ambil("pb_repo_struktur").value.trim().toLowerCase();
      const pilih = nama ? p.filter(x => x.nama.toLowerCase() === nama) : p;
      if (!pilih.length) throw new Error("Repositori tidak ditemukan pada peta pusat.");
      await proses(pilih);
    } catch (e) { tulis("pb_status_struktur", e.message); }
  }
  function cariSemua(kata) {
    const q = String(kata ?? ambil("pb_cari_struktur").value).trim().toLowerCase();
    if (!q) { tulis("pb_hasil_struktur", "Masukkan kata pencarian."); return; }
    const cocok = [];
    [...cache.values()].forEach(r => r.entri.forEach(x => {
      if (x.jalur.toLowerCase().includes(q)) {
        const jenis = x.jenis === "tree" ? "tree" : "blob";
        const url = "https://github.com/" + pemilik + "/" + encodeURIComponent(r.nama) + "/" + jenis + "/" + encodeURIComponent(r.cabang) + "/" + x.jalur.split("/").map(encodeURIComponent).join("/");
        cocok.push({ repositori: r.nama, cabang: r.cabang, jalur: x.jalur, jenis: jenis, url: url, label: r.nama + "/" + x.jalur + (jenis === "tree" ? " [DIR]" : " [FILE]") });
      }
    }));
    tulis("pb_status_struktur", cocok.length + " hasil dari " + cache.size + " repositori yang dipindai.");
    tulis("pb_hasil_struktur", cocok.slice(0, 1000).map(x => x.label).join("\n") || "Tidak ada hasil.");
    return cocok.slice(0, 1000);
  }
  function lihatDirektori(nama, jalur) {
    const r = [...cache.values()].find(x => x.nama.toLowerCase() === String(nama).toLowerCase());
    if (!r) { tulis("pb_hasil_struktur", "Repositori belum dipindai. Jalankan pb_pindai_direktori " + nama); return; }
    const awalan = jalur ? jalur.replace(/^\/+|\/+$/g, "") + "/" : "";
    const hasil = r.entri.filter(x => !awalan || x.jalur.startsWith(awalan));
    tulis("pb_status_struktur", r.nama + " · " + hasil.length + " entri · " + r.cabang);
    tulis("pb_hasil_struktur", hasil.map(x => (x.jenis === "tree" ? "[DIR] " : "[FILE] ") + x.jalur).join("\n") || "Jalur kosong atau tidak ditemukan.");
  }
  function ekspor() {
    const data = { sistem: "√", pemilik: pemilik, dibuat: new Date().toISOString(), jumlah_repositori_dipindai: cache.size, repositori: [...cache.values()] };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "PB_PETA_DIREKTORI.json"; a.click(); URL.revokeObjectURL(url);
    tulis("pb_status_struktur", "Peta diekspor dari " + cache.size + " repositori. Tinjau sebelum disimpan ke pusat.");
  }
  function khusus(teks) {
    const b = teks.trim().split(/\s+/); const nama = b[1] || "";
    if (b[0] === "pb_pindai_direktori") { if (nama) { ambil("pb_repo_struktur").value = nama; pindaiPilihan(); } else pindaiSemua(); return "Pemindaian direktori dimulai."; }
    if (b[0] === "pb_cari_direktori") { const q = b.slice(1).join(" "); if (!cache.size) { pindaiSemua().then(() => cariSemua(q)); return "Pemindaian dimulai, pencarian menyusul."; } cariSemua(q); return "Pencarian dijalankan."; }
    if (b[0] === "pb_lihat_direktori") { lihatDirektori(nama, b.slice(2).join(" ")); return "Direktori ditampilkan."; }
    if (b[0] === "pb_sinkron_direktori") { muatPeta().then(() => { const p = daftar.filter(x => !nama || x.nama.toLowerCase() === nama.toLowerCase()); if (!p.length) { tulis("pb_status_struktur", "Repositori tidak ditemukan."); return; } p.forEach(x => cache.delete(x.nama + "@" + x.cabang)); proses(p); }).catch(e => tulis("pb_status_struktur", e.message)); return "Pemeriksaan SHA pohon terbaru terhadap indeks pusat dimulai."; }
    if (b[0] === "pb_ringkasan_direktori") { const n = [...cache.values()].reduce((a, x) => a + x.entri.length, 0); tulis("pb_hasil_struktur", "√ Cache: " + cache.size + " repositori, " + n + " entri."); return "Ringkasan ditampilkan."; }
    if (b[0] === "pb_ekspor_direktori") { ekspor(); return "Ekspor peta dimulai."; }
    if (b[0] === "pb_bantuan_direktori") { tulis("pb_hasil_struktur", "pb_pindai_direktori [repositori]\npb_cari_direktori <kata>\npb_lihat_direktori <repositori> [jalur]\npb_ringkasan_direktori\npb_sinkron_direktori [repositori]\npb_ekspor_direktori"); return "Bantuan direktori ditampilkan."; }
    return null;
  }
  function tangkap(event) {
    const tombol = event.type === "click";
    if (tombol && event.target?.id !== "jalankan") return;
    if (!tombol && (event.target?.id !== "perintah" || event.key !== "Enter")) return;
    const masukan = ambil("perintah")?.value || "";
    if (!/^pb_(pindai_direktori|cari_direktori|lihat_direktori|ringkasan_direktori|sinkron_direktori|ekspor_direktori|bantuan_direktori)(\s|$)/.test(masukan.trim())) return;
    event.preventDefault(); event.stopImmediatePropagation();
    tulis("keluaran", "√ " + khusus(masukan));
  }
  window.PB_PENGELOLA_DIREKTORI = {
    pindaiSemua: pindaiSemua,
    pindaiPilihan: pindaiPilihan,
    cariSemua: cariSemua,
    lihatDirektori: lihatDirektori,
    ekspor: ekspor,
    ringkasan: () => ({ jumlah_repositori: cache.size, jumlah_entri: [...cache.values()].reduce((n, r) => n + r.entri.length, 0) })
  };
  function mulai() {
    buatPanel();
    document.addEventListener("click", tangkap, true);
    document.addEventListener("keydown", tangkap, true);
    tulis("keluaran", (ambil("keluaran")?.textContent || "") + "\nPerintah tambahan: pb_bantuan_direktori");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mulai); else mulai();
})();
