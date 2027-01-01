(()=> {
"use strict";
const daftar=[
["beranda","Beranda","Dasbor dan aktivitas utama.",["Ringkasan aktivitas","Umpan aktivitas","Pemberitahuan terbaru","Repositori terbaru","Rekomendasi repositori","Pintasan sistem"]],
["repositori","Repositori","Pengelolaan repositori dan sumber kode.",["Semua repositori","Repositori publik","Repositori privat","Repositori internal","Repositori fork","Repositori berbintang","Repositori yang diarsipkan","Kontribusi saya","Impor repositori","Buat repositori baru"]],
["kode","Kode","Isi dan riwayat sumber kode.",["Daftar berkas","Daftar folder","Cabang","Tag","Riwayat commit","Riwayat perubahan","README","Lisensi","Buat berkas","Unggah berkas","Unduh repositori","Pencarian kode","Riwayat direktori"]],
["masalah","Masalah","Pelacakan tugas, kesalahan, dan usulan.",["Semua masalah","Masalah terbuka","Masalah tertutup","Ditugaskan kepada saya","Dibuat oleh saya","Label","Milestone","Penanggung jawab","Filter masalah","Template masalah","Formulir masalah","Komentar","Riwayat aktivitas"]],
["permintaan_tarik","Permintaan Tarik","Tinjauan dan penggabungan perubahan kode.",["Semua permintaan tarik","Permintaan terbuka","Permintaan tertutup","Permintaan draf","Ditugaskan kepada saya","Menunggu tinjauan","Tinjauan kode","Perbandingan perubahan","Berkas yang berubah","Pemeriksaan otomatis","Konflik penggabungan","Gabungkan perubahan"]],
["tindakan","Tindakan","Otomatisasi pembangunan dan penerapan.",["Semua alur kerja","Riwayat pelaksanaan","Alur kerja aktif","Alur kerja gagal","Alur kerja berhasil","Pelaksanaan manual","Log pelaksanaan","Pekerjaan","Langkah pekerjaan","Artefak","Lingkungan","Rahasia","Variabel","Cache","Persetujuan penerapan","Pengaturan tindakan"]],
["proyek","Proyek","Perencanaan dan pelacakan pekerjaan.",["Semua proyek","Proyek repositori","Papan proyek","Tampilan tabel","Peta jalan","Item proyek","Masalah proyek","Permintaan tarik proyek","Bidang khusus","Status","Prioritas","Penanggung jawab","Tenggat waktu","Filter","Otomatisasi","Analisis proyek"]],
["diskusi","Diskusi","Ruang tanya jawab dan kolaborasi.",["Semua diskusi","Pengumuman","Tanya jawab","Ide","Polling","Diskusi umum","Kategori diskusi","Diskusi yang diikuti","Diskusi disematkan","Jawaban diterima","Komentar","Moderasi diskusi"]],
["wiki_dokumentasi","Wiki dan Dokumentasi","Pusat pengetahuan dan panduan.",["Halaman utama","Semua halaman","Halaman baru","Riwayat perubahan","Revisi halaman","Panduan penggunaan","Referensi sistem","Pengaturan wiki"]],
["keamanan","Keamanan","Perlindungan kode dan dependensi.",["Ikhtisar keamanan","Pemberitahuan keamanan","Dependensi","Grafik dependensi","Peringatan dependensi","Dependabot","Pemindaian kode","Analisis kode","Rahasia terdeteksi","Pemindaian rahasia","Kebijakan keamanan","Pelaporan kerentanan","Peringatan privat","Pengaturan keamanan"]],
["wawasan","Wawasan","Analisis kontribusi dan aktivitas repositori.",["Grafik kontribusi","Kontributor","Aktivitas commit","Frekuensi kode","Jaringan repositori","Fork","Lalu lintas","Pengunjung","Klon repositori","Situs perujuk","Konten populer","Statistik komunitas"]],
["organisasi_tim","Organisasi dan Tim","Pengelolaan organisasi, anggota, dan akses.",["Dasbor organisasi","Aktivitas organisasi","Repositori organisasi","Anggota organisasi","Pemilik organisasi","Semua tim","Buat tim","Anggota tim","Subtim","Repositori tim","Izin tim","Peran organisasi","Audit log","Kebijakan organisasi","Penagihan organisasi"]],
["integrasi_aplikasi","Integrasi dan Aplikasi","Konektor, aplikasi, dan layanan pengembang.",["Aplikasi terpasang","Aplikasi GitHub","Marketplace","Aplikasi OAuth","Webhook","Kunci penerapan","API repositori","Token akses pribadi","Integrasi pihak ketiga","Ekstensi","Konektor"]],
["pengaturan","Pengaturan","Konfigurasi akun, repositori, dan sistem.",["Pengaturan umum","Nama dan deskripsi","Visibilitas repositori","Cabang bawaan","Aturan repositori","Perlindungan cabang","Kolaborator","Tim dan peran","Webhook","Kunci penerapan","Aplikasi GitHub","Tindakan","Lingkungan","Halaman GitHub","Domain khusus","HTTPS","Keamanan","Akses akun","Profil pengguna","Email","Autentikasi dua faktor","Kunci SSH dan GPG","Penagihan","Pemberitahuan","Ekspor data","Transfer repositori","Arsip repositori","Hapus repositori"]]
];
window.PB_PETA_MENU=daftar;
const wadah=document.getElementById("peta_navigasi");
if(!wadah)return;
const ikon=["⌂","▤","⌘","◎","⑂","▷","▦","☷","▧","◇","◷","♙","⌁","⚙"];
const pembagian={
beranda:[["Pemantauan utama",0,2],["Akses cepat",3,5]],
repositori:[["Penemuan repositori",0,6],["Kontribusi dan pengadaan",7,9]],
kode:[["Penjelajahan sumber",0,3],["Riwayat dan referensi",4,7],["Pembuatan dan pencarian",8,12]],
masalah:[["Siklus masalah",0,4],["Klasifikasi dan penugasan",5,8],["Templat dan kolaborasi",9,12]],
permintaan_tarik:[["Status permintaan",0,4],["Peninjauan perubahan",5,8],["Pemeriksaan dan penggabungan",9,11]],
tindakan:[["Definisi alur kerja",0,5],["Pelaksanaan dan keluaran",6,9],["Lingkungan dan kendali",10,15]],
proyek:[["Ruang dan tampilan proyek",0,5],["Pengelolaan pekerjaan",6,13],["Otomatisasi dan analisis",14,15]],
diskusi:[["Jenis percakapan",0,6],["Partisipasi dan moderasi",7,11]],
wiki_dokumentasi:[["Pengelolaan halaman",0,4],["Pedoman dan konfigurasi",5,7]],
keamanan:[["Pemantauan keamanan",0,5],["Pemeriksaan kode dan rahasia",6,9],["Kebijakan dan pelaporan",10,13]],
wawasan:[["Kontribusi dan kode",0,5],["Trafik dan jangkauan",6,11]],
organisasi_tim:[["Struktur organisasi",0,4],["Pengelolaan tim",5,11],["Audit dan kebijakan",12,14]],
integrasi_aplikasi:[["Aplikasi dan otorisasi",0,3],["Integrasi dan koneksi",4,10]],
pengaturan:[["Repositori dan kolaborasi",0,8],["Layanan dan penerapan",9,16],["Akun dan identitas",17,21],["Administrasi dan siklus hidup",22,27]]
};
const buat=(tag,kelas,teks)=>{const e=document.createElement(tag);if(kelas)e.className=kelas;if(teks!==undefined)e.textContent=teks;return e;};
const alamat=(menu,fitur)=>"./sistem.html?"+new URLSearchParams({menu,fitur}).toString();
const kepala=buat("div","peta_kepala");
const identitas=buat("div","");
identitas.append(buat("strong","","√ / (pb://)"),buat("span","","Peta menu, submenu, dan rincian operasional"));
const label=buat("label","");
label.append(buat("span","","⌕"));
const input=buat("input","");
input.id="saring_menu";input.type="search";input.placeholder="Cari menu, submenu, atau fungsi…";input.setAttribute("aria-label","Cari menu dan submenu");
label.append(input);kepala.append(identitas,label);wadah.append(kepala);
const kisi=buat("div","peta_kisi");
daftar.forEach((m,i)=>{
 const item=buat("details","peta_item");
 const ringkas=buat("summary","");
 ringkas.append(buat("span","peta_ikon",ikon[i]||"√"));
 const teks=buat("span","peta_teks","");
 teks.append(buat("strong","",m[1]),buat("small","",m[2]+" · "+m[3].length+" submenu"));
 ringkas.append(teks,buat("span","peta_panah","⌄"));item.append(ringkas);
 const isi=buat("div","peta_submenu");
 const kelompok=pembagian[m[0]]||[["Fungsi dan pengelolaan",0,m[3].length-1]];
 kelompok.forEach(([nama,mulai,akhir])=>{
  const bagian=buat("section","peta_kelompok");
  bagian.append(buat("h3","",nama));
  const daftarTautan=buat("div","peta_tautan");
  m[3].slice(mulai,akhir+1).forEach((namaFitur)=>{
   const a=buat("a","",namaFitur);a.href=alamat(m[1],namaFitur);a.dataset.cari=namaFitur.toLocaleLowerCase("id");daftarTautan.append(a);
  });
  bagian.append(daftarTautan);isi.append(bagian);
 });
 const buka=buat("a","peta_buka","Buka ruang kerja "+m[1]+" ↗");buka.href=alamat(m[1],m[3][0]);isi.append(buka);
 item.append(isi);item.dataset.menu=m[1].toLocaleLowerCase("id");kisi.append(item);
});
wadah.append(kisi);
const kaki=buat("div","peta_kaki");
kaki.append(buat("span","",daftar.length+" kelompok menu · "+daftar.reduce((a,m)=>a+m[3].length,0)+" submenu"));
const ruang=buat("a","","Buka ruang repositori PlanetBintang ↗");ruang.href=alamat("Repositori","Semua repositori");kaki.append(ruang);wadah.append(kaki);
input.addEventListener("input",()=>{
 const q=input.value.trim().toLocaleLowerCase("id");
 kisi.querySelectorAll(".peta_item").forEach(item=>{
  const nama=item.dataset.menu;
  let cocokMenu=nama.includes(q)||item.querySelector(".peta_teks").textContent.toLocaleLowerCase("id").includes(q);
  let ada=false;
  item.querySelectorAll(".peta_tautan a").forEach(a=>{const cocok=cocokMenu||a.dataset.cari.includes(q);a.hidden=!cocok;ada=ada||cocok;});
  item.querySelectorAll(".peta_kelompok").forEach(section=>{section.hidden=!Array.from(section.querySelectorAll(".peta_tautan a")).some(a=>!a.hidden);});
  item.hidden=Boolean(q)&&!ada;
  if(q&&ada)item.open=true;
  if(!q)item.open=false;
 });
});
})();