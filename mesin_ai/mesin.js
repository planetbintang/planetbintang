(function(){
"use strict";
const REPO_UTAMA="planetbintang/.L";
const CABANG_UTAMA="io";
const IDB_NAMA="planetbintang_penyimpanan_ai";
const IDB_VERSI=1;
const pilih=(id)=>document.getElementById(id);
const aman=(nilai)=>String(nilai??"").replace(/[&<>"']/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]));
let basisData=null;
function bukaBasisData(){
 return new Promise((resolve,reject)=>{
  if(!("indexedDB" in window)){reject(new Error("Peramban tidak menyediakan IndexedDB."));return;}
  const permintaan=indexedDB.open(IDB_NAMA,IDB_VERSI);
  permintaan.onupgradeneeded=()=>{
   const db=permintaan.result;
   if(!db.objectStoreNames.contains("data"))db.createObjectStore("data",{keyPath:"id"});
   if(!db.objectStoreNames.contains("riwayat"))db.createObjectStore("riwayat",{keyPath:"id",autoIncrement:true});
  };
  permintaan.onsuccess=()=>resolve(permintaan.result);
  permintaan.onerror=()=>reject(permintaan.error);
 });
}
function transaksi(nama,mode,aksi){
 return new Promise((resolve,reject)=>{
  const tx=basisData.transaction(nama,mode),hasil=aksi(tx.objectStore(nama));
  tx.oncomplete=()=>resolve(hasil?.result);
  tx.onerror=()=>reject(tx.error);
 });
}
async function simpanData(kunci,nilai){
 const waktu=new Date().toISOString();
 await transaksi("data","readwrite",s=>s.put({id:kunci,nilai,waktu}));
 await muatData();
 return waktu;
}
async function ambilData(kunci){return transaksi("data","readonly",s=>s.get(kunci))}
async function semuaData(){return transaksi("data","readonly",s=>s.getAll())}
async function hapusData(kunci){await transaksi("data","readwrite",s=>s.delete(kunci));await muatData()}
async function simpanRiwayat(peran,isi){
 await transaksi("riwayat","readwrite",s=>s.add({peran,isi,waktu:new Date().toISOString()}));
}
async function muatData(){
 const daftar=await semuaData(),wadah=pilih("daftarDataAI");
 if(!wadah)return;
 wadah.innerHTML=daftar.sort((a,b)=>b.waktu.localeCompare(a.waktu)).map(x=>'<div class="barisDataAI"><span><b>'+aman(x.id)+'</b><br>'+aman(x.waktu)+'</span><span><button data-baca-data="'+aman(x.id)+'">Buka</button> <button data-hapus-data="'+aman(x.id)+'">Hapus</button></span></div>').join("")||'<div class="catatanAI">Belum ada data tersimpan.</div>';
}
function tulisTerminal(teks){
 const area=pilih("keluaranTerminalAI");
 area.textContent+=(area.textContent?"\n":"")+teks;
 area.scrollTop=area.scrollHeight;
}
function endpointAI(){
 return (pilih("alamatAI").value||"").trim();
}
async function panggilAI(prompt){
 const alamat=endpointAI();
 if(!alamat)throw new Error("Alamat layanan AI belum diatur. Isi alamat layanan backend yang mendukung POST JSON.");
 if(!/^https:\/\//i.test(alamat)&&!alamat.startsWith("/"))throw new Error("Layanan AI harus memakai HTTPS atau alamat relatif pada peladen yang sama.");
 const jawaban=await fetch(alamat,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({prompt,system:"Anda adalah asisten pemrograman PlanetBintang. Jawab dalam bahasa Indonesia. Pertahankan kode lama dan jelaskan perubahan secara terukur.",repository:REPO_UTAMA,branch:CABANG_UTAMA})});
 if(!jawaban.ok)throw new Error("Layanan AI mengembalikan HTTP "+jawaban.status);
 const hasil=await jawaban.json();
 const teks=hasil.output||hasil.response||hasil.text||hasil.message?.content||hasil.choices?.[0]?.message?.content;
 if(typeof teks!=="string"||!teks.trim())throw new Error("Balasan layanan tidak memuat output teks yang dikenali.");
 return teks;
}
async function kirimPrompt(){
 const masukan=pilih("promptAI"),prompt=masukan.value.trim();
 if(!prompt)return;
 pilih("kirimAI").disabled=true;
 pilih("keluaranAI").textContent="Menghubungi layanan AI...";
 try{
  await simpanRiwayat("pengguna",prompt);
  const jawaban=await panggilAI(prompt);
  await simpanRiwayat("asisten",jawaban);
  pilih("keluaranAI").textContent=jawaban;
  await simpanData("percakapan_terakhir",{prompt,jawaban,waktu:new Date().toISOString()});
  tulisTerminal("AI: jawaban diterima dan disimpan.");
 }catch(e){pilih("keluaranAI").textContent="KONEKSI AI BELUM BERHASIL\n"+e.message+"\n\nTerminal, prompt, dan penyimpanan lokal tetap dapat digunakan."}
 finally{pilih("kirimAI").disabled=false}
}
async function jalankanPerintah(teks){
 const bagian=teks.trim().split(/\s+/),perintah=(bagian.shift()||"").toLowerCase(),argumen=bagian.join(" ");
 if(!perintah)return;
 tulisTerminal("planetbintang@akar:~$ "+teks);
 try{
  if(perintah==="bantuan")tulisTerminal("Perintah tersedia:\nbantuan\nstatus\nls\nrepo\nrepositori\nsimpan <nama> <isi>\nbaca <nama>\nhapus <nama>\ndata\nai <prompt>\nbersihkan");
  else if(perintah==="status")tulisTerminal("Sistem shell web aktif\nRepositori utama: "+REPO_UTAMA+"\nCabang: "+CABANG_UTAMA+"\nPenyimpanan: IndexedDB\nAI: "+(endpointAI()?"alamat layanan telah diatur":"belum terhubung"));
  else if(perintah==="ls")tulisTerminal("akar/\nmesin_ai/\naeea/\naireber/\nrilemanajer/\nvmdesktopreic/\ngaleri/\nserver/");
  else if(perintah==="repo")tulisTerminal("https://github.com/"+REPO_UTAMA+"/tree/"+CABANG_UTAMA+"\nhttps://github.com/planetbintang/planetbintang.L\nRepositori huruf A sampai Z tersedia melalui kisi utama.");
  else if(perintah==="repositori")tulisTerminal("A—Z · planetbintang/.L · planetbintang/planetbintang.L\nPenjelajahan lintas repositori melalui RILEMANAJER.");
  else if(perintah==="simpan"){
   const i=argumen.indexOf(" ");
   if(i<1)throw new Error("Gunakan: simpan <nama> <isi>");
   const k=argumen.slice(0,i),v=argumen.slice(i+1);await simpanData(k,v);tulisTerminal("Data '"+k+"' tersimpan.");
  }else if(perintah==="baca"){
   if(!argumen)throw new Error("Gunakan: baca <nama>");
   const d=await ambilData(argumen);tulisTerminal(d?"["+d.id+"]\n"+JSON.stringify(d.nilai,null,2):"Data tidak ditemukan.");
  }else if(perintah==="hapus"){
   if(!argumen)throw new Error("Gunakan: hapus <nama>");
   await hapusData(argumen);tulisTerminal("Data '"+argumen+"' dihapus.");
  }else if(perintah==="data"){
   const d=await semuaData();tulisTerminal(d.map(x=>x.id).join("\n")||"Penyimpanan masih kosong.");
  }else if(perintah==="ai"){
   if(!argumen)throw new Error("Gunakan: ai <prompt>");
   const hasil=await panggilAI(argumen);await simpanRiwayat("pengguna",argumen);await simpanRiwayat("asisten",hasil);tulisTerminal(hasil);
  }else if(perintah==="bersihkan")pilih("keluaranAI").textContent="";
  else throw new Error("Perintah tidak dikenal. Ketik bantuan.");
 }catch(e){tulisTerminal("GALAT: "+e.message)}
}
function pasangAntarmuka(){
 const menu=document.querySelector(".menu");
 if(!menu||pilih("panelShellAI"))return;
 const tombol=document.createElement("button");
 tombol.type="button";tombol.innerHTML='<span class="ikon">⌘</span>Shell AI';
 tombol.addEventListener("click",()=>bukaPanel());
 menu.appendChild(tombol);
 const panel=document.createElement("section");
 panel.className="panelAI";panel.id="panelShellAI";
 panel.innerHTML='<div class="kepalaAI"><span>PLANETBINTANG · SHELL AI · PENYIMPANAN DATA</span><button type="button" id="tutupShellAI">×</button></div><div class="isiAI"><section class="kolomAI"><h3>TERMINAL PERINTAH</h3><div class="keluaranAI" id="keluaranTerminalAI">SHELL PLANETBINTANG AKTIF\nKetik bantuan untuk melihat perintah.\nMode: ruang kerja web terkontrol, bukan terminal sistem operasi peladen.</div><form class="perintahAI" id="formPerintahAI"><input id="perintahAI" autocomplete="off" placeholder="bantuan, status, ls, simpan, baca, ai"><button>Kirim</button></form><h3>PENYIMPANAN DATA AI</h3><input id="namaDataAI" placeholder="Nama data"><textarea id="isiDataAI" placeholder="Isi data atau catatan AI"></textarea><div class="perintahAI"><button type="button" id="simpanDataAI">Simpan data</button><button type="button" id="muatDataAI">Segarkan</button></div><div class="daftarDataAI" id="daftarDataAI"></div></section><section class="kolomAI"><h3>PROMPT AI DAN MESIN PEMROGRAMAN</h3><label class="catatanAI" for="alamatAI">Alamat layanan AI HTTPS / jalur backend</label><input id="alamatAI" placeholder="/api/ai/chat atau https://layanan-anda/ai"><button type="button" id="simpanAlamatAI">Simpan alamat layanan</button><textarea id="promptAI" placeholder="Tuliskan instruksi pembuatan kode, perbaikan sistem, integrasi antarmuka, backend, runtime, atau basis data..."></textarea><button type="button" id="kirimAI">Kirim prompt ke AI</button><div class="keluaranAI" id="keluaranAI">Hasil AI akan tampil di sini setelah layanan AI terhubung.</div><h3>SUMBER REPOSITORI</h3><div class="perintahAI"><button type="button" data-tautan="https://github.com/planetbintang/.L/tree/io">Repositori .L</button><button type="button" data-tautan="https://github.com/planetbintang/planetbintang.L">planetbintang.L</button><button type="button" data-tautan="https://github.com/planetbintang?tab=repositories">Repositori A—Z</button></div><p class="catatanAI">Penyimpanan memakai IndexedDB pada peramban ini. Layanan AI memerlukan alamat backend yang sah. Kunci rahasia tidak disimpan di halaman GitHub Pages.</p></section></div>';
 const target=pilih("jendelaTerminal");
 target?.after(panel);
 document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="./mesin_ai/tampilan.css">');
 pilih("tutupShellAI").onclick=()=>panel.classList.remove("aktif");
 function bukaPanel(){document.querySelectorAll(".panel,.panelAI").forEach(x=>x.classList.remove("aktif"));panel.classList.add("aktif");}
 tombol.addEventListener("click",bukaPanel);
 pilih("formPerintahAI").onsubmit=e=>{e.preventDefault();const v=pilih("perintahAI").value;pilih("perintahAI").value="";jalankanPerintah(v)};
 pilih("kirimAI").onclick=kirimPrompt;
 pilih("simpanAlamatAI").onclick=()=>{localStorage.setItem("pb_alamat_layanan_ai",endpointAI());tulisTerminal("Alamat layanan AI disimpan pada pengaturan peramban.")};
 pilih("alamatAI").value=localStorage.getItem("pb_alamat_layanan_ai")||"";
 pilih("simpanDataAI").onclick=async()=>{const k=pilih("namaDataAI").value.trim();if(!k){tulisTerminal("Nama data wajib diisi.");return}try{await simpanData(k,pilih("isiDataAI").value);tulisTerminal("Data '"+k+"' tersimpan di IndexedDB.")}catch(e){tulisTerminal(e.message)}};
 pilih("muatDataAI").onclick=()=>muatData();
 pilih("daftarDataAI").onclick=async e=>{const b=e.target.closest("[data-baca-data],[data-hapus-data]");if(!b)return;try{if(b.dataset.hapusData){await hapusData(b.dataset.hapusData);tulisTerminal("Data dihapus: "+b.dataset.hapusData)}else{const d=await ambilData(b.dataset.bacaData);pilih("namaDataAI").value=d.id;pilih("isiDataAI").value=typeof d.nilai==="string"?d.nilai:JSON.stringify(d.nilai,null,2)}}catch(err){tulisTerminal(err.message)}};
 panel.querySelectorAll("[data-tautan]").forEach(b=>b.onclick=()=>window.open(b.dataset.tautan,"_blank","noopener"));
 bukaBasisData().then(db=>{basisData=db;muatData()}).catch(e=>tulisTerminal("Penyimpanan gagal dibuka: "+e.message));
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",pasangAntarmuka);else pasangAntarmuka();
})();