"use strict";

const kolomCari = document.getElementById("cari-sistem");
const daftarPilar = Array.from(document.querySelectorAll(".pilar"));
const teksHasil = document.getElementById("hasil-cari");
const penunjukWaktu = document.getElementById("waktu");

function perbaruiWaktu() {
  if (!penunjukWaktu) return;
  const sekarang = new Date();
  const tanggal = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(sekarang);
  const jam = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(sekarang);
  penunjukWaktu.textContent = tanggal.toLocaleUpperCase("id-ID") + " • " + jam;
}

function saringPilar() {
  const kata = (kolomCari?.value || "").trim().toLocaleLowerCase("id-ID");
  let jumlah = 0;

  daftarPilar.forEach((pilar) => {
    const isi = (pilar.dataset.cari + " " + pilar.textContent).toLocaleLowerCase("id-ID");
    const cocok = isi.includes(kata);
    pilar.hidden = !cocok;
    if (cocok) jumlah += 1;
  });

  if (teksHasil) {
    teksHasil.textContent = kata
      ? jumlah + " PILAR DITEMUKAN DARI " + daftarPilar.length + " PILAR"
      : daftarPilar.length + " PILAR SISTEM TERDAFTAR";
  }
}

kolomCari?.addEventListener("input", saringPilar);
perbaruiWaktu();
window.setInterval(perbaruiWaktu, 1000);


