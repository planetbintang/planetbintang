(function(){ "use strict";
const layanan=window.PB_DESKTOP_LAYANAN||[],akar=document.createElement("main");akar.id="planetbintang_desktop";
akar.innerHTML='<div class="pb_ruang"><nav class="pb_navigasi" aria-label="Menu utama"><div class="pb_nav_kelompok" data-kelompok="atas"></div><div class="pb_nav_kelompok" data-kelompok="tengah"></div><div class="pb_nav_kelompok" data-kelompok="bawah"></div></nav><section class="pb_area"><div class="pb_bilah"><button class="pb_tombol sekunder" data-kembali-menu>← Menu</button><div class="pb_status">PLANETBINTANG &nbsp; • &nbsp; <span data-jam>--:--</span></div></div><div class="pb_meja"></div></section><div class="pb_modal_layar" data-modal><div class="pb_modal_kotak"><div class="pb_modal_kepala"><span data-modal-judul>PlanetBintang</span><button class="pb_tombol sekunder" data-modal-tutup>×</button></div><div class="pb_modal_isi" data-modal-isi></div></div></div></div>';
document.body.prepend(akar);akar.classList.remove("pb_area_terbuka");akar.querySelector("[data-modal]").classList.remove("terbuka");const meja=akar.querySelector(".pb_meja"),nav=akar.querySelector(".pb_navigasi"),peta={};
(window.PB_DESKTOP_NAV||[]).forEach(([ikon,nama,jenis,kelompok])=>{const b=document.createElement("button");b.type="button";b.className="pb_nav";b.innerHTML=jenis==="berkas"?'<span class="pb_folder_tanda" aria-hidden="true">📁</span><span>'+nama+'</span>':'<span class="pb_nav_ikon" aria-hidden="true">'+ikon+'</span><span>'+nama+'</span>';b.dataset.buka=jenis;nav.querySelector('[data-kelompok="'+kelompok+'"]').append(b)});
layanan.forEach(l=>{const j=window.PB_DESKTOP_BUAT_JENDELA(l);meja.append(j);peta[l.jenis]=j});
const judul={beranda:"BERANDA",aplikasi:"STUDIO",galeri:"GALERI",pengaturan:"PENGATURAN",bantuan:"BANTUAN",berkas:"/PB RILE",peramban:"PERAMBAN WEB",pencarian:"PENCARIAN UTAMA",dokumen:"PEMBUAT DOKUMEN",penyimpanan:"PENYIMPANAN",terminal:"TERMINAL",unduhan:"UNDUHAN",dokumentasi:"DOKUMENTASI",keamanan:"KEAMANAN",cloud:"LAYANAN DOMAIN",sampah:"TEMPAT SAMPAH",informasi:"INFORMASI SISTEM",proses:"MODAL PROSES"};
function tampilkanSlide(jenis){
  const tombol=nav.querySelector('[data-buka="'+CSS.escape(jenis)+'"]');
  const lama=akar.querySelector("[data-slide-buka]");
  if(lama&&lama.dataset.slideBuka===jenis){
    lama.classList.remove("pb_slide_terbuka");
    lama.remove();
    if(tombol)tombol.setAttribute("aria-expanded","false");
    return;
  }
  if(lama){
    const tombolLama=nav.querySelector('[data-buka="'+CSS.escape(lama.dataset.slideBuka)+'"]');
    if(tombolLama)tombolLama.setAttribute("aria-expanded","false");
    lama.remove();
  }
  const nama=judul[jenis]||"MENU PLANETBINTANG";
  const ikon=({berkas:"▣",aplikasi:"◉",pengaturan:"⚙",peramban:"⌕",dokumen:"▤",pencarian:"⌕",terminal:"▣"})[jenis]||"PB";
  const slide=document.createElement("button");
  slide.type="button";
  slide.className="pb_slide_pusat";
  slide.dataset.slideBuka=jenis;
  slide.setAttribute("aria-label","Buka modal "+nama);
  slide.innerHTML='<span class="pb_slide_ikon" aria-hidden="true">'+ikon+'</span><span class="pb_slide_teks"><strong>'+nama+'</strong><small>KLIK UNTUK MEMBUKA KONTEN</small></span><span class="pb_slide_panah" aria-hidden="true">›</span>';
  const tempat=akar.querySelector(".pb_ruang");
  const ukur=()=>{const r=tombol?.getBoundingClientRect(),akarR=akar.getBoundingClientRect();if(!r)return;slide.style.top=(r.top-akarR.top+r.height/2)+"px";slide.style.left=(r.right-akarR.left+10)+"px";slide.style.transform="translateY(-50%)";};
  tempat.append(slide);ukur();
  requestAnimationFrame(()=>{ukur();slide.classList.add("pb_slide_terbuka");});
  if(tombol)tombol.setAttribute("aria-expanded","true");
}
function bukaModalLayanan(jenis){
  const j=peta[jenis];
  if(!j){modal(jenis);return;}
  const lapis=akar.querySelector("[data-modal]");
  const isi=akar.querySelector("[data-modal-isi]");
  akar.querySelector("[data-modal-judul]").textContent=judul[jenis]||"MENU PLANETBINTANG";
  const konten=j.querySelector(".pb_isi_jendela");
  isi.innerHTML=konten?konten.innerHTML:"Sistem "+(judul[jenis]||jenis)+" tersedia.";
  if(jenis==="dokumen"){
    try{const tersimpan=JSON.parse(localStorage.getItem("planetbintang_dokumen_utama")||"null");if(tersimpan){const nama=isi.querySelector("#pb_dokumen_judul"),teks=isi.querySelector("[data-dokumen-isi]"),status=isi.querySelector("[data-status-dokumen]");if(nama)nama.value=tersimpan.judul||"Dokumen PlanetBintang";if(teks)teks.value=tersimpan.isi||"";if(status)status.textContent="Dokumen lokal terakhir berhasil dipulihkan."}}catch(err){}
  }
  lapis.classList.add("terbuka");
}
function tampilkan(jenis){const j=peta[jenis];if(!j){modal(jenis);return}akar.classList.add("pb_area_terbuka");Object.values(peta).forEach(x=>x.classList.remove("pb_terpilih","maksimal"));j.classList.remove("kecil");j.classList.add("pb_terpilih");}
function modal(jenis){const lapis=akar.querySelector("[data-modal]"),isi=akar.querySelector("[data-modal-isi]");akar.querySelector("[data-modal-judul]").textContent=judul[jenis]||"MENU PLANETBINTANG";let html="";if(jenis==="dokumentasi")html='<div class="pb_dok">'+[["Arsitektur Sistem","./arsitektur_dan_komponen_inti.html"],["Fungsi dan Layanan","./fungsi_dan_layanan_utama_pb.html"],["Pusat Data","./pusat_data_dan_penyimpanan_pb.html"],["Keamanan Sistem","./keamanan_integrasi_dan_status_pengembangan_pb.html"],["Identitas PlanetBintang","./identitas_dan_ruang_lingkup_pb.html"],["Pengaktifan Domain","./pengaktifan_domain_pb/"],["Gerbang √PB","./√PB/"]].map(x=>'<a href="'+x[1]+'">'+x[0]+'</a>').join("")+'</div>';else if(jenis==="keamanan")html='<p>Panel informasi keamanan antarmuka. Pemeriksaan ini tidak menggantikan audit server.</p><div class="pb_notifikasi">✓ Antarmuka berjalan dalam sesi peramban.</div><div class="pb_notifikasi">✓ Berkas lama tetap dipertahankan.</div>';else if(jenis==="cloud")html='<p>Pengelolaan layanan domain tersedia melalui pusat pengaktifan.</p><a class="pb_tombol" href="./pengaktifan_domain_pb/">Buka Pengaktifan Domain</a>';else html='<p>Ruang '+(judul[jenis]||jenis)+' siap dibuka.</p><div class="pb_dok"><button data-modal-menu="berkas">RILEMANAJER</button><button data-modal-menu="galeri">Galeri</button><button data-modal-menu="peramban">Peramban Web</button><button data-modal-menu="pengaturan">Pengaturan Sistem</button></div>';isi.innerHTML=html;lapis.classList.add("terbuka")}
akar.addEventListener("click",e=>{const slide=e.target.closest("[data-slide-buka]");if(slide){bukaModalLayanan(slide.dataset.slideBuka);return}const b=e.target.closest("[data-buka]");if(b){tampilkanSlide(b.dataset.buka);return}const m=e.target.closest("[data-modal-menu]");if(m){akar.querySelector("[data-modal]").classList.remove("terbuka");tampilkan(m.dataset.modalMenu);return}if(e.target.closest("[data-kembali-menu]")){akar.classList.remove("pb_area_terbuka");Object.values(peta).forEach(x=>x.classList.remove("pb_terpilih"));return}const mini=e.target.closest("[data-minimalkan]");if(mini){mini.closest(".pb_jendela").classList.remove("pb_terpilih");akar.classList.remove("pb_area_terbuka");return}const maks=e.target.closest("[data-maksimalkan]");if(maks){maks.closest(".pb_jendela").classList.toggle("maksimal");return}const tutup=e.target.closest("[data-tutup]");if(tutup){tutup.closest(".pb_jendela").classList.remove("pb_terpilih");akar.classList.remove("pb_area_terbuka");return}if(e.target.closest("[data-modal-tutup]")||e.target.matches("[data-modal]")){akar.querySelector("[data-modal]").classList.remove("terbuka");}if(e.target.closest("[data-terapkan]")){const v=akar.querySelector("#pb_ukuran")?.value;akar.style.fontSize=v==="Besar"?"1.08em":v==="Ringkas"?".94em":"1em";e.target.textContent="Diterapkan"}if(e.target.closest("[data-periksa]"))akar.querySelector("[data-proses-status]").textContent="Pemeriksaan antarmuka selesai.";if(e.target.closest("[data-info-sampah]"))modal("dokumentasi");if(e.target.closest("[data-cari-jalankan]")){
  const q=(akar.querySelector("[data-cari-global]")?.value||"").trim().toLocaleLowerCase("id");
  modal("pencarian");
  const wadah=akar.querySelector("[data-modal-isi]");if(wadah){
    wadah.replaceChildren();
    const daftar=document.createElement("div");daftar.className="pb_dok";
    const cocok=Object.entries(judul).filter(([k,v])=>(k+" "+v).toLocaleLowerCase("id").includes(q));
    cocok.forEach(([k,v])=>{const tombol=document.createElement("button");tombol.type="button";tombol.dataset.modalMenu=k;tombol.textContent=v;daftar.append(tombol)});
    if(!cocok.length){const kosong=document.createElement("p");kosong.textContent="Tidak ditemukan menu yang sesuai.";wadah.append(kosong)}
    else wadah.append(daftar);
  }
  akar.querySelector("[data-modal-judul]").textContent="HASIL PENCARIAN";
}if(e.target.closest("[data-peramban-buka]")){const u=akar.querySelector(".pb_bilah_peramban input").value;if(/^https:\/\//i.test(u))window.open(u,"_blank","noopener")}});
akar.addEventListener("input",e=>{if(e.target.matches("[data-filter-aplikasi]")){const q=e.target.value.toLocaleLowerCase("id");akar.querySelectorAll(".pb_app").forEach(x=>x.hidden=!x.textContent.toLocaleLowerCase("id").includes(q))}});
akar.addEventListener("keydown",e=>{if(e.target.matches("[data-terminal-input]")&&e.key==="Enter"){const v=e.target.value.trim(),layar=e.target.closest(".pb_layar_terminal"),baris=document.createElement("div");baris.textContent="user@planetbintang:~$ "+v+" — perintah antarmuka lokal";layar.insertBefore(baris,e.target);e.target.value=""}if(e.key==="Escape"){akar.querySelector("[data-modal]").classList.remove("terbuka");akar.classList.remove("pb_area_terbuka")}});
function jam(){const e=akar.querySelector("[data-jam]");if(e)e.textContent=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}jam();setInterval(jam,30000);
})();
// Elemen kendali global PlanetBintang
(function(){
"use strict";
const akar=document.getElementById("planetbintang_desktop");if(!akar)return;
const kepala=document.createElement("header");kepala.className="pb_kepala_global";kepala.innerHTML='<div class="pb_merek_global"><span class="pb_logo_global">PB</span><strong>PLANETBINTANG</strong></div><div class="pb_akun_global"><button type="button" data-modal-global="registrasi">REGISTRASI</button><button type="button" data-modal-global="masuk">MASUK</button></div>';akar.querySelector(".pb_ruang").append(kepala);
const cari=document.createElement("div");cari.className="pb_cari_tengah";cari.innerHTML='<form data-form-cari><input type="search" aria-label="Cari PlanetBintang" placeholder="Cari sistem, aplikasi, layanan..." data-cari-utama><button type="submit" aria-label="Cari">⌕</button></form>';akar.querySelector(".pb_ruang").append(cari);
const cermin=document.createElement("button");cermin.type="button";cermin.className="pb_cermin_layar";cermin.dataset.modalGlobal="pencerminan";cermin.innerHTML='<span>▣</span><b>PENCERMINAN LAYAR</b>';akar.querySelector(".pb_ruang").append(cermin);
/* Meja kerja desktop utama: kisi aplikasi, dok, dan peluncur sisi kanan. */
const pusat=document.createElement("section");
pusat.className="pb_desktop_pusat";
pusat.setAttribute("aria-label","Ruang kerja desktop PlanetBintang");
pusat.innerHTML='<div class="pb_tanda_pusat"><span>0.1</span><b>PB</b><small>RUANG KERJA DIGITAL</small></div><div class="pb_kisi_pusat" aria-label="Aplikasi utama">'+[
["aplikasi","◉","STUDIO"],["pencarian","⌕","PENCARIAN"],["berkas","▣","RILE"],["dokumen","▤","DOKUMEN"],["galeri","▧","GALERI"],
["peramban","◎","WEB"],["terminal","▤","TERMINAL"],["penyimpanan","▦","DATA"],["proses","◌","PROSES"],["pengaturan","⚙","PENGATURAN"]
].map(x=>'<button type="button" class="pb_ikon_desktop" data-modal-menu="'+x[0]+'"><span>'+x[1]+'</span><small>'+x[2]+'</small></button>').join("")+'</div><div class="pb_bilah_pusat"><span class="pb_status_titik"></span><strong>PLANETBINTANG</strong><span>RUANG KERJA TERPADU</span></div>';
akar.querySelector(".pb_ruang").append(pusat);
const dok=document.createElement("nav");
dok.className="pb_dok_bawah";dok.setAttribute("aria-label","Akses cepat desktop");
dok.innerHTML=[
["berkas","▣","RILE"],["aplikasi","◉","STUDIO"],["dokumen","▤","DOKUMEN"],["galeri","▧","GALERI"],["pengaturan","⚙","PENGATURAN"]
].map(x=>'<button type="button" data-modal-menu="'+x[0]+'" aria-label="'+x[2]+'"><span>'+x[1]+'</span></button>').join("");
akar.querySelector(".pb_ruang").append(dok);
const sisi=document.createElement("aside");
sisi.className="pb_peluncur_samping";
sisi.innerHTML='<div class="pb_peluncur_kepala"><strong>APLIKASI</strong><small>AKSES CEPAT</small></div><div class="pb_peluncur_kisi">'+[
["aplikasi","◉"],["berkas","▣"],["peramban","◎"],["galeri","▧"],["dokumen","▤"],["terminal","⌘"],["penyimpanan","▦"],["proses","◌"],["pengaturan","⚙"]
].map(x=>'<button type="button" data-modal-menu="'+x[0]+'">'+x[1]+'</button>').join("")+'</div><div class="pb_peluncur_kaki">PLANETBINTANG · DESKTOP</div>';
akar.querySelector(".pb_ruang").append(sisi);
const tombolPeluncur=document.createElement("button");
tombolPeluncur.type="button";tombolPeluncur.className="pb_tombol_peluncur";tombolPeluncur.setAttribute("aria-label","Tampilkan atau sembunyikan peluncur aplikasi");tombolPeluncur.innerHTML="▦";
akar.querySelector(".pb_ruang").append(tombolPeluncur);
tombolPeluncur.addEventListener("click",()=>{const buka=sisi.classList.toggle("pb_peluncur_terbuka");tombolPeluncur.setAttribute("aria-expanded",String(buka));});

const judul={beranda:"BERANDA",aplikasi:"STUDIO",galeri:"GALERI",pengaturan:"PENGATURAN",bantuan:"BANTUAN",berkas:"/PB RILE",peramban:"PERAMBAN WEB",pencarian:"PENCARIAN UTAMA",dokumen:"PEMBUAT DOKUMEN",penyimpanan:"PENYIMPANAN",terminal:"TERMINAL",unduhan:"UNDUHAN",dokumentasi:"DOKUMENTASI",keamanan:"KEAMANAN",cloud:"LAYANAN DOMAIN",sampah:"TEMPAT SAMPAH",informasi:"INFORMASI SISTEM",proses:"MODAL PROSES"};
function buka(jenis,isi){const lapis=akar.querySelector("[data-modal]"),isiModal=akar.querySelector("[data-modal-isi]"),nama={registrasi:"REGISTRASI AKUN PLANETBINTANG",masuk:"MASUK KE PLANETBINTANG",pencerminan:"PENCERMINAN LAYAR",cari:"HASIL PENCARIAN"};akar.querySelector("[data-modal-judul]").textContent=nama[jenis]||judul[jenis]||"MENU PLANETBINTANG";
if(!isi&&jenis==="registrasi")isi='<p class="pb_modal_keterangan">Buat permintaan pendaftaran akun PlanetBintang.</p><form data-form-akun><label>Nama lengkap<input required autocomplete="name" placeholder="Nama lengkap"></label><label>Alamat surel<input required type="email" autocomplete="email" placeholder="nama@domain.id"></label><label>Kata sandi<input required type="password" minlength="8" autocomplete="new-password" placeholder="Minimal 8 karakter"></label><button class="pb_tombol" type="submit">Kirim permintaan registrasi</button><p class="pb_modal_catatan">Formulir antarmuka disiapkan; pembuatan akun belum terhubung ke layanan autentikasi.</p></form>';
if(!isi&&jenis==="masuk")isi='<p class="pb_modal_keterangan">Masuk menggunakan akun PlanetBintang.</p><form data-form-akun><label>Alamat surel<input required type="email" autocomplete="username" placeholder="nama@domain.id"></label><label>Kata sandi<input required type="password" autocomplete="current-password" placeholder="Kata sandi"></label><button class="pb_tombol" type="submit">Masuk</button><p class="pb_modal_catatan">Autentikasi backend belum terhubung; formulir ini belum memverifikasi akun.</p></form>';
if(!isi&&jenis==="pencerminan")isi='<p class="pb_modal_keterangan">Bagikan tampilan layar melalui izin berbagi layar dari peramban.</p><div class="pb_pencerminan_status" data-status-cermin>Belum ada layar yang dibagikan.</div><button class="pb_tombol" type="button" data-mulai-cermin>Mulai pencerminan layar</button><p class="pb_modal_catatan">Peramban akan meminta izin berbagi layar.</p>';
if(!isi&&jenis==="cari")isi='<p class="pb_modal_keterangan">Hasil pencarian menu dan layanan.</p><div class="pb_dok">'+Object.entries(judul).map(([k,v])=>'<button type="button" data-modal-menu="'+k+'">'+v+'</button>').join("")+'</div>';
if(!isi)isi='<p>Ruang '+(judul[jenis]||jenis)+' siap dibuka.</p><div class="pb_dok"><button data-modal-menu="berkas">RILEMANAJER</button><button data-modal-menu="galeri">GALERI</button><button data-modal-menu="peramban">PERAMBAN WEB</button><button data-modal-menu="pengaturan">PENGATURAN</button></div>';
isiModal.innerHTML=isi;lapis.classList.add("terbuka");
}
akar.addEventListener("click",async e=>{
const g=e.target.closest("[data-modal-global]");if(g){buka(g.dataset.modalGlobal);return}
const m=e.target.closest("[data-modal-menu]");if(m){akar.querySelector("[data-modal]").classList.remove("terbuka");const jenis=m.dataset.modalMenu;const j=akar.querySelector('.pb_jendela[data-jenis="'+jenis+'"]');if(j){const sumber=j.querySelector(".pb_isi_jendela");buka(jenis,sumber?sumber.innerHTML:"Ruang "+(judul[jenis]||jenis)+" siap dibuka.");if(jenis==="dokumen"){try{const tersimpan=JSON.parse(localStorage.getItem("planetbintang_dokumen_utama")||"null");if(tersimpan){const nama=akar.querySelector("#pb_dokumen_judul"),teks=akar.querySelector("[data-dokumen-isi]");if(nama)nama.value=tersimpan.judul||"Dokumen PlanetBintang";if(teks)teks.value=tersimpan.isi||""}}catch(err){}}}else buka(jenis);return}
if(e.target.closest("[data-mulai-cermin]")){const s=akar.querySelector("[data-status-cermin]");try{if(!navigator.mediaDevices?.getDisplayMedia)throw Error("Peramban tidak mendukung pencerminan layar.");const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});s.textContent="Pencerminan layar sedang berjalan.";stream.getVideoTracks()[0].addEventListener("ended",()=>s.textContent="Pencerminan layar dihentikan.")}catch(err){s.textContent=err.name==="NotAllowedError"?"Izin berbagi layar ditolak atau dibatalkan.":err.message}}
});
akar.addEventListener("submit",e=>{
if(e.target.matches("[data-form-cari]")){e.preventDefault();const q=akar.querySelector("[data-cari-utama]").value.trim();const aman=q.replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[x]));const hasil=Object.entries(judul).filter(([k,v])=>(k+" "+v).toLocaleLowerCase("id").includes(q.toLocaleLowerCase("id")));buka("cari",'<p class="pb_modal_keterangan">Kata pencarian: <strong>'+ (aman||"Semua menu")+'</strong></p><div class="pb_dok">'+hasil.map(([k,v])=>'<button type="button" data-modal-menu="'+k+'">'+v+'</button>').join("")+'</div>');if(!hasil.length)akar.querySelector("[data-modal-isi]").insertAdjacentHTML("beforeend","<p>Tidak ditemukan menu yang sesuai.</p>")}
if(e.target.matches("[data-form-akun]")){e.preventDefault();const p=e.target.querySelector(".pb_modal_catatan");if(p)p.textContent="Data formulir diterima oleh antarmuka. Sambungan autentikasi backend masih diperlukan."}
});
})();

