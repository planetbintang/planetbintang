#!/usr/bin/env node
/**
 * Standarisasi nama berkas PlanetBintang dan pembaruan seluruh rujukan jalur.
 * Menjaga ekstensi, berkas tersembunyi khusus, serta isi berkas selain rujukan jalur.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const akar = process.cwd();
const kamus = {
  settings:"pengaturan", setting:"pengaturan", system:"sistem", navigation:"navigasi",
  database:"basis_data", data:"data", performance:"kinerja", notification:"notifikasi",
  notifications:"notifikasi", workflow:"alur_kerja", automation:"otomatisasi",
  root:"akar", files:"berkas", file:"berkas", dashboard:"dasbor", index:"indeks",
  search:"pencarian", browser:"peramban", storage:"penyimpanan", manager:"pengelola",
  management:"pengelolaan", security:"keamanan", access:"akses", user:"pengguna",
  users:"pengguna", account:"akun", accounts:"akun", profile:"profil",
  profiles:"profil", public:"publik", private:"pribadi", config:"konfigurasi",
  configuration:"konfigurasi", runtime:"waktu_jalan", process:"proses",
  service:"layanan", services:"layanan", server:"peladen", client:"klien",
  network:"jaringan", protocol:"protokol", registry:"registrasi", register:"daftar",
  update:"pembaruan", updates:"pembaruan", create:"buat", delete:"hapus",
  remove:"hapus", edit:"ubah", save:"simpan", load:"muat", build:"bangun",
  deploy:"terbitkan", deployment:"penerbitan", publish:"terbitkan",
  release:"rilis", test:"uji", tests:"pengujian", validation:"validasi",
  validate:"validasi", audit:"audit", report:"laporan", logs:"catatan",
  log:"catatan", error:"galat", errors:"galat", warning:"peringatan",
  help:"bantuan", guide:"panduan", documentation:"dokumentasi",
  readme:"panduan", license:"lisensi", assets:"aset", asset:"aset",
  images:"gambar", image:"gambar", icons:"ikon", styles:"gaya",
  style:"gaya", theme:"tema", layout:"tata_letak", component:"komponen",
  components:"komponen", module:"modul", modules:"modul", extension:"ekstensi",
  extensions:"ekstensi", plugin:"pengaya", plugins:"pengaya", integration:"integrasi",
  integrations:"integrasi", api:"api", endpoint:"titik_akhir", routes:"rute",
  route:"rute", pages:"halaman", page:"halaman", home:"beranda",
  about:"tentang", contact:"kontak", privacy:"privasi", terms:"ketentuan",
  billing:"penagihan", payment:"pembayaran", payments:"pembayaran",
  analytics:"analitik", metrics:"metrik", monitor:"pemantau",
  monitoring:"pemantauan", health:"kesehatan", status:"status",
  queue:"antrean", cache:"tembolok", backup:"cadangan", backups:"cadangan",
  restore:"pemulihan", recovery:"pemulihan", migration:"migrasi",
  migrate:"migrasi", task:"tugas", tasks:"tugas", job:"pekerjaan",
  jobs:"pekerjaan", schedule:"jadwal", scheduler:"penjadwal",
  event:"peristiwa", events:"peristiwa", message:"pesan", messages:"pesan",
  email:"surel", mail:"surel", template:"templat", templates:"templat",
  form:"formulir", forms:"formulir", table:"tabel", tables:"tabel",
  model:"model", models:"model", schema:"skema", query:"kueri",
  queries:"kueri", connection:"koneksi", connections:"koneksi",
  sync:"sinkronisasi", synchronize:"sinkronisasi", state:"keadaan",
  store:"penyimpanan", content:"konten", text:"teks", language:"bahasa",
  locale:"lokalisasi", translation:"terjemahan", translations:"terjemahan",
  generated:"hasil_generasi", generator:"pembangkit", generate:"bangkitkan",
  factory:"pabrik", catalog:"katalog", list:"daftar", menu:"menu",
  navigation_menu:"menu_navigasi", desktop:"desktop", shell:"selubung",
  terminal:"terminal", command:"perintah", commands:"perintah",
  environment:"lingkungan", variable:"variabel", variables:"variabel",
  dependency:"ketergantungan", dependencies:"ketergantungan",
  package:"paket", packages:"paket", manifest:"manifest",
  workflow_dispatch:"pemicu_alur_kerja",
  accessibility:"aksesibilitas", accessible:"terjangkau", activity:"aktivitas",
  administrator:"administrator", application:"aplikasi", applications:"aplikasi",
  archive:"arsip", archives:"arsip", article:"artikel", articles:"artikel",
  authentication:"autentikasi", authorization:"otorisasi", avatar:"avatar",
  background:"latar", banner:"spanduk", batch:"kelompok", board:"papan",
  button:"tombol", buttons:"tombol", card:"kartu", cards:"kartu",
  category:"kategori", change:"perubahan", changes:"perubahan",
  check:"pemeriksaan", checker:"pemeriksa", cloud:"awan", code:"kode",
  color:"warna", colors:"warna", comment:"komentar", comments:"komentar",
  dashboarding:"dasbor", debug:"pelacakan_galat", editor:"penyunting",
  engine:"mesin", entry:"entri", export:"ekspor", exports:"ekspor",
  feature:"fitur", features:"fitur", feedback:"umpan_balik",
  filter:"penyaring", filters:"penyaring", footer:"kaki_halaman",
  framework:"kerangka_kerja", frontend:"antarmuka_depan",
  backend:"antarmuka_belakang", header:"kepala_halaman",
  import:"impor", imports:"impor", input:"masukan", inputs:"masukan",
  item:"butir", items:"butir", key:"kunci", keys:"kunci",
  link:"tautan", links:"tautan", loading:"pemuatan", login:"masuk",
  logout:"keluar", middleware:"perangkat_tengah", notification_center:"pusat_notifikasi",
  offline:"luring", online:"daring", output:"keluaran", outputs:"keluaran",
  overview:"ringkasan", panel:"panel", password:"kata_sandi",
  permission:"izin", permissions:"izin", preview:"pratinjau",
  printer:"pencetak", product:"produk", products:"produk",
  project:"proyek", projects:"proyek", property:"properti",
  query_engine:"mesin_kueri", redirect:"pengalihan", redirects:"pengalihan",
  registration:"pendaftaran", repository:"repositori", repositories:"repositori",
  resource:"sumber_daya", resources:"sumber_daya", response:"tanggapan",
  role:"peran", roles:"peran", runtime_engine:"mesin_waktu_jalan",
  screenshot:"tangkapan_layar", script:"skrip", scripts:"skrip",
  section:"bagian", sections:"bagian", session:"sesi", sessions:"sesi",
  sidebar:"bilah_samping", signup:"pendaftaran", signin:"masuk",
  source:"sumber", sources:"sumber", start:"mulai", stop:"hentikan",
  submit:"kirim", support:"dukungan", switch:"alih", system_core:"inti_sistem",
  target:"sasaran", taskbar:"bilah_tugas", upload:"unggah",
  uploads:"unggahan", url:"alamat", view:"tampilan", views:"tampilan",
  widget:"widget", widgets:"widget", window:"jendela", windows:"jendela"
};
const khusus = new Set([".git", ".github", ".gitignore", ".gitattributes", ".gitmodules", ".codex", ".com", "workflows"]);
const direktoriKhusus = new Set([".github/workflows"]);
const ekstensiTeknis = new Set([".html",".htm",".css",".scss",".js",".mjs",".cjs",".ts",".tsx",".jsx",".json",".yml",".yaml",".md",".txt",".xml",".svg",".png",".jpg",".jpeg",".webp",".ico",".woff",".woff2",".ttf",".eot",".reic",".reicss",".reicjs",".reicg",".reicdb",".ae",".ea",".aeea",".ieje",".nz"]);
const daftar = execFileSync("git", ["ls-files", "-z"], {encoding:"utf8"}).split("\0").filter(Boolean);
const calon = new Map();
const ubahKata = (kata) => {
  const bersih = kata.toLowerCase();
  return kamus[bersih] ?? bersih;
};
function namaBaru(rel) {
  const dir = path.posix.dirname(rel);
  const nama = path.posix.basename(rel);
  if (khusus.has(nama) || nama.startsWith(".")) return rel;
  const ext = path.posix.extname(nama);
  const dasar = ext ? nama.slice(0, -ext.length) : nama;
  const token = dasar.replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[\s-]+/g, "_").split("_").filter(Boolean);
  const terjemah = token.map(ubahKata).join("_");
  const hasil = (terjemah || dasar.toLowerCase()) + ext;
  return dir === "." ? hasil : dir + "/" + hasil;
}
for (const lama of daftar) {
  const baru = lama.split("/").map((bagian, i, semua) => {
    if (i < semua.length - 1) {
      if (khusus.has(bagian) || direktoriKhusus.has(semua.slice(0, i + 1).join("/"))) return bagian;
      return bagian.replace(/[\s-]+/g, "_").split("_").map(ubahKata).join("_").toLowerCase();
    }
    return namaBaru(bagian);
  }).join("/");
  if (lama !== baru) calon.set(lama, baru);
}
const tujuan = new Set(daftar);
const kelompokTujuan = new Map();
for (const [lama, baru] of calon) {
  if (!kelompokTujuan.has(baru)) kelompokTujuan.set(baru, []);
  kelompokTujuan.get(baru).push(lama);
}
for (const [baru, sumber] of kelompokTujuan) {
  const benturanAda = tujuan.has(baru) && !calon.has(baru);
  if (benturanAda || sumber.length > 1) {
    for (const lama of sumber) calon.delete(lama);
    console.error("Lewati seluruh benturan nama:", sumber.join(", "), "=>", baru);
  }
}
const peta = [...calon].sort((a,b)=>b[0].length-a[0].length);
const petaNama = new Map(peta);
function polaAman(teks) {
  return teks.replace(/[.*+?^\${}()|[\]\\]/g, "\\$&");
}
function perbaruiRujukanRelatif(isi, sumberLama) {
  const sumberBaru = petaNama.get(sumberLama) ?? sumberLama;
  const variasi = [];
  for (const [tujuanLama, tujuanBaru] of peta) {
    const relatifLama = path.posix.relative(path.posix.dirname(sumberLama), tujuanLama);
    const relatifBaru = path.posix.relative(path.posix.dirname(sumberBaru), tujuanBaru);
    if (!relatifLama || relatifLama === ".") continue;
    variasi.push([relatifLama, relatifBaru]);
    if (!relatifLama.startsWith("../") && !relatifLama.startsWith("/")) {
      variasi.push(["./" + relatifLama, "./" + relatifBaru]);
    }
    variasi.push([encodeURI(relatifLama), encodeURI(relatifBaru)]);
  }
  variasi.sort((a,b)=>b[0].length-a[0].length);
  for (const [lama, baru] of variasi) {
    isi = isi.replace(new RegExp(polaAman(lama), "g"), baru);
  }
  return isi;
}
const teks = /\.(html?|css|scss|js|mjs|cjs|ts|tsx|jsx|json|ya?ml|md|txt|xml|svg|reic|reicss|reicjs|reicg|reicdb|ae|ea|aeea|ieje|nz)$/i;
let isiDiperbarui = 0;
for (const rel of daftar) {
  if (!teks.test(rel) || !fs.existsSync(path.join(akar, rel))) continue;
  const berkas = path.join(akar, rel);
  let isi;
  try { isi = fs.readFileSync(berkas, "utf8"); } catch { continue; }
  const awal = isi;
  isi = perbaruiRujukanRelatif(isi, rel);
  for (const [lama, baru] of peta) {
    const pola = lama.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    isi = isi.replace(new RegExp(pola, "g"), baru);
    isi = isi.replace(new RegExp(pola.replace(/\//g, "\\/"), "g"), baru);
  }
  if (isi !== awal) { fs.writeFileSync(berkas, isi); isiDiperbarui++; }
}
for (const [lama, baru] of peta.sort((a,b)=>b[0].split("/").length-a[0].split("/").length)) {
  if (!fs.existsSync(lama)) continue;
  fs.mkdirSync(path.dirname(baru), {recursive:true});
  if (fs.existsSync(baru)) { console.error("Benturan saat pemindahan, dilewati:", baru); continue; }
  fs.renameSync(lama, baru);
}
console.log(JSON.stringify({berkas_dipindahkan:peta.length, isi_rujukan_diperbarui:isiDiperbarui}, null, 2));

// Pemicu penerapan standarisasi menyeluruh pada cabang io.