/* PEMBENTUK HIRARKI EKOSISTEM SECARA OTOMATIS */
(async function muatPohonRepositori(){
 const wadah=document.getElementById("isi-pohon");
 if(!wadah)return;
 const status=document.getElementById("status-pohon");
 const angka=document.getElementById("jumlah-repositori");
 const cari=document.getElementById("cari-pohon");
 const aman=(teks)=>String(teks??"").replace(/[&<>"]/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[s]));
 const berkasRinci=["....json",".southeastapp.digital.pb.json",".sumberkode.pb.json","0_pb.json","1_pb.json","2_pb.json","3_pb.json","4_pb.json","5_pb.json","6_pb.json","7_pb.json","8_pb.json","9_pb.json","PROFILE.pb.json","REBER.pb.json","aiueon.pb.json","aplikasikode.pb.json","bank.pb.json","browser.pb.json","cd.pb.json","dashboard.pb.json","docs.pb.json","elit.pb.json","file.online.pb.json","hubcodepanel.pb.json","jenis.pb.json","launcerutama.pb.json","lisensimediadigital.pb.json","meapp.pb.json","menu.pb.json","modeperbaikan.pb.json","payment.pb.json","pemilik.pb.json","pencarianutama.pb.json","penyimpananpost.pb.json","proyek.pb.json","ptl.pb.json","ptlstudio.pb.json","publik.pb.json","rep.pb.json","sayaapp.pb.json","southeastapp.pb.json"];
 function buatPohon(jalur){
  const akar={anak:{},jenis:"folder"};
  for(const item of jalur||[]){
   if(!item||!item.jalur)continue;
   const bagian=String(item.jalur).split("/").filter(Boolean);
   let simpul=akar;
   bagian.forEach((nama,i)=>{
    simpul.anak[nama]??={anak:{},jenis:i===bagian.length-1?item.jenis:"folder"};
    simpul=simpul.anak[nama];
    if(i===bagian.length-1)simpul.jenis=item.jenis;
   });
  }
  return akar;
 }
 function gambarSimpul(simpul,repo,bagian=""){
  const daftar=Object.entries(simpul.anak||{}).sort((a,b)=>a[1].jenis===b[1].jenis?a[0].localeCompare(b[0],"id"):a[1].jenis==="folder"?-1:1);
  return daftar.map(([nama,anak])=>{
   const jalur=bagian?bagian+"/"+nama:nama;
   const folder=anak.jenis==="folder";
   const dasar=String(repo.url||"").replace(/\/$/,"");
   const alamat=dasar+(folder?"/tree/":"/blob/")+encodeURIComponent(repo.cabang||"main")+"/"+jalur.split("/").map(encodeURIComponent).join("/");
   if(folder)return '<details open class="pohon-cabang"><summary class="pohon-baris"><span class="pohon-ikon">▰</span><span>'+aman(nama)+'</span></summary><div>'+gambarSimpul(anak,repo,jalur)+'</div></details>';
   return '<div class="pohon-baris"><span class="pohon-ikon">▤</span><a target="_blank" rel="noopener noreferrer" href="'+aman(alamat)+'">'+aman(nama)+'</a></div>';
  }).join("");
 }
 try{
  const respons=await fetch("data_akar_ekosistem.json",{cache:"no-store"});
  if(!respons.ok)throw new Error("INDEKS EKOSISTEM TIDAK DAPAT DIBACA");
  const data=await respons.json();
  const namaRinci=new Set(berkasRinci.map(n=>n.replace(/\.json$/,"")));
  const daftarRinci=(data.repo||[]).filter(r=>namaRinci.has(r.nama));
  const hasilRinci=await Promise.allSettled(daftarRinci.map(async repo=>{
   const hasil=await fetch("data_repositori/"+encodeURIComponent(repo.nama+".json"),{cache:"no-store"});
   if(!hasil.ok)throw new Error("DATA RINCI TIDAK TERSEDIA");
   return [repo.nama,await hasil.json()];
  }));
  const petaRinci=new Map(hasilRinci.filter(x=>x.status==="fulfilled").map(x=>x.value));
  const repositori=(data.repo||[]).map(repo=>{
   const rinci=petaRinci.get(repo.nama);
   return {...repo,jalur:rinci?.jalur?.length?rinci.jalur:(repo.jalur||[])};
  });
  const jalurTotal=repositori.reduce((n,r)=>n+(r.jalur||[]).length,0);
  const folderTotal=repositori.reduce((n,r)=>n+(r.jalur||[]).filter(x=>x.jenis==="folder").length,0);
  const berkasTotal=repositori.reduce((n,r)=>n+(r.jalur||[]).filter(x=>x.jenis==="berkas").length,0);
  const tersedia=repositori.filter(r=>(r.jalur||[]).length>0).length;
  if(angka)angka.textContent=String(repositori.length);
  if(status)status.textContent=repositori.length+" REPOSITORI • "+tersedia+" STRUKTUR TERINDEKS • "+(repositori.length-tersedia)+" BELUM TERINDEKS • "+folderTotal+" FOLDER • "+berkasTotal+" BERKAS";
  const daftar=repositori.map(repo=>{
   const jalur=repo.jalur||[];
   const ringkas=(repo.nama+" "+jalur.map(x=>x.jalur).join(" ")).toLocaleLowerCase("id-ID");
   const isi=jalur.length?gambarSimpul(buatPohon(jalur),repo):'<div class="pohon-baris pohon-global-memuat">Struktur folder dan berkas belum tersedia dalam indeks.</div>';
   const url=repo.url||"https://github.com/planetbintang/"+repo.nama;
   return '<details open class="pohon-cabang-repositori" data-nama="'+aman(repo.nama)+'" data-cari="'+aman(ringkas)+'"><summary><span class="pohon-ikon">▰</span><a target="_blank" rel="noopener noreferrer" href="'+aman(url)+'">'+aman(repo.nama)+'</a><span class="pohon-meta">'+aman(repo.cabang||"")+' • '+(jalur.length?jalur.length+" JALUR":"STRUKTUR BELUM TERSEDIA")+'</span></summary><div class="pohon-isi-repositori">'+isi+'</div></details>';
  }).join("");
  wadah.innerHTML='<div class="pohon-repo pohon-ekosistem-akar"><div class="pohon-baris pohon-akar-baris pohon-akar-global"><span class="pohon-ikon">√</span><strong>EKOSISTEM PLANETBINTANG</strong><span class="pohon-meta">'+repositori.length+' REPOSITORI • '+folderTotal+' FOLDER • '+berkasTotal+' BERKAS</span></div><div class="pohon-daftar-repositori">'+daftar+'</div></div>';
  cari?.addEventListener("input",()=>{
   const q=cari.value.trim().toLocaleLowerCase("id-ID");
   wadah.querySelectorAll(".pohon-cabang-repositori").forEach(el=>{el.hidden=!el.dataset.cari.includes(q);});
  });
 }catch(galat){
  if(wadah)wadah.textContent="GAGAL MEMUAT EKOSISTEM: "+galat.message;
  if(status)status.textContent="PEMUATAN GAGAL";
 }
})();

/* KENDALI MENU UTAMA DAN SUBMENU TURUNAN √PEBA:RILE */
const menuAkar=document.querySelector(".tombol-akar-ekosistem");
if(menuAkar){
 const semuaItem=[...menuAkar.querySelectorAll(".menu-akar-item")];
 function tutupMenuAkar(kecuali=null){
  semuaItem.forEach(item=>{
   if(item===kecuali)return;
   item.classList.remove("menu-akar-terbuka");
   item.querySelector(".tombol-menu-akar")?.setAttribute("aria-expanded","false");
   const daftar=item.querySelector(".submenu-akar-daftar");if(daftar)daftar.hidden=true;
  });
 }
 semuaItem.forEach(item=>{
  const pemicu=item.querySelector(".tombol-menu-akar"),daftar=item.querySelector(".submenu-akar-daftar");
  pemicu?.addEventListener("click",()=>{
   const buka=daftar.hidden;tutupMenuAkar(item);daftar.hidden=!buka;
   item.classList.toggle("menu-akar-terbuka",buka);pemicu.setAttribute("aria-expanded",String(buka));
  });
 });
 menuAkar.querySelectorAll(".submenu-akar").forEach(perintah=>{
  perintah.addEventListener("click",()=>{
   const kelompok=document.getElementById(perintah.dataset.rileCommandTarget);
   const indeks=Number(perintah.dataset.rileCommandIndex||0);if(!kelompok)return;
   kelompok.open=true;const baris=kelompok.querySelectorAll("li")[indeks];tutupMenuAkar();
   (baris||kelompok).scrollIntoView({behavior:"smooth",block:"center"});
  });
 });
 document.addEventListener("click",kejadian=>{if(!menuAkar.contains(kejadian.target))tutupMenuAkar();});
 document.addEventListener("keydown",kejadian=>{if(kejadian.key==="Escape")tutupMenuAkar();});
}


/* MODAL RINCIAN KARTU — KECUALI PENGELOLA √PEBA:RILE */
(function kelolaModalKartu(){
 const kartuStruktur=document.querySelector(".kartu-struktur");
 const pengelolaRile=kartuStruktur?.querySelector(".pengelola-rile");
 if(kartuStruktur&&pengelolaRile)kartuStruktur.parentElement.after(pengelolaRile);
 const pemicu=[
  ...document.querySelectorAll(".kolom-kiri>.kartu,.bagian-bawah>.kartu,.kisi-pilar>.pilar")
 ];
 if(!pemicu.length)return;
 const rincian=document.createElement("dialog");
 rincian.className="modal-konten-kartu";
 rincian.setAttribute("aria-label","Rincian kartu ekosistem");
 rincian.innerHTML='<div class="modal-kepala-kartu"><h2></h2><button class="modal-tutup-kartu" type="button" aria-label="Tutup rincian">Tutup ×</button></div><div class="modal-isi-kartu"></div>';
 document.body.appendChild(rincian);
 const judulModal=rincian.querySelector(".modal-kepala-kartu h2");
 const isiModal=rincian.querySelector(".modal-isi-kartu");
 const tutup=()=>{if(rincian.open)rincian.close();};
 rincian.querySelector(".modal-tutup-kartu").addEventListener("click",tutup);
 rincian.addEventListener("click",e=>{if(e.target===rincian)tutup();});
 rincian.addEventListener("close",()=>{isiModal.replaceChildren();});
 pemicu.forEach(kartu=>{
  const sumber=kartu.cloneNode(true);
  const judul=kartu.querySelector("h2")?.textContent.trim()
   ||kartu.querySelector("strong")?.textContent.trim()
   ||kartu.querySelector("b")?.textContent.trim()
   ||"RINCIAN EKOSISTEM";
  let deskripsi=kartu.querySelector(".catatan")?.textContent.trim()
   ||kartu.querySelector("small")?.textContent.trim()
   ||kartu.querySelector("p")?.textContent.trim()
   ||"Pilih kartu untuk melihat uraian lengkap.";
  if(kartu.classList.contains("pilar")){
   const sasaran=document.querySelector(kartu.getAttribute("href"));
   if(sasaran) sumber.innerHTML=sasaran.innerHTML;
   deskripsi=kartu.querySelector("small")?.textContent.trim()||deskripsi;
  }
  kartu.classList.add("kartu-modal-pemicu");
  kartu.setAttribute("role","button");
  kartu.setAttribute("tabindex","0");
  kartu.setAttribute("aria-haspopup","dialog");
  kartu.setAttribute("aria-label",judul+" — "+deskripsi);
  const ikon=kartu.querySelector(".ikon")?.textContent.trim()
   ||kartu.querySelector("b")?.textContent.trim()
   ||"◈";
  kartu.innerHTML='<span class="ikon" aria-hidden="true">'+ikon+'</span><strong class="judul-kartu-ringkas">'+judul+'</strong><span class="deskripsi-kartu-ringkas">'+deskripsi+'</span>';
  kartu.addEventListener("click",e=>{
   if(kartu.matches("a"))e.preventDefault();
   judulModal.textContent=judul;
   isiModal.replaceChildren(sumber);
   if(typeof rincian.showModal==="function")rincian.showModal();
   else rincian.setAttribute("open","");
  });
  kartu.addEventListener("keydown",e=>{
   if(e.key==="Enter"||e.key===" "){e.preventDefault();kartu.click();}
  });
 });
})();


/* ANTARMUKA UTAMA PUTIHBIRU BERDASARKAN SISTEM TOMBOL DAN KARTU */
(function bangunAntarmukaPutihBiru(){
  if(document.getElementById("panel-putihbiru-utama")) return;
  const gaya = document.createElement("style");
  gaya.id = "gaya-panel-putihbiru-utama";
  gaya.textContent = `
  :root{--pb-biru:#075bd1;--pb-biru-gelap:#063d9e;--pb-sian:#19a9f5;--pb-garis:#a8d5ff;--pb-teks:#082f70;--pb-latar:#eef7ff}
  body{background:linear-gradient(135deg,#dff1ff 0%,#fff 42%,#dceeff 100%)!important;color:var(--pb-teks)!important;font-family:"Segoe UI",Roboto,Arial,sans-serif!important}
  body:before{opacity:.035!important}
  .kepala{border:1px solid #8ccaff!important;border-radius:16px!important;background:linear-gradient(110deg,#087de5,#0753c3 58%,#06358c)!important;box-shadow:0 5px 13px #0758c925!important}
  #panel-putihbiru-utama{max-width:1600px;margin:12px auto 0;padding:0 clamp(10px,2vw,26px);display:grid;gap:12px}
  .pb-pita{display:flex;align-items:center;gap:14px;min-height:42px;padding:5px 14px;border:1px solid #8bc9ff;border-radius:8px;background:linear-gradient(105deg,#0758c9,#078fe9 30%,#f8fcff 31%,#e8f5ff);color:#073d91;font-weight:800}
  .pb-pita strong{color:#fff;font-size:clamp(16px,2vw,25px);font-style:italic;letter-spacing:.03em}
  .pb-pita span{font-size:12px;font-style:italic}
  .pb-navigasi,.pb-aksi,.pb-fitur{display:grid;gap:10px}
  .pb-navigasi{grid-template-columns:repeat(6,minmax(0,1fr))}
  .pb-tombol{min-height:54px;border:1px solid #8bc5f7;border-radius:12px;background:linear-gradient(145deg,#fff,#e8f4ff);color:#073b8d;box-shadow:0 3px 6px #0758c922,inset 0 1px 0 #fff;font:700 14px "Segoe UI",Arial;display:flex;align-items:center;justify-content:center;gap:10px;padding:9px;cursor:pointer}
  .pb-tombol b{font-size:23px;color:#0874df}
  .pb-tombol.pb-utama{background:linear-gradient(145deg,#16aaf5,#0874e3 55%,#064bb5);color:#fff;border-color:#45baff}
  .pb-tombol.pb-utama b{color:#fff}
  .pb-tombol:focus-visible{outline:3px solid #18aaf5;outline-offset:2px}
  .pb-ikonbar{display:grid;grid-template-columns:repeat(9,minmax(44px,1fr)) auto;gap:10px;align-items:center}
  .pb-ikon{height:62px;border:1px solid #5ab4f7;border-radius:11px;background:linear-gradient(145deg,#12a9f5,#0754c8 68%,#043b9d);color:#fff;font-size:29px;box-shadow:0 3px 7px #0758c933;cursor:pointer}
  .pb-ikon:hover,.pb-tombol:hover,.pb-fitur-kartu:hover{filter:brightness(1.035)!important;transform:translateY(-1px)}
  .pb-status{display:flex;gap:10px;align-items:center;padding-left:12px;border-left:2px solid #1688e9;font-size:12px;font-weight:700;white-space:nowrap}
  .pb-status input{accent-color:#087de5;width:22px;height:22px}
  .pb-aksi{grid-template-columns:repeat(6,minmax(0,1fr))}
  .pb-aksi .pb-tombol{min-height:46px;border-radius:28px;font-size:14px}
  .pb-fitur{grid-template-columns:repeat(6,minmax(0,1fr))}
  .pb-fitur-kartu{min-height:78px;padding:10px;border:1px solid #8bc9ff;border-radius:11px;background:linear-gradient(145deg,#fff,#e5f3ff);color:#073d91;display:flex;align-items:center;gap:10px;text-align:left;cursor:pointer;box-shadow:0 3px 7px #0758c91c}
  .pb-fitur-kartu:nth-child(odd){background:linear-gradient(145deg,#0b9cf0,#0755c5);color:#fff}
  .pb-fitur-kartu b{font-size:31px;line-height:1}
  .pb-fitur-kartu strong,.pb-fitur-kartu small{display:block}
  .pb-fitur-kartu strong{font-size:13px}.pb-fitur-kartu small{font-size:10px;font-style:italic;opacity:.85;margin-top:3px}
  /* GERAK ZIGZAG BARIS TOMBOL DESAIN DI ATAS KAKI */
  #panel-putihbiru-utama{overflow:hidden}
  #panel-putihbiru-utama .pb-navigasi,
  #panel-putihbiru-utama .pb-ikonbar,
  #panel-putihbiru-utama .pb-aksi,
  #panel-putihbiru-utama .pb-fitur{
    position:relative;
    will-change:transform;
    animation-duration:15s;
    animation-timing-function:ease-in-out;
    animation-iteration-count:infinite;
    animation-direction:alternate;
  }
  #panel-putihbiru-utama .pb-navigasi{animation-name:pb-gerak-kanan}
  #panel-putihbiru-utama .pb-ikonbar{animation-name:pb-gerak-kiri;animation-duration:17s}
  #panel-putihbiru-utama .pb-aksi{animation-name:pb-gerak-kanan;animation-duration:19s}
  #panel-putihbiru-utama .pb-fitur{animation-name:pb-gerak-kiri;animation-duration:16s}
  @keyframes pb-gerak-kanan{from{transform:translateX(-12px)}to{transform:translateX(12px)}}
  @keyframes pb-gerak-kiri{from{transform:translateX(12px)}to{transform:translateX(-12px)}}
  #panel-putihbiru-utama:hover .pb-navigasi,
  #panel-putihbiru-utama:hover .pb-ikonbar,
  #panel-putihbiru-utama:hover .pb-aksi,
  #panel-putihbiru-utama:hover .pb-fitur{animation-play-state:paused}
  @media(prefers-reduced-motion:reduce){
    #panel-putihbiru-utama .pb-navigasi,
    #panel-putihbiru-utama .pb-ikonbar,
    #panel-putihbiru-utama .pb-aksi,
    #panel-putihbiru-utama .pb-fitur{animation:none!important;transform:none!important}
  }
  #beranda{padding-top:16px!important}
  .kartu,.jelajah,.pohon-global,.rincian-sistem article,.kelompok-pohon,.sampul-panel,.sampul-ilustrasi,.sampul-valuasi,.pilar{border-radius:12px!important;border-color:#a4d3fb!important;background:linear-gradient(145deg,#fff,#edf7ff 80%,#e3f2ff)!important;color:#0a3479!important;box-shadow:0 3px 8px #0758c91a!important}
  .kartu h2,.jelajah h2,.rincian-sistem h2,.pohon-global h2{color:#0752b7!important}
  .pilar{border-radius:12px!important}
  .pohon-global-akar{background:#f5fbff!important;border-color:#b6dcf8!important}
  .pohon-baris,.pohon-baris a,.pohon-meta,.cabang,.detail-grid ul,.detail-grid p{color:#174a80!important}
  .pohon-ikon,.ikon,.folder{color:#087ce5!important}
  .tombol-akar-ekosistem,.tombol-menu-akar{border-radius:9px!important}
  .kaki{border-radius:12px!important;background:linear-gradient(110deg,#087de5,#0753c3 60%,#06358c)!important}
  @media(max-width:650px){
    #panel-putihbiru-utama{gap:8px;margin-top:8px;padding:0 9px}
    .pb-pita{min-height:36px}.pb-pita strong{font-size:14px}.pb-pita span{font-size:10px}
    .pb-navigasi{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
    .pb-tombol{min-height:43px;font-size:11px;gap:5px;padding:6px}
    .pb-tombol b{font-size:18px}
    .pb-ikonbar{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
    .pb-ikon{height:48px;font-size:23px}
    .pb-status{grid-column:1/-1;justify-content:center;border-left:0;border-top:1px solid #9bcfff;padding:7px 0 0}
    .pb-aksi{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
    .pb-aksi .pb-tombol{min-height:39px;font-size:11px}
    .pb-fitur{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .pb-fitur-kartu{min-height:65px;padding:8px;gap:7px}.pb-fitur-kartu b{font-size:24px}.pb-fitur-kartu strong{font-size:11px}.pb-fitur-kartu small{font-size:9px}
  }`;
  gaya.textContent += '\n  #panel-putihbiru-utama{margin-bottom:25px!important}\n';
  document.head.appendChild(gaya);

  const panel=document.createElement("section");
  panel.id="panel-putihbiru-utama";
  panel.setAttribute("aria-label","Navigasi utama PutihBiru");
  panel.innerHTML=`
    <div class="pb-pita"><strong>★ TOMBOL DESAIN</strong><span>Modern • Elegan • Profesional</span></div>
    <nav class="pb-navigasi" aria-label="Navigasi utama">
      <button class="pb-tombol pb-utama" data-tujuan="beranda"><b>⌂</b>Beranda</button>
      <button class="pb-tombol" data-tujuan="kisi-pilar"><b>▦</b>Menu</button>
      <button class="pb-tombol" data-aksi="cari"><b>⌕</b>Cari</button>
      <button class="pb-tombol" data-tujuan="pengaturan"><b>⚙</b>Pengaturan</button>
      <button class="pb-tombol pb-utama" data-aksi="unduh"><b>⬇</b>Unduh</button>
      <button class="pb-tombol" data-aksi="keluar"><b>⇥</b>Keluar</button>
    </nav>
    <div class="pb-ikonbar" aria-label="Akses cepat">
      <button class="pb-ikon" aria-label="Beranda" data-tujuan="beranda">⌂</button>
      <button class="pb-ikon" aria-label="Menu" data-tujuan="kisi-pilar">▦</button>
      <button class="pb-ikon" aria-label="Unggah" data-aksi="unggah">☁</button>
      <button class="pb-ikon" aria-label="Penyimpanan" data-tujuan="penyimpanan">▤</button>
      <button class="pb-ikon" aria-label="Keamanan" data-tujuan="identitas">⬟</button>
      <button class="pb-ikon" aria-label="Pesan" data-aksi="pesan">✉</button>
      <button class="pb-ikon" aria-label="Pemberitahuan" data-aksi="pemberitahuan">♟</button>
      <button class="pb-ikon" aria-label="Akun" data-aksi="akun">●</button>
      <label class="pb-status"><input type="checkbox" checked aria-label="Status aktif"><span>Aktif</span></label>
    </div>
    <div class="pb-aksi" aria-label="Kendali sistem">
      <button class="pb-tombol pb-utama" data-aksi="jalankan">▶ Jalankan</button>
      <button class="pb-tombol" data-aksi="tunda">Ⅱ Tunda</button>
      <button class="pb-tombol pb-utama" data-aksi="hentikan">■ Hentikan</button>
      <button class="pb-tombol" data-aksi="segarkan">⟳ Segarkan</button>
      <button class="pb-tombol pb-utama" data-aksi="tambah">＋ Tambah</button>
      <button class="pb-tombol" data-aksi="hapus">－ Hapus</button>
    </div>
    <div class="pb-fitur" aria-label="Kelompok layanan">
      <button class="pb-fitur-kartu" data-aksi="internet"><b>◎</b><span><strong>Internet</strong><small>Akses Web</small></span></button>
      <button class="pb-fitur-kartu" data-tujuan="beranda"><b>▣</b><span><strong>Desktop</strong><small>Ruang Kerja</small></span></button>
      <button class="pb-fitur-kartu" data-tujuan="penyimpanan"><b>▤</b><span><strong>Basis Data</strong><small>Penyimpanan</small></span></button>
      <button class="pb-fitur-kartu" data-tujuan="identitas"><b>⬟</b><span><strong>Keamanan</strong><small>Proteksi Sistem</small></span></button>
      <button class="pb-fitur-kartu" data-aksi="awan"><b>☁</b><span><strong>Komputasi Awan</strong><small>Layanan Awan</small></span></button>
      <button class="pb-fitur-kartu" data-tujuan="inti"><b>▦</b><span><strong>Sistem</strong><small>Kelola Sistem</small></span></button>
    </div>
`;
  const kaki=document.querySelector(".kaki");
  if(kaki) kaki.before(panel);
  else {
    const kepala=document.querySelector(".kepala");
    if(kepala) kepala.after(panel); else document.body.prepend(panel);
  }

  function beriPesan(teks){
    let pesan=document.getElementById("pb-pesan-aksi");
    if(!pesan){pesan=document.createElement("div");pesan.id="pb-pesan-aksi";pesan.setAttribute("role","status");pesan.style.cssText="position:fixed;right:16px;bottom:16px;z-index:9999;padding:12px 16px;border:1px solid #8bc9ff;border-radius:10px;background:#fff;color:#073d91;box-shadow:0 4px 14px #0758c933;font:600 13px Segoe UI,Arial";document.body.appendChild(pesan)}
    pesan.textContent=teks;pesan.hidden=false;window.clearTimeout(pesan._waktu);pesan._waktu=window.setTimeout(()=>pesan.hidden=true,3200);
  }
  panel.addEventListener("click",event=>{
    const tombol=event.target.closest("button");if(!tombol)return;
    const tujuan=tombol.dataset.tujuan,aksi=tombol.dataset.aksi;
    if(tujuan){const sasaran=document.getElementById(tujuan);if(sasaran){sasaran.scrollIntoView({behavior:"smooth",block:"start"});return}}
    if(aksi==="cari"){const kolom=document.getElementById("cari-sistem");if(kolom){kolom.scrollIntoView({behavior:"smooth",block:"center"});kolom.focus()}return}
    if(aksi==="segarkan"){window.location.reload();return}
    if(aksi==="unduh"){const tautan=document.createElement("a");tautan.href="index.html";tautan.download="beranda_peba.html";tautan.click();beriPesan("Perintah unduh beranda telah dikirim.");return}
    if(aksi==="keluar"){beriPesan("Keluar memerlukan sesi akun dan layanan autentikasi aktif.");return}
    if(aksi==="tambah"||aksi==="hapus"||aksi==="unggah"){beriPesan("Kendali "+aksi+" memerlukan izin masuk dan layanan penyimpanan aktif.");return}
    const nama=({jalankan:"Jalankan",tunda:"Tunda",hentikan:"Hentikan",pesan:"Pesan",pemberitahuan:"Pemberitahuan",akun:"Akun",internet:"Internet",awan:"Komputasi awan"})[aksi]||"Perintah";
    beriPesan(nama+" belum terhubung ke layanan backend. Tidak ada perubahan data yang dijalankan.");
  });
})();