(function(){const akar=document.getElementById("planetbintang_desktop");if(!akar)return;
/* Fungsi pembuat dokumen: penyimpanan lokal dan unduhan berkas teks. */
akar.addEventListener("click",function(e){
  const simpan=e.target.closest("[data-simpan-dokumen]");
  const unduh=e.target.closest("[data-unduh-dokumen]");
  if(!simpan&&!unduh)return;
  const isi=akar.querySelector("[data-dokumen-isi]");
  const judulDok=akar.querySelector("#pb_dokumen_judul");
  const status=akar.querySelector("[data-status-dokumen]");
  const nama=(judulDok&&judulDok.value.trim())||"Dokumen PlanetBintang";
  const teks=isi?isi.value:"";
  if(simpan){
    try{localStorage.setItem("planetbintang_dokumen_utama",JSON.stringify({judul:nama,isi:teks,diubah:new Date().toISOString()}));if(status)status.textContent="Dokumen tersimpan pada penyimpanan lokal peramban."}
    catch(err){if(status)status.textContent="Penyimpanan lokal tidak tersedia pada peramban ini."}
  }
  if(unduh){
    const blob=new Blob([nama+"\n\n"+teks],{type:"text/plain;charset=utf-8"});
    const url=URL.createObjectURL(blob),tautan=document.createElement("a");
    tautan.href=url;tautan.download=(nama.replace(/[^a-z0-9_-]+/gi,"_")||"dokumen_planetbintang")+".txt";
    document.body.append(tautan);tautan.click();tautan.remove();URL.revokeObjectURL(url);
    if(status)status.textContent="Berkas teks disiapkan untuk diunduh.";
  }
});

})();
