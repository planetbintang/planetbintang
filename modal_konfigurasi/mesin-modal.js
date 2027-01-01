/* MESIN KONFIGURASI MODAL KONTEN PLANETBINTANG
 * 14.000 rekaman konfigurasi unik dibangkitkan dari katalog 140 bidang x 100 fungsi.
 * Seluruh label, pesan, dan dokumentasi menggunakan Bahasa Indonesia.
 * Tidak memerlukan pustaka eksternal.
 */
(() => {
  "use strict";
  const versi = "1.0.0";
  const bidang = [
    "beranda","navigasi","akun","profil","keamanan","privasi","akses","peran","izin","pengguna",
    "organisasi","layanan","produk","bisnis","perusahaan","bank","pembayaran","tagihan","transaksi","saldo",
    "laporan","analitik","statistik","dasbor","pencarian","penyaring","pengurutan","tabel","daftar","kartu",
    "galeri","perpustakaan","media","gambar","video","audio","dokumen","berkas","folder","penyimpanan",
    "impor","ekspor","cadangan","pemulihan","sinkronisasi","riwayat","aktivitas","notifikasi","pesan","komentar",
    "formulir","masukan","validasi","persetujuan","konfirmasi","peringatan","bantuan","panduan","tentang","informasi",
    "pengaturan","tema","warna","tipografi","font","ikon","tata letak","ukuran","posisi","animasi",
    "jendela","panel","tab","menu","bilah alat","pintasan","aksesibilitas","bahasa","lokalisasi","waktu",
    "kalender","jadwal","tugas","proses","antrean","pekerjaan","layanan latar","mesin","inti","runtime",
    "peramban","tautan","alamat","jaringan","server","domain","dns","hosting","sertifikat","koneksi",
    "api","integrasi","basis data","skema","catatan","indeks","kueri","cache","sesi","token",
    "perangkat","desktop","sistem operasi","terminal","konsol","monitor","diagnostik","kinerja","sumber daya","kesehatan sistem",
    "pengembangan","proyek","repositori","versi","rilis","penerapan","konfigurasi","arsitektur","komponen","modul",
    "konten","editor","pratinjau","penerbitan","moderasi","arsip","kategori","label","tag","metadata",
    "dukungan","umpan balik","kontak","survei","evaluasi","pemeliharaan","audit","kepatuhan","kebijakan","lisensi"
  ];
  bidang.length = 140;
  const jenis = ["standar","informasi","formulir","konfirmasi","peringatan","pengaturan","media","tabel","layar penuh","bertingkat"];
  const operasi = ["lihat","buat","ubah","hapus","simpan","muat","cari","saring","urutkan","ekspor"];
  const konfigurasi = [];
  for (let b=0;b<bidang.length;b++) {
    for (let n=1;n<=100;n++) {
      const nomor=String(n).padStart(3,"0");
      const id="modal-"+String(b+1).padStart(3,"0")+"-"+nomor;
      konfigurasi.push(Object.freeze({
        id, bidang:bidang[b], nama:"Modal "+bidang[b]+" "+nomor,
        jenis:jenis[(b+n)%jenis.length], operasi:operasi[(b*3+n)%operasi.length],
        judul:"Pengelolaan "+bidang[b], lebar:["kecil","sedang","besar","penuh"][(b+n)%4],
        dapatDitutup:true, dapatDigulir:true, aktif:true,
        deskripsi:"Konfigurasi "+nomor+" untuk pengelolaan "+bidang[b]+".",
        pesanBerhasil:"Perubahan "+bidang[b]+" berhasil disimpan.",
        pesanGagal:"Perubahan "+bidang[b]+" tidak dapat diproses."
      }));
    }
  }
  const berdasarkanId=new Map(konfigurasi.map(x=>[x.id,x]));
  let aktif=null, pemicu=null, lapisan=null;
  const pilih=(id)=>berdasarkanId.get(id)||null;
  const elemen=(tag,kelas,teks)=>{
    const e=document.createElement(tag); if(kelas)e.className=kelas;
    if(teks!==undefined)e.textContent=teks; return e;
  };
  function siapkan(){
    if(document.getElementById("pb-modal-lapisan")) return;
    const lap=elemen("div","pb-modal-lapisan"); lap.id="pb-modal-lapisan";
    lap.hidden=true; lap.setAttribute("aria-hidden","true");
    const kotak=elemen("section","pb-modal-kotak"); kotak.setAttribute("role","dialog");
    kotak.setAttribute("aria-modal","true"); kotak.setAttribute("aria-labelledby","pb-modal-judul");
    const kepala=elemen("header","pb-modal-kepala");
    const judul=elemen("h2","", "Modal Konten"); judul.id="pb-modal-judul";
    const tutup=elemen("button","pb-modal-tutup","Tutup"); tutup.type="button"; tutup.dataset.tindakan="tutup";
    kepala.append(judul,tutup);
    const isi=elemen("div","pb-modal-isi"); isi.id="pb-modal-isi";
    const kaki=elemen("footer","pb-modal-kaki");
    const batal=elemen("button","pb-modal-tombol sekunder","Batal"); batal.type="button"; batal.dataset.tindakan="tutup";
    const simpan=elemen("button","pb-modal-tombol utama","Simpan"); simpan.type="button"; simpan.dataset.tindakan="simpan";
    kaki.append(batal,simpan); kotak.append(kepala,isi,kaki); lap.append(kotak);
    lap.addEventListener("click",e=>{if(e.target===lap) tutupModal();});
    lap.addEventListener("click",e=>{
      const t=e.target.closest("[data-tindakan]"); if(!t)return;
      if(t.dataset.tindakan==="tutup")tutupModal();
      if(t.dataset.tindakan==="simpan")simpanModal();
    });
    document.addEventListener("keydown",e=>{
      if(!aktif)return;
      if(e.key==="Escape"&&aktif.dapatDitutup){e.preventDefault();tutupModal();}
      if(e.key==="Tab")jebakFokus(e,kotak);
    });
    document.body.append(lap); lapisan=lap;
  }
  function jebakFokus(e,kotak){
    const daftar=[...kotak.querySelectorAll("button,input,textarea,select,a[href],[tabindex]:not([tabindex='-1'])")].filter(x=>!x.disabled);
    if(!daftar.length)return; const awal=daftar[0], akhir=daftar[daftar.length-1];
    if(e.shiftKey&&document.activeElement===awal){e.preventDefault();akhir.focus();}
    else if(!e.shiftKey&&document.activeElement===akhir){e.preventDefault();awal.focus();}
  }
  function bukaModal(id,isi,opsi={}){
    const data=pilih(id); if(!data)throw new Error("Konfigurasi modal tidak ditemukan: "+id);
    siapkan(); pemicu=document.activeElement; aktif={...data,...opsi};
    lapisan.querySelector("#pb-modal-judul").textContent=opsi.judul||data.judul;
    const konten=lapisan.querySelector("#pb-modal-isi"); konten.replaceChildren();
    if(typeof isi==="string")konten.append(elemen("p","",isi));
    else if(isi instanceof Node)konten.append(isi);
    else konten.append(elemen("p","",data.deskripsi));
    lapisan.querySelector(".pb-modal-kotak").dataset.ukuran=data.lebar;
    lapisan.hidden=false; lapisan.setAttribute("aria-hidden","false");
    document.body.classList.add("pb-modal-terbuka");
    lapisan.querySelector(".pb-modal-tutup").focus();
    lapisan.dispatchEvent(new CustomEvent("pb:modal:buka",{detail:{konfigurasi:data}}));
    return data;
  }
  function tutupModal(){
    if(!aktif)return; const sebelumnya=aktif; aktif=null;
    lapisan.hidden=true; lapisan.setAttribute("aria-hidden","true");
    document.body.classList.remove("pb-modal-terbuka");
    lapisan.dispatchEvent(new CustomEvent("pb:modal:tutup",{detail:{konfigurasi:sebelumnya}}));
    if(pemicu&&pemicu.focus)pemicu.focus(); pemicu=null;
  }
  function simpanModal(){
    if(!aktif)return false;
    const formulir=lapisan.querySelector("form");
    if(formulir&&!formulir.reportValidity())return false;
    const nilai=Object.fromEntries(new FormData(formulir||document.createElement("form")).entries());
    lapisan.dispatchEvent(new CustomEvent("pb:modal:simpan",{detail:{konfigurasi:aktif,nilai}}));
    tutupModal(); return true;
  }
  function cariModal(teks="",batas=100){
    const q=String(teks).toLocaleLowerCase("id");
    return konfigurasi.filter(x=>(x.nama+" "+x.bidang+" "+x.jenis+" "+x.deskripsi).toLocaleLowerCase("id").includes(q)).slice(0,Math.max(1,batas));
  }
  function validasi(data){
    const masalah=[];
    if(!data||typeof data!=="object")masalah.push("Konfigurasi harus berupa objek.");
    else {
      if(!data.id)masalah.push("Identitas konfigurasi wajib diisi.");
      if(!data.judul)masalah.push("Judul modal wajib diisi.");
      if(data.lebar&&!["kecil","sedang","besar","penuh"].includes(data.lebar))masalah.push("Ukuran modal tidak dikenal.");
    }
    return {sah:masalah.length===0,masalah};
  }
  function daftarModal(){return konfigurasi.map(x=>({...x}));}
  function statistik(){return {jumlah:konfigurasi.length,bidang:bidang.length,jenis:[...new Set(konfigurasi.map(x=>x.jenis))].length,aktif:konfigurasi.filter(x=>x.aktif).length,versi};}
  function buatKartu(data){
    const kartu=elemen("article","pb-modal-kartu");
    kartu.append(elemen("strong","",data.nama),elemen("small","",data.jenis+" • "+data.id),elemen("p","",data.deskripsi));
    const tombol=elemen("button","pb-modal-tombol utama","Pratinjau"); tombol.type="button";
    tombol.addEventListener("click",()=>bukaModal(data.id)); kartu.append(tombol); return kartu;
  }
  function pasangGaya(){
    if(document.getElementById("pb-modal-gaya"))return;
    const s=elemen("style");s.id="pb-modal-gaya";
    s.textContent=`
      .pb-modal-lapisan{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:18px;background:#102b4380;backdrop-filter:blur(9px)}
      .pb-modal-lapisan[hidden]{display:none}.pb-modal-kotak{width:min(620px,96vw);max-height:90vh;display:flex;flex-direction:column;background:linear-gradient(145deg,#fff,#f1f8ff);border:1px solid #b9ddf7;box-shadow:0 24px 80px #092d4b45;border-radius:14px;color:#173b59;overflow:hidden}
      .pb-modal-kotak[data-ukuran="kecil"]{width:min(380px,96vw)}.pb-modal-kotak[data-ukuran="besar"]{width:min(900px,96vw)}.pb-modal-kotak[data-ukuran="penuh"]{width:96vw;height:94vh;max-height:94vh}
      .pb-modal-kepala,.pb-modal-kaki{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid #d7eafa}.pb-modal-kepala h2{font-size:18px;margin:0}.pb-modal-kaki{border:0;border-top:1px solid #d7eafa;justify-content:flex-end}
      .pb-modal-isi{padding:20px;overflow:auto;min-height:90px}.pb-modal-tombol,.pb-modal-tutup{border:1px solid #a9cfea;background:#fff;color:#155b8d;padding:9px 15px;cursor:pointer;border-radius:7px}.pb-modal-tombol.utama{background:#087fc5;color:white;border-color:#087fc5}.pb-modal-tombol:hover,.pb-modal-tutup:hover{filter:brightness(.96);box-shadow:0 3px 12px #1686c52b}
      .pb-modal-terbuka{overflow:hidden}.pb-modal-kartu{border:1px solid #d1e6f7;border-radius:10px;padding:14px;background:#fff;color:#174366}.pb-modal-kartu small{display:block;color:#5683a4;margin-top:5px}.pb-modal-kartu p{font-size:13px}
    `;
    document.head.append(s);
  }
  function pasangPemicu(akar=document){
    akar.querySelectorAll("[data-pb-modal]").forEach(t=>{
      if(t.dataset.pbModalTerpasang)return;t.dataset.pbModalTerpasang="ya";
      t.addEventListener("click",()=>bukaModal(t.dataset.pbModal,t.dataset.pbIsi||""));
    });
  }
  pasangGaya();
  window.PlanetBintangModal=Object.freeze({
    versi, buka:bukaModal, tutup:tutupModal, simpan:simpanModal,
    cari:cariModal, pilih, daftar:daftarModal, statistik, validasi,
    buatKartu, pasangPemicu, pasangGaya,
    get sedangTerbuka(){return Boolean(aktif);}
  });
  document.addEventListener("DOMContentLoaded",()=>pasangPemicu());
  window.dispatchEvent(new CustomEvent("pb:modal:siap",{detail:statistik()}));
})();