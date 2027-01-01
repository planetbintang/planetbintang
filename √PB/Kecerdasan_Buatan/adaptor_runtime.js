(() => {
"use strict";
const q = (s, r=document) => r.querySelector(s);
const buat = (tag, kelas, teks) => { const e=document.createElement(tag); if(kelas)e.className=kelas; if(teks!==undefined)e.textContent=teks; return e; };
const kunci="pb_ai_endpoint";
let registri={komponen:[],konektor:[]};
function dasar(){return (localStorage.getItem(kunci)||"").trim().replace(/\/$/,"");}
function notifikasi(teks){const n=q("#notifikasi");if(!n)return;n.textContent=teks;n.classList.add("tampil");setTimeout(()=>n.classList.remove("tampil"),3600);}
function tambahAntarmuka(){
 const area=q("#panelFungsi"); if(!area||q("#komponenPlugin"))return;
 const panel=buat("section","bagian_plugin");panel.id="komponenPlugin";
 const judul=buat("div","panel_judul"),kiri=buat("div");
 kiri.append(buat("p","alis","ARSITEKTUR ALL PLUGIN · VERSI 0.3.0"),buat("h2","","Komponen Inti Plugin GPT"),buat("p","","Peta kemampuan, dependensi, izin, dan status runtime dari delapan komponen inti."));
 const segar=buat("button","tombol sekunder","Segarkan registri");segar.type="button";segar.addEventListener("click",muatRegistri);judul.append(kiri,segar);
 const status=buat("div","status_integrasi");status.id="statusIntegrasi";
 const daftar=buat("div","kisi_komponen");daftar.id="daftarKomponen";
 const konektor=buat("div","daftar_konektor");konektor.id="daftarKonektor";
 panel.append(judul,status,daftar,buat("h3","judul_kecil","Konektor dan penyedia"),konektor);area.append(panel);
 const kepala=q(".kepala_kanan");
 if(kepala&&!q("#tombolPengaturanRuntime")){const b=buat("button","tombol sekunder","Pengaturan runtime");b.id="tombolPengaturanRuntime";b.type="button";b.addEventListener("click",bukaPengaturan);kepala.append(b);}
}
function kartuKomponen(x){
 const a=buat("article","kartu_komponen"),h=buat("header");
 h.append(buat("b","",x.nama),buat("span","lencana",x.status.replaceAll("_"," ")));
 a.append(h,buat("p","",x.fungsi.join(" · ")),buat("small","","Kategori: "+x.kategori));
 a.append(buat("small","","Izin: "+x.izin.join(", ")));
 a.append(buat("small","","Dependensi: "+x.dependensi.join(", ")));return a;
}
function kartuKonektor(x){
 const a=buat("div","baris_konektor");
 a.append(buat("b","",x.nama),buat("span","lencana",x.status.replaceAll("_"," ")),buat("small","",x.fungsi.join(" · ")));
 if(x.batas)a.append(buat("small","",x.batas));return a;
}
async function muatRegistri(){
 try{
  const r=await fetch("registri_fungsi.json",{cache:"no-store"});if(!r.ok)throw new Error("Registri lokal tidak dapat dibaca");
  registri=await r.json();q("#daftarKomponen").replaceChildren(...registri.komponen.map(kartuKomponen));
  q("#daftarKonektor").replaceChildren(...registri.konektor.map(kartuKonektor));
  q("#statusIntegrasi").textContent="Sumber: "+registri.sumber+" · "+registri.komponen.length+" komponen inti · "+registri.konektor.length+" konektor dipetakan. Ini bukan bukti konektor sudah terhubung.";
  await periksaRuntime();
 }catch(e){notifikasi(e.message);}
}
async function periksaRuntime(){
 const s=q("#statusIntegrasi"),url=dasar();
 if(!url){s.textContent="Runtime belum dikonfigurasi. Antarmuka dan registri lokal aktif; eksekusi plugin eksternal belum tersedia.";return;}
 try{
  const r=await fetch(url+"/api/status",{headers:{"Accept":"application/json"},signal:AbortSignal.timeout(8000)});
  if(!r.ok)throw new Error("HTTP "+r.status);const d=await r.json();
  s.textContent="Runtime: "+(d.status||"merespons")+" · "+(d.konektor_terhubung??0)+" konektor terhubung menurut peladen.";
  if(q("#statusRuntime"))q("#statusRuntime").textContent="Runtime "+(d.status||"merespons");
  if(q("#statusKartu"))q("#statusKartu").textContent=String(d.status||"TERHUBUNG").toUpperCase();
  if(q("#jumlahTerhubung"))q("#jumlahTerhubung").textContent=d.konektor_terhubung??0;
  const k=await fetch(url+"/api/kemampuan",{headers:{"Accept":"application/json"},signal:AbortSignal.timeout(8000)});
  if(k.ok){const data=await k.json();if(Array.isArray(data.kemampuan))s.append(" · ",data.kemampuan.length+" fungsi aktual dilaporkan runtime.");}
 }catch(e){s.textContent="Runtime gagal diverifikasi: "+e.message+". Registri lokal tetap tersedia.";if(q("#statusRuntime"))q("#statusRuntime").textContent="Adaptor gagal diverifikasi";}
}
function bukaPengaturan(){
 let d=q("#dialogRuntime");if(d){d.showModal();return;}
 d=buat("dialog");d.id="dialogRuntime";d.className="dialog_runtime";
 const f=buat("form");f.method="dialog";f.append(buat("h2","","Konfigurasi Runtime √PB"));
 f.append(buat("p","","Masukkan alamat dasar adaptor yang sudah diterapkan pada peladen. Jangan masukkan token atau kunci API di sini."));
 const label=buat("label","","Alamat dasar adaptor"),input=buat("input");input.type="url";input.required=true;input.placeholder="https://peladen-anda.example";input.value=dasar();label.append(input);f.append(label);
 f.append(buat("small","","Kredensial harus disimpan pada pengelola rahasia sisi server. Alamat ini hanya preferensi koneksi peramban."));
 const aksi=buat("div","aksi_dialog"),batal=buat("button","tombol sekunder","Batal"),simpan=buat("button","tombol utama_tombol","Simpan dan uji");
 batal.type="button";batal.addEventListener("click",()=>d.close());simpan.type="submit";aksi.append(batal,simpan);f.append(aksi);
 f.addEventListener("submit",async e=>{e.preventDefault();const v=input.value.trim().replace(/\/$/,"");try{const u=new URL(v);if(!["https:","http:"].includes(u.protocol))throw new Error("Skema alamat tidak sah");localStorage.setItem(kunci,v);d.close();await periksaRuntime();notifikasi("Alamat runtime disimpan. Status koneksi diperiksa.");}catch(err){notifikasi("Alamat tidak sah: "+err.message);}});
 d.append(f);document.body.append(d);d.showModal();
}
async function jalankanInstruksi(e){
 if(e.target.id!=="formChat")return;
 e.preventDefault();e.stopImmediatePropagation();
 const input=q("#masukanPrompt"),teks=input.value.trim();if(!teks)return;input.value="";
 const area=q("#daftarPesan"),pengguna=buat("div","pesan_pengguna"),isi=buat("div");
 isi.append(buat("b","","ANDA"),buat("p","",teks));pengguna.append(isi);area.append(pengguna);area.scrollTop=area.scrollHeight;
 const endpoint=dasar();let jawaban="",status="direncanakan",langkah=[];
 if(endpoint){
  try{
   const r=await fetch(endpoint+"/api/orkestrasi",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({pesan:teks,mode:"rencana",konteks:{sumber:"antarmuka_planetbintang"}}),signal:AbortSignal.timeout(45000)});
   if(!r.ok)throw new Error("HTTP "+r.status);const d=await r.json();jawaban=d.jawaban||"Runtime menerima instruksi.";status=d.status||"diproses";langkah=Array.isArray(d.langkah)?d.langkah:[];
   if(d.persetujuan){jawaban+="\n\nTindakan menunggu persetujuan: "+(d.persetujuan.ringkasan||d.persetujuan.tindakan||"Lihat rincian pada runtime.")+".";status="menunggu_izin";}
  }catch(err){jawaban="Adaptor runtime tidak dapat menyelesaikan permintaan: "+err.message+". Tidak ada eksekusi eksternal yang dinyatakan berhasil.";status="gagal";}
 }else{
  const kata=teks.toLocaleLowerCase("id");
  const cocok=registri.komponen.filter(x=>x.fungsi.some(f=>kata.includes(f.replaceAll("_"," ")))||kata.includes(x.nama.toLocaleLowerCase("id")));
  jawaban="Instruksi diterima dan dipetakan ke komponen: "+(cocok.map(x=>x.nama).join(", ")||"Ruang Kerja AI dan Orkestrator Runtime")+".\n\nStatus: rencana lokal saja. Untuk menjalankan model AI dan fungsi plugin nyata, konfigurasi adaptor peladen sesuai kontrak_runtime.json. Tidak ada konektor eksternal yang dipanggil dari halaman ini.";
  langkah=["Analisis instruksi dan batasan","Petakan fungsi serta dependensi","Periksa koneksi dan cakupan izin","Minta persetujuan untuk tindakan berdampak","Eksekusi melalui adaptor yang sah","Verifikasi hasil dan catat audit"];
 }
 if(langkah.length)jawaban+="\n\nLangkah runtime:\n"+langkah.map((x,i)=>(i+1)+". "+(typeof x==="string"?x:(x.nama||x.tindakan||JSON.stringify(x)))).join("\n");
 const balas=buat("div","pesan_ai"),avatar=buat("span","avatar","√"),isiBalas=buat("div");
 isiBalas.append(buat("b","","√PB AI SYSTEM"),buat("p","",jawaban),buat("small","","Status tugas: "+status));balas.append(avatar,isiBalas);area.append(balas);area.scrollTop=area.scrollHeight;
 if(q("#jumlahTugas"))q("#jumlahTugas").textContent=String((Number(q("#jumlahTugas").textContent)||0)+1);
 const audit=q("#daftarAudit");if(audit){const baris=buat("div","audit_baris");baris.append(buat("span","","Instruksi diproses: "+status),buat("time","",new Date().toLocaleTimeString("id-ID")));audit.prepend(baris);}
}

function tambahKatalogGPT(){
 if(q("#inventarisGPT"))return;
 const area=q("#panelFungsi");if(!area)return;
 const root=buat("section","bagian_plugin");root.id="inventarisGPT";
 const kepala=buat("div","panel_judul"),kiri=buat("div");
 kiri.append(buat("p","alis","INVENTARIS OTOMATIS SESI GPT"),buat("h2","","Seluruh Plugin dan Alat GPT"),buat("p","","Daftar penyedia, operasi alat, dan keterampilan yang terdeteksi pada sesi ini."));
 const angka=buat("div","angka_inventaris");angka.id="angkaInventaris";angka.textContent="Memuat inventaris…";
 kepala.append(kiri,angka);
 const cari=buat("input","pencarian_inventaris");cari.type="search";cari.id="cariInventarisGPT";cari.placeholder="Cari penyedia, alat, keterampilan, atau fungsi…";
 const tab=buat("div","tab_inventaris");tab.id="tabInventaris";
 [["penyedia","Penyedia dan Alat"],["keterampilan","Keterampilan GPT"],["inti","Komponen Inti"]].forEach(([id,label],i)=>{const b=buat("button",i===0?"aktif":"",label);b.type="button";b.dataset.tab=id;b.addEventListener("click",()=>pilihTabInventaris(id));tab.append(b);});
 const panelP=buat("div","isi_inventaris aktif");panelP.id="isiPenyedia";
 const panelS=buat("div","isi_inventaris");panelS.id="isiKeterampilan";
 const panelI=buat("div","isi_inventaris");panelI.id="isiKomponenInti";
 const penyedia=buat("div","daftar_penyedia");penyedia.id="daftarPenyediaGPT";
 const skills=buat("div","daftar_keterampilan");skills.id="daftarKeterampilanGPT";
 const inti=buat("div","kisi_komponen");inti.id="daftarKomponenIntiGPT";
 panelP.append(penyedia);panelS.append(skills);panelI.append(inti);
 root.append(kepala,cari,tab,panelP,panelS,panelI);area.append(root);
 cari.addEventListener("input",saringInventarisGPT);
}
function pilihTabInventaris(id){
 ["penyedia","keterampilan","inti"].forEach(k=>{
  const b=q('[data-tab="'+k+'"]',q("#tabInventaris"));if(b)b.classList.toggle("aktif",k===id);
 });
 q("#isiPenyedia").classList.toggle("aktif",id==="penyedia");
 q("#isiKeterampilan").classList.toggle("aktif",id==="keterampilan");
 q("#isiKomponenInti").classList.toggle("aktif",id==="inti");
 saringInventarisGPT();
}
function kartuPenyediaGPT(x){
 const d=buat("details","kartu_penyedia");d.dataset.cari=(x.nama+" "+x.id+" "+x.kategori+" "+x.alat.map(a=>a.nama+" "+a.id+" "+a.deskripsi).join(" ")).toLocaleLowerCase("id");
 const s=buat("summary","");const nama=buat("b","",x.nama);const jumlah=buat("span","lencana",x.jumlah_alat+" alat");const status=buat("small","","Tersedia di sesi GPT · adaptor situs belum tersedia");
 s.append(nama,jumlah,status);d.append(s);
 const isi=buat("div","isi_penyedia");isi.append(buat("p","deskripsi_penyedia",x.kategori+" · "+x.id));
 x.alat.forEach(a=>{
  const baris=buat("details","baris_alat");baris.dataset.cari=(a.nama+" "+a.id+" "+a.deskripsi).toLocaleLowerCase("id");
  const ringkas=buat("summary","",a.nama);baris.append(ringkas,buat("code","nama_alat",a.id),buat("p","deskripsi_alat",a.deskripsi));
  isi.append(baris);
 });
 d.append(isi);return d;
}
function kartuKeterampilanGPT(x){
 const d=buat("details","kartu_keterampilan");d.dataset.cari=(x.nama+" "+x.kelompok+" "+x.deskripsi+" "+x.uri).toLocaleLowerCase("id");
 const s=buat("summary","");s.append(buat("b","",x.nama),buat("span","lencana",x.kelompok.replaceAll("-"," ")));
 d.append(s,buat("p","deskripsi_alat",x.deskripsi),buat("code","nama_alat",x.uri));return d;
}
async function muatKatalogGPT(){
 tambahKatalogGPT();
 try{
  const [a,b,c,d]=await Promise.all([
   fetch("inventaris_alat_gpt.json",{cache:"no-store"}),
   fetch("katalog_keterampilan_gpt.json",{cache:"no-store"}),
   fetch("peta_penyedia_gpt.json",{cache:"no-store"}),
   fetch("registri_fungsi.json",{cache:"no-store"})
  ]);
  if(!a.ok||!b.ok||!c.ok||!d.ok)throw new Error("Salah satu berkas inventaris GPT tidak dapat dibaca");
  const alat=await a.json(),keterampilan=await b.json(),peta=await c.json();registri=await d.json();
  q("#angkaInventaris").textContent=peta.jumlah_penyedia+" penyedia · "+peta.jumlah_alat+" alat · "+peta.jumlah_keterampilan+" keterampilan";
  q("#daftarPenyediaGPT").replaceChildren(...alat.penyedia.map(kartuPenyediaGPT));
  q("#daftarKeterampilanGPT").replaceChildren(...keterampilan.keterampilan.map(kartuKeterampilanGPT));
  q("#daftarKomponenIntiGPT").replaceChildren(...registri.komponen.map(kartuKomponen));
  saringInventarisGPT();
  if(q("#jumlahFungsi"))q("#jumlahFungsi").textContent=String(peta.jumlah_alat);
 }catch(e){q("#angkaInventaris").textContent="Inventaris gagal dimuat: "+e.message;notifikasi(e.message);}
}
function saringInventarisGPT(){
 const kata=(q("#cariInventarisGPT")?.value||"").toLocaleLowerCase("id").trim();
 ["#daftarPenyediaGPT","#daftarKeterampilanGPT","#daftarKomponenIntiGPT"].forEach(sel=>{
  const wadah=q(sel);if(!wadah)return;
  [...wadah.children].forEach(el=>{
   if(el.classList.contains("kartu_penyedia")){
    let cocok=!!kata&&(el.dataset.cari||"").includes(kata);
    [...el.querySelectorAll(".baris_alat")].forEach(baris=>{const tampil=!kata||(baris.dataset.cari||baris.textContent).toLocaleLowerCase("id").includes(kata);baris.hidden=!tampil;if(tampil)cocok=true;});
    el.hidden=!!kata&&!cocok;
   }else{el.hidden=!!kata&&!((el.dataset.cari||el.textContent).toLocaleLowerCase("id").includes(kata));}
  });
 });
}

function mulai(){
 tambahAntarmuka();muatRegistri();tambahKatalogGPT();muatKatalogGPT();
 const form=q("#formChat");if(form)form.addEventListener("submit",jalankanInstruksi,true);
 const uji=q("#tombolKoneksi");if(uji)uji.addEventListener("click",periksaRuntime);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai);else mulai();
})();