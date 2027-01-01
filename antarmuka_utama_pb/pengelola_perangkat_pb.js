/* Mesin pengelola perangkat PlanetBintang
   Seluruh nama buatan dan keterangan menggunakan Bahasa Indonesia.
   Akses perangkat hanya dijalankan jika peramban menyediakan API dan izin. */
(function(){
"use strict";
const akar=document.getElementById("pengelola_perangkat_pb");
if(!akar||akar.dataset.siap==="ya")return;
akar.dataset.siap="ya";
const kunci="pb_pengelola_perangkat";
const baca=()=>{try{return JSON.parse(localStorage.getItem(kunci)||"{}")}catch(_){return {}}};
const tulis=(nama,nilai)=>{const data=baca();data[nama]=nilai;try{localStorage.setItem(kunci,JSON.stringify(data))}catch(_){pesan("Penyimpanan lokal tidak tersedia.")}};
const data=baca();
const modul=[
["huruf","Aa","Pengelola Huruf","Jenis huruf, ukuran, ketebalan, dan jarak teks."],
["ikon","▦","Pengelola Ikon","Paket ikon dan gaya simbol antarmuka."],
["salin","▤","Papan Salin","Riwayat salin lokal dan penyalinan teks."],
["tugas","▥","Pengelola Tugas","Daftar pekerjaan pada ruang ini."],
["cepat","☷","Pengaturan Cepat","Sakelar tampilan dan preferensi ruang kerja."],
["akun","◎","Akun dan Sinkronisasi","Status akun lokal dan pencadangan data."],
["tema","◈","Pengelola Tema","Pilihan tema warna antarmuka."],
["nada","♫","Nada dan Pemberitahuan","Pratinjau nada dan pengaturan pemberitahuan."],
["pantau","⌁","Pemantau Sistem","Informasi kemampuan peramban dan penggunaan sumber daya."],
["daya","▰","Pengelola Baterai","Informasi baterai jika didukung perangkat."]
];
let aktif=data.modul_aktif||"huruf";
let daftarSalin=Array.isArray(data.riwayat_salin)?data.riwayat_salin:[];
let daftarTugas=Array.isArray(data.daftar_tugas)?data.daftar_tugas:[];
function pesan(teks){const el=akar.querySelector("[data-pb-pesan]");if(el)el.textContent=teks}
function baris(teks,isi){return '<div class="pb_perangkat_baris"><label>'+teks+'</label>'+isi+'</div>'}
function tombol(teks,aksi,primer){return '<button type="button" class="pb_perangkat_tombol '+(primer?"primer":"")+'" data-aksi="'+aksi+'">'+teks+'</button>'}
function sakelar(teks,nama,nilai){return baris(teks,'<button type="button" class="pb_perangkat_sakelar" role="switch" aria-checked="'+(nilai?"true":"false")+'" data-sakelar="'+nama+'" aria-label="'+teks+'"></button>')}
function gambarModul(){
akar.querySelectorAll("[data-modul]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.modul===aktif)));
const ruang=akar.querySelector("[data-pb-ruang]");
const judul=modul.find(x=>x[0]===aktif)||modul[0];
let isi="";
if(aktif==="huruf"){
isi='<p>Atur tipografi ruang kerja. Perubahan diterapkan langsung pada antarmuka ini.</p>'+baris("Jenis huruf",'<select class="pb_perangkat_pilihan" data-huruf><option>Arial</option><option>Segoe UI</option><option>Roboto</option><option>Georgia</option><option>Tahoma</option></select>')+baris("Ukuran teks",'<input class="pb_perangkat_masukan" data-ukuran type="range" min="12" max="24" value="'+(data.ukuran_huruf||16)+'">')+baris("Ketebalan teks",'<select class="pb_perangkat_pilihan" data-tebal><option value="400">Normal</option><option value="600">Sedang</option><option value="700">Tebal</option></select>')+tombol("Terapkan huruf","terapkan-huruf",true)+'<div class="pb_perangkat_pratinjau" data-pratinjau-huruf>PLANETBINTANG · Contoh tampilan huruf</div>';
}
if(aktif==="ikon"){
isi='<p>Pilih gaya simbol yang digunakan pada kartu pengelola. Pilihan ini tidak mengunduh berkas pihak ketiga.</p><div class="pb_perangkat_kumpulan">'+["Simbol garis","Simbol padat","Simbol sederhana"].map((x,i)=>'<button class="pb_perangkat_tombol" data-gaya-ikon="'+i+'">'+x+'</button>').join("")+'</div>'+baris("Gaya aktif",'<strong data-gaya-aktif>'+(data.gaya_ikon||"Simbol garis")+'</strong>')+'<p class="pb_perangkat_catatan">Paket ikon eksternal tidak dimuat otomatis. Antarmuka memakai simbol umum dan ikon bawaan.</p>';
}
if(aktif==="salin"){
isi='<p>Riwayat berikut hanya menyimpan teks yang disalin melalui alat ini pada peramban yang sedang digunakan.</p><textarea class="pb_perangkat_masukan" data-teks-salin rows="3" style="width:100%" placeholder="Tulis teks yang akan disalin"></textarea><div class="pb_perangkat_kumpulan">'+tombol("Salin teks","salin-teks",true)+tombol("Bersihkan riwayat","bersihkan-salin")+'</div><ol class="pb_perangkat_daftar" data-daftar-salin>'+daftarSalin.map(x=>'<li>'+aman(x)+'</li>').join("")+'</ol>';
}
if(aktif==="tugas"){
isi='<p>Daftar tugas lokal untuk mencatat pekerjaan pada ruang kerja ini.</p><div class="pb_perangkat_kumpulan"><input class="pb_perangkat_masukan" data-tugas-baru placeholder="Nama pekerjaan"><button class="pb_perangkat_tombol primer" data-aksi="tambah-tugas">Tambah pekerjaan</button></div><ul class="pb_perangkat_daftar" data-daftar-tugas>'+daftarTugas.map((x,i)=>'<li><label><input type="checkbox" data-selesai="'+i+'" '+(x.selesai?"checked":"")+'> '+aman(x.nama)+'</label> <button class="pb_perangkat_tombol" data-hapus-tugas="'+i+'">Hapus</button></li>').join("")+'</ul>';
}
if(aktif==="cepat"){
isi='<p>Pengaturan ini mengubah tampilan ruang kerja pada peramban saat ini.</p>'+sakelar("Animasi antarmuka","animasi",data.animasi!==false)+sakelar("Efek bayangan","bayangan",data.bayangan!==false)+sakelar("Pemberitahuan antarmuka","pemberitahuan",data.pemberitahuan!==false)+baris("Tampilan",'<select class="pb_perangkat_pilihan" data-tampilan><option value="normal">Normal</option><option value="ringkas">Ringkas</option><option value="besar">Besar</option></select>');
}
if(aktif==="akun"){
isi='<p>Informasi ini tidak menyatakan bahwa akun awan telah terhubung. Sinkronisasi lintas perangkat memerlukan layanan identitas dan peladen yang sah.</p>'+baris("Status akun",'<strong>Ruang lokal · belum terhubung</strong>')+baris("Data tersimpan",'<strong>Pengaturan peramban</strong>')+'<div class="pb_perangkat_kumpulan">'+tombol("Ekspor cadangan","ekspor-cadangan",true)+tombol("Impor cadangan","pilih-impor")+'<input type="file" accept="application/json" data-impor hidden></div><p class="pb_perangkat_catatan">Cadangan berisi preferensi dan daftar lokal pengelola perangkat. Data tidak dikirim ke server.</p>';
}
if(aktif==="tema"){
isi='<p>Pilih warna ruang kerja. Pilihan disimpan pada peramban ini.</p><div class="pb_perangkat_kumpulan">'+[['Biru Putih','', 'biru'],['Hijau Putih','hijau','hijau'],['Gelap Biru','gelap','gelap']].map(x=>'<button class="pb_perangkat_kartu_tema" data-tema="'+x[2]+'"><span class="pb_perangkat_warna '+x[1]+'"></span><strong>'+x[0]+'</strong></button>').join("")+'</div><p class="pb_perangkat_catatan" data-tema-aktif>Tema aktif: '+(data.tema||"Biru Putih")+'</p>';
}
if(aktif==="nada"){
isi='<p>Pratinjau bunyi dibuat oleh peramban. Suara hanya diputar setelah tindakan pengguna.</p>'+baris("Jenis bunyi",'<select class="pb_perangkat_pilihan" data-jenis-nada><option value="satu">Nada tunggal</option><option value="dua">Nada ganda</option><option value="lembut">Nada lembut</option></select>')+baris("Volume",'<input type="range" min="0" max="100" value="'+(data.volume_nada||35)+'" data-volume-nada>')+tombol("Putar pratinjau","putar-nada",true)+sakelar("Pemberitahuan suara","nada_aktif",data.nada_aktif===true);
}
if(aktif==="pantau"){
isi='<p>Informasi yang dapat dibaca dari lingkungan peramban. Angka yang tidak disediakan perangkat ditandai tidak tersedia.</p>'+baris("Memori JavaScript",'<strong data-memori>Memeriksa…</strong>')+baris("Koneksi",'<strong data-koneksi>Memeriksa…</strong>')+baris("Ukuran layar",'<strong>'+screen.width+' × '+screen.height+'</strong>')+baris("Ukuran ruang pandang",'<strong>'+innerWidth+' × '+innerHeight+'</strong>')+baris("Inti prosesor yang dilaporkan",'<strong>'+ (navigator.hardwareConcurrency||"Tidak tersedia")+'</strong>')+tombol("Perbarui informasi","perbarui-pantau");
}
if(aktif==="daya"){
isi='<p>Informasi baterai hanya tersedia pada peramban dan perangkat yang menyediakan antarmuka baterai.</p>'+baris("Tingkat baterai",'<strong data-tingkat-daya>Memeriksa dukungan…</strong>')+baris("Status pengisian",'<strong data-status-daya>—</strong>')+baris("Perkiraan waktu",'<strong data-waktu-daya>—</strong>')+'<p class="pb_perangkat_catatan">Penghemat daya, pengisian cepat, suhu baterai, dan pembatasan aplikasi tidak dapat dikendalikan melalui halaman web biasa.</p>';
}
ruang.innerHTML='<h3>'+judul[2]+'</h3>'+isi;
perbaruiPantau();
if(aktif==="cepat"){const pilih=ruang.querySelector("[data-tampilan]");if(pilih)pilih.value=data.tampilan||"normal"}
if(aktif==="huruf"){const pilih=ruang.querySelector("[data-huruf]");if(pilih)pilih.value=data.jenis_huruf||"Arial";const tebal=ruang.querySelector("[data-tebal]");if(tebal)tebal.value=data.ketebalan_huruf||"400"}
if(aktif==="tema")terapkanTema();
if(aktif==="daya")perbaruiDaya();
}
function aman(teks){return String(teks).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]))}
function terapkanTema(){const tema=data.tema||"Biru Putih";akar.dataset.tema=tema;if(tema==="Hijau Putih"){akar.style.setProperty("--pb-warna","#087f78")}else if(tema==="Gelap Biru"){akar.style.setProperty("--pb-warna","#14243d")}else{akar.style.setProperty("--pb-warna","#0879ec")}}
function perbaruiPantau(){const mem=akar.querySelector("[data-memori]");if(mem){const jumlah=performance&&performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" MB":"Tidak disediakan peramban";mem.textContent=jumlah}const koneksi=akar.querySelector("[data-koneksi]");if(koneksi){const sambungan=navigator.connection;koneksi.textContent=sambungan?(sambungan.effectiveType||"Tersambung"):"Rincian tidak tersedia"}}
function perbaruiDaya(){const tingkat=akar.querySelector("[data-tingkat-daya]");if(!tingkat)return;if(!navigator.getBattery){tingkat.textContent="Tidak didukung peramban";return}navigator.getBattery().then(b=>{tingkat.textContent=Math.round(b.level*100)+"%";akar.querySelector("[data-status-daya]").textContent=b.charging?"Sedang diisi":"Tidak sedang diisi";akar.querySelector("[data-waktu-daya]").textContent=b.chargingTime!==Infinity?Math.round(b.chargingTime/60)+" menit hingga penuh":b.dischargingTime!==Infinity?Math.round(b.dischargingTime/60)+" menit tersisa":"Tidak tersedia"}).catch(()=>tingkat.textContent="Izin atau informasi tidak tersedia")}
function bunyikan(){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio){pesan("Peramban tidak menyediakan pembangkit suara.");return}const konteks=new Audio();const jenis=akar.querySelector("[data-jenis-nada]").value;const volume=Number(akar.querySelector("[data-volume-nada]").value)/100;[0,...(jenis==="dua"?[0.22]:jenis==="lembut"?[0.35]:[])].forEach((jeda,i)=>{const os=konteks.createOscillator(),gain=konteks.createGain();os.type="sine";os.frequency.value=jenis==="lembut"?440:660+i*110;gain.gain.setValueAtTime(Math.max(.001,volume*.12),konteks.currentTime+jeda);gain.gain.exponentialRampToValueAtTime(.001,konteks.currentTime+jeda+.16);os.connect(gain);gain.connect(konteks.destination);os.start(konteks.currentTime+jeda);os.stop(konteks.currentTime+jeda+.18)});setTimeout(()=>konteks.close(),900)}
akar.addEventListener("click",async e=>{
const kartu=e.target.closest("[data-modul]");if(kartu){aktif=kartu.dataset.modul;tulis("modul_aktif",aktif);gambarModul();return}
const aksi=e.target.closest("[data-aksi]");if(aksi){const nama=aksi.dataset.aksi;
if(nama==="terapkan-huruf"){const jenis=akar.querySelector("[data-huruf]").value,ukuran=akar.querySelector("[data-ukuran]").value,tebal=akar.querySelector("[data-tebal]").value;data.jenis_huruf=jenis;data.ukuran_huruf=ukuran;data.ketebalan_huruf=tebal;tulis("jenis_huruf",jenis);tulis("ukuran_huruf",ukuran);tulis("ketebalan_huruf",tebal);akar.querySelector("[data-pratinjau-huruf]").style.cssText="font-family:"+jenis+";font-size:"+ukuran+"px;font-weight:"+tebal;pesan("Pengaturan huruf diterapkan pada pratinjau.")}
if(nama==="salin-teks"){const teks=akar.querySelector("[data-teks-salin]").value.trim();if(!teks){pesan("Masukkan teks sebelum menyalin.");return}try{await navigator.clipboard.writeText(teks);daftarSalin.unshift(teks);daftarSalin=daftarSalin.slice(0,12);tulis("riwayat_salin",daftarSalin);gambarModul();pesan("Teks disalin dan dicatat pada riwayat lokal.")}catch(_){pesan("Akses papan salin ditolak atau tidak tersedia.")}
}
if(nama==="bersihkan-salin"){daftarSalin=[];tulis("riwayat_salin",daftarSalin);gambarModul();pesan("Riwayat salin lokal dibersihkan.")}
if(nama==="tambah-tugas"){const masukan=akar.querySelector("[data-tugas-baru]"),teks=masukan.value.trim();if(!teks)return;daftarTugas.push({nama:teks,selesai:false});tulis("daftar_tugas",daftarTugas);gambarModul()}
if(nama==="ekspor-cadangan"){const isi=new Blob([JSON.stringify(baca(),null,2)],{type:"application/json"}),url=URL.createObjectURL(isi),tautan=document.createElement("a");tautan.href=url;tautan.download="cadangan_pengaturan_planetbintang.json";tautan.click();URL.revokeObjectURL(url);pesan("Berkas cadangan disiapkan.")}
if(nama==="pilih-impor")akar.querySelector("[data-impor]").click();
if(nama==="putar-nada")bunyikan();
if(nama==="perbarui-pantau"){perbaruiPantau();pesan("Informasi peramban diperbarui.")}
}
const sakel=e.target.closest("[data-sakelar]");if(sakel){const nama=sakel.dataset.sakelar,nilai=sakel.getAttribute("aria-checked")!=="true";sakel.setAttribute("aria-checked",String(nilai));tulis(nama,nilai);if(nama==="animasi")akar.style.transition=nilai?"":"none";if(nama==="bayangan")akar.style.boxShadow=nilai?"":"none";pesan("Preferensi "+nama.replaceAll("_"," ")+" diperbarui.");}
const tema=e.target.closest("[data-tema]");if(tema){data.tema=tema.dataset.tema==="hijau"?"Hijau Putih":tema.dataset.tema==="gelap"?"Gelap Biru":"Biru Putih";tulis("tema",data.tema);terapkanTema();gambarModul();pesan("Tema "+data.tema+" diterapkan.")}
const gaya=e.target.closest("[data-gaya-ikon]");if(gaya){data.gaya_ikon=["Simbol garis","Simbol padat","Simbol sederhana"][Number(gaya.dataset.gayaIkon)];tulis("gaya_ikon",data.gaya_ikon);gambarModul()}
const hapus=e.target.closest("[data-hapus-tugas]");if(hapus){daftarTugas.splice(Number(hapus.dataset.hapusTugas),1);tulis("daftar_tugas",daftarTugas);gambarModul()}
const selesai=e.target.closest("[data-selesai]");if(selesai){daftarTugas[Number(selesai.dataset.selesai)].selesai=selesai.checked;tulis("daftar_tugas",daftarTugas)}
});
akar.addEventListener("change",async e=>{
if(e.target.matches("[data-impor]")){const berkas=e.target.files[0];if(!berkas)return;try{const isi=JSON.parse(await berkas.text());if(!isi||typeof isi!=="object"||Array.isArray(isi))throw Error();localStorage.setItem(kunci,JSON.stringify(isi));location.reload()}catch(_){pesan("Berkas cadangan tidak sah.")}}
if(e.target.matches("[data-tampilan]")){data.tampilan=e.target.value;tulis("tampilan",data.tampilan);akar.style.fontSize=data.tampilan==="besar"?"1.08em":data.tampilan==="ringkas"?".94em":"1em"}
});
akar.innerHTML='<div class="pb_perangkat_kepala"><div><h2>Pengelola Perangkat PlanetBintang</h2><p>Pengaturan antarmuka dan kemampuan perangkat dalam satu ruang kerja.</p></div><span class="pb_perangkat_status">√ Sistem antarmuka tersedia</span></div><div class="pb_perangkat_kisi">'+modul.map(x=>'<button class="pb_perangkat_kartu" type="button" data-modul="'+x[0]+'" aria-pressed="false"><span class="pb_perangkat_simbol">'+x[1]+'</span><strong>'+x[2]+'</strong><small>'+x[3]+'</small></button>').join("")+'</div><section class="pb_perangkat_ruang" data-pb-ruang aria-live="polite"></section><p class="pb_perangkat_catatan" data-pb-pesan aria-live="polite">Pengaturan lokal siap digunakan.</p>';
gambarModul();
})();