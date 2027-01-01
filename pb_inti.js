"use strict";
const $=id=>document.getElementById(id);
const DB_NAME="pb_inti_penyimpanan";
const DB_VERSION=1;
const STORE="entri";
const ROOT="";
let db=null;
let folderAktif=ROOT;
let terpilih=null;
let editorId=null;
let hasilCari="";
let entriCache=[];
let intiBiner=false;
let modeLokasi='semua',modeTampilan='daftar',urutNaik=true;
let riwayatFolder=[''],posisiRiwayat=0;
let favoritIds=new Set(JSON.parse(localStorage.getItem('pb_berkas_favorit')||'[]'));
async function muatPenguatBiner(){
 try{
  const [modul,data]=await Promise.all([fetch("/PB_INTI_PUSAT.wasm",{cache:"no-store"}),fetch("/PB_INTI_PUSAT.bin",{cache:"no-store"})]);
  if(!modul.ok||!data.ok)throw new Error("Berkas biner pusat tidak tersedia.");
  const bytes=new Uint8Array(await data.arrayBuffer());
  if(bytes.length!==20||String.fromCharCode(...bytes.slice(0,4))!=="PBIN"||bytes[4]!==1||String.fromCharCode(...bytes.slice(16,20))!=="PBIN")throw new Error("Tanda data biner tidak sah.");
  const hasil=await WebAssembly.instantiate(await modul.arrayBuffer());
  intiBiner=hasil.instance.exports.pb_versi()===20261231;
  if(!intiBiner)throw new Error("Versi modul inti tidak cocok.");
 }catch(error){intiBiner=false;console.warn("PB INTI biner tidak aktif:",error);}
}
function bukaBasisData(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB_NAME,DB_VERSION);
  request.onupgradeneeded=()=>{
   const database=request.result;
   if(!database.objectStoreNames.contains(STORE)){
    const store=database.createObjectStore(STORE,{keyPath:"id"});
    store.createIndex("parent","parent",{unique:false});
    store.createIndex("name","name",{unique:false});
   }
  };
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
function transaksi(mode,fn){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(STORE,mode);
  const store=tx.objectStore(STORE);
  let hasil;
  try{hasil=fn(store)}catch(error){reject(error);return}
  tx.oncomplete=()=>resolve(hasil&&hasil.result!==undefined?hasil.result:hasil);
  tx.onerror=()=>reject(tx.error);
 });
}
function semuaEntri(){
 return new Promise((resolve,reject)=>{
  const request=db.transaction(STORE).objectStore(STORE).getAll();
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
function simpanEntri(value){return transaksi("readwrite",store=>store.put(value))}
function ambilEntri(id){
 return new Promise((resolve,reject)=>{
  const request=db.transaction(STORE).objectStore(STORE).get(id);
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
function hapusEntri(id){return transaksi("readwrite",store=>store.delete(id))}
function idBaru(){return crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)}
function pesan(id,teks){$(id).textContent=teks}
function acak(n){const data=new Uint8Array(n);crypto.getRandomValues(data);return data}
function keHex(data){return Array.from(new Uint8Array(data),v=>v.toString(16).padStart(2,"0")).join("")}
async function turunanKunci(password,salt){
 const material=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
 return keHex(await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:310000,hash:"SHA-256"},material,256));
}
async function bacaAkun(){return JSON.parse(localStorage.getItem("pb_inti_akun")||"null")}
async function buatAkun(ownername,password){
 const salt=acak(16);
 const hash=await turunanKunci(password,salt);
 localStorage.setItem("pb_inti_akun",JSON.stringify({ownername:ownername.trim(),identitas:"PBPEMILIK",salt:keHex(salt),hash}));
 localStorage.setItem("pb_inti_sesi","aktif");
}
async function cocokAkun(ownername,password){
 const akun=await bacaAkun();
 if(!akun)return false;
 const namaTersimpan=(akun.ownername||akun.identitas||"PBPEMILIK").trim().toLocaleLowerCase("id");
 if(ownername.trim().toLocaleLowerCase("id")!==namaTersimpan)return false;
 const salt=Uint8Array.from(akun.salt.match(/.{2}/g),x=>parseInt(x,16));
 const hash=await turunanKunci(password,salt);
 return hash===akun.hash;
}
function sesiAktif(){return sessionStorage.getItem("pb_inti_sesi")==="aktif"}
async function wajibMasuk(){
 if(sesiAktif())return true;
 await bukaFormMasuk();
 pesan("loginPesan","Masuk terlebih dahulu untuk membuat atau mengubah berkas.");
 pesan("setupPesan","Aktifkan akun terlebih dahulu untuk membuat atau mengubah berkas.");
 return false;
}
function tampilkan(mode){
 const aktif=mode==="app"||sesiAktif();
 document.body.classList.toggle("terautentikasi",aktif);
 $("setupPanel").hidden=mode!=="setup";
 $("loginPanel").hidden=mode!=="login";
 $("appPanel").hidden=false;
 $("tombolMasuk").hidden=aktif;
 $("tombolMasuk").setAttribute("aria-expanded",String(mode==="login"||mode==="setup"));
 $("statusText").textContent=aktif?("Pemilik aktif · lokal"+(intiBiner?" · biner √":" · biner tidak aktif")):mode==="setup"?"Aktivasi pemilik":mode==="login"?"Silakan masuk":"Tampilan utama · akses lokal belum masuk";
}
async function bukaFormMasuk(){
 const akun=await bacaAkun();
 const mode=akun?"login":"setup";
 tampilkan(mode);
 const panel=$(mode==="login"?"loginPanel":"setupPanel");
 panel.hidden=false;
 panel.scrollIntoView({behavior:"smooth",block:"nearest"});
 const sasaran=$(mode==="login"?"ownername":"setupOwnername");
 window.setTimeout(()=>sasaran.focus(),80);
}
$("tombolMasuk").addEventListener("click",bukaFormMasuk);
async function mulai(){
 try{
  await muatPenguatBiner();
  db=await bukaBasisData();
  const akun=await bacaAkun();
  if(!akun){tampilkan("lihat");return}
  if(sesiAktif()){tampilkan("app");await muatDaftar();return}
  tampilkan("lihat");
 }catch(error){alert("Penyimpanan browser tidak dapat dibuka: "+error.message)}
}
$("setupForm").addEventListener("submit",async event=>{
 event.preventDefault();
 const password=$("setupPass").value;
 if(password.length<8)return pesan("setupPesan","Kata sandi minimal 8 karakter.");
 const ownername=$("setupOwnername").value.trim();
 if(ownername.length<3)return pesan("setupPesan","Ownername minimal 3 karakter.");
 try{await buatAkun(ownername,password);sessionStorage.setItem("pb_inti_sesi","aktif");$("setupPass").value="";tampilkan("app");await muatDaftar()}catch(error){pesan("setupPesan",error.message)}
});
$("loginForm").addEventListener("submit",async event=>{
 event.preventDefault();
 if(!await cocokAkun($("ownername").value,$("kataSandi").value))return pesan("loginPesan","Ownername atau password salah.");
 sessionStorage.setItem("pb_inti_sesi","aktif");$("ownername").value="";$("kataSandi").value="";pesan("loginPesan","");tampilkan("app");await muatDaftar();
});
$("keluarBtn").addEventListener("click",()=>{sessionStorage.removeItem("pb_inti_sesi");sessionStorage.removeItem("pb_github_token_sesi");folderAktif=ROOT;terpilih=null;tampilkan("lihat")});
document.querySelectorAll(".menuItem").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll(".menuItem").forEach(item=>item.classList.toggle("aktif",item===button));
 ["terminal","berkas","pola","github","repositori","chatgpt","sistem"].forEach(tab=>$(tab+"Tab").hidden=tab!==button.dataset.tab);
}));
function ukuran(bytes){
 if(bytes<1024)return bytes+" B";
 if(bytes<1048576)return (bytes/1024).toFixed(1)+" KB";
 if(bytes<1073741824)return (bytes/1048576).toFixed(1)+" MB";
 return (bytes/1073741824).toFixed(2)+" GB";
}
function induk(id){return entriCache.find(item=>item.id===id)}
function turunan(parent){return entriCache.filter(item=>item.parent===parent)}
function jalurFolder(id){
 const hasil=[];let current=induk(id);
 while(current){hasil.unshift(current);current=induk(current.parent)}
 return hasil;
}
function buatJejak(){
 const nav=$("jejak");nav.replaceChildren();
 const root=document.createElement("button");root.textContent="⌂ Beranda";root.addEventListener("click",()=>{masukFolder(ROOT)});nav.append(root);
 jalurFolder(folderAktif).forEach(item=>{
  const sep=document.createElement("span");sep.textContent="›";nav.append(sep);
  const button=document.createElement("button");button.textContent=item.name;button.addEventListener("click",()=>{masukFolder(item.id)});nav.append(button);
 });
}
function masukFolder(id){if(folderAktif!==id){riwayatFolder=riwayatFolder.slice(0,posisiRiwayat+1);riwayatFolder.push(id);posisiRiwayat=riwayatFolder.length-1}folderAktif=id;modeLokasi="semua";terpilih=null;muatDaftar()}
function pilih(item){
 terpilih=item?.id||null;
 $("pilihanPanel").hidden=!item;
 if(item)$("pilihanNama").textContent=(item.type==="folder"?"Folder: ":"Berkas: ")+item.name;
 renderDaftar();
}
function pbJalurBerkas(item){
 const bagian=[item.name];let parent=item.parent,langkah=0;
 while(parent&&langkah++<100){
  const indukItem=entriCache.find(x=>x.id===parent);if(!indukItem)break;
  bagian.unshift(indukItem.name);parent=indukItem.parent;
 }
 return bagian.join("/");
}
function renderDaftar(){
 const list=$("daftarBerkas");list.replaceChildren();
 let items=hasilCari?(window.PB_MESIN_PENCARIAN?.cariBerkas?window.PB_MESIN_PENCARIAN.cariBerkas(entriCache.map(item=>({...item,path:pbJalurBerkas(item)})),hasilCari).map(item=>entriCache.find(x=>x.id===item.id)).filter(Boolean):entriCache.filter(item=>item.name.toLowerCase().includes(hasilCari))):modeLokasi==='terbaru'?[...entriCache].sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,100):modeLokasi==='favorit'?entriCache.filter(item=>favoritIds.has(item.id)):modeLokasi==='dokumen'?entriCache.filter(item=>['.pdf','.doc','.docx','.odt','.txt','.md','.rtf'].some(ext=>item.name.toLowerCase().endsWith(ext))):modeLokasi==='gambar'?entriCache.filter(item=>['.png','.jpg','.jpeg','.gif','.webp','.svg','.bmp'].some(ext=>item.name.toLowerCase().endsWith(ext))):modeLokasi==='video'?entriCache.filter(item=>['.mp4','.mkv','.mov','.webm','.avi'].some(ext=>item.name.toLowerCase().endsWith(ext))):modeLokasi==='unduhan'?entriCache.filter(item=>/unduh|download/i.test(item.name)):modeLokasi==='repositori'?entriCache.filter(item=>item.githubRepo||item.id.startsWith('ghrepo:')):turunan(folderAktif);
 items.sort((a,b)=>a.type===b.type?(urutNaik?a.name.localeCompare(b.name):b.name.localeCompare(a.name)):a.type==='folder'?-1:1);
 list.classList.toggle('tampilanIkon',modeTampilan==='ikon');
 const judul=$('judulLokasi');if(judul)judul.textContent=({semua:'Berkas saya',terbaru:'Terbaru',favorit:'Favorit',dokumen:'Dokumen',gambar:'Gambar',unduhan:'Unduhan',video:'Video',repositori:'Repositori lokal'})[modeLokasi]||'Berkas saya';
 $("jumlahBerkas").textContent=items.length+" item";
 if(!items.length){const p=document.createElement("p");p.className="redup";p.textContent=hasilCari?"Tidak ada hasil pencarian.":"Folder ini masih kosong.";list.append(p);return}
 items.forEach(item=>{
  const row=document.createElement("div");row.className="item"+(terpilih===item.id?" itemTerpilih":"");
  const name=document.createElement("div");name.className="namaItem";
  const icon=document.createElement("span");icon.className="jenisIkon";icon.textContent=item.type==="folder"?"▰":"▤";
  const title=document.createElement("span");title.textContent=item.name;name.append(icon,title);
  const size=document.createElement("span");size.className="ukuran";size.textContent=item.type==="folder"?"Folder":ukuran(item.size||0);
  const button=document.createElement("button");button.className="tombol";button.textContent=item.type==="folder"?"Buka":"Pilih";
  button.addEventListener("click",()=>{if(item.type==="folder"&&!hasilCari){masukFolder(item.id)}else pilih(item)});
  row.addEventListener("click",event=>{if(event.target===row||event.target===name||event.target===title)pilih(item)});
  row.append(name,size,button);list.append(row);
 });
}
async function muatDaftar(){
 entriCache=await semuaEntri();buatJejak();renderDaftar();
 if(terpilih){const item=induk(terpilih);if(item){$("pilihanPanel").hidden=false;$("pilihanNama").textContent=item.name}else pilih(null)}
}
$("cariBerkas").addEventListener("input",event=>{hasilCari=event.target.value.trim().toLowerCase();renderDaftar()});
$("cariWebPB")?.addEventListener("click",()=>{const q=$("cariBerkas").value.trim();if(!q)return alert("Masukkan kata kunci pencarian.");location.href="PB_PENCARIAN.html?q="+encodeURIComponent(q)+"&tab=semua";});
async function namaTersedia(parent,name,abaikan){
 return !entriCache.some(item=>item.parent===parent&&item.name.toLowerCase()===name.toLowerCase()&&item.id!==abaikan);
}
$("folderBaru").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 const name=prompt("Nama folder baru:");if(!name)return;
 const clean=name.trim();if(!clean||clean.includes("/"))return alert("Nama folder tidak sah.");
 if(!await namaTersedia(folderAktif,clean))return alert("Nama sudah digunakan.");
 await simpanEntri({id:idBaru(),parent:folderAktif,name:clean,type:"folder",size:0,updated:Date.now()});await muatDaftar();
});
$("berkasBaru").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 const name=prompt("Nama berkas baru:","catatan_baru.txt");if(!name)return;
 const clean=name.trim();if(!clean||clean.includes("/"))return alert("Nama berkas tidak sah.");
 if(!await namaTersedia(folderAktif,clean))return alert("Nama sudah digunakan.");
 const blob=new Blob([""],{type:"text/plain"});
 await simpanEntri({id:idBaru(),parent:folderAktif,name:clean,type:"file",mime:"text/plain",size:0,blob,updated:Date.now()});await muatDaftar();
});
$("unggahFile").addEventListener("change",async event=>{
 if(!await wajibMasuk()){event.target.value="";return;}
 const files=Array.from(event.target.files||[]);
 for(const file of files){
  if(!await namaTersedia(folderAktif,file.name)){if(!confirm(file.name+" sudah ada. Tetap simpan dengan nama yang sama?"))continue}
  await simpanEntri({id:idBaru(),parent:folderAktif,name:file.name,type:"file",mime:file.type||"application/octet-stream",size:file.size,blob:file,updated:Date.now()});
 }
 event.target.value="";await muatDaftar();
});
async function bukaTerpilih(){
 if(!await wajibMasuk())return;
 const item=induk(terpilih);if(!item)return;
 if(item.type==="folder"){folderAktif=item.id;pilih(null);await muatDaftar();return}
 if(!item.blob)return alert("Isi berkas tidak ditemukan.");
 if((item.mime||"").startsWith("text/")||/\.(txt|md|json|js|css|html|xml|csv|svg|log|yml|yaml)$/i.test(item.name)){
  editorId=item.id;$("editorJudul").textContent="Sunting: "+item.name;$("editorIsi").value=await item.blob.text();$("editorPanel").hidden=false;$("editorPanel").scrollIntoView({behavior:"smooth",block:"start"});
 }else{
  const url=URL.createObjectURL(item.blob);window.open(url,"_blank","noopener");setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
}
$("bukaBerkas").addEventListener("click",bukaTerpilih);
$("tutupEditor").addEventListener("click",()=>{$("editorPanel").hidden=true;editorId=null});
$("simpanIsi").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 const item=induk(editorId);if(!item)return;
 const blob=new Blob([$("editorIsi").value],{type:item.mime||"text/plain;charset=utf-8"});
 item.blob=blob;item.size=blob.size;item.updated=Date.now();if(item.github)item.dirty=true;await simpanEntri(item);await muatDaftar();pesan("editorPesan","Perubahan tersimpan di perangkat.");
});
$("unduhBerkas").addEventListener("click",()=>{
 const item=induk(terpilih);if(!item||item.type!=="file")return;
 const url=URL.createObjectURL(item.blob);const a=document.createElement("a");a.href=url;a.download=item.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$("ubahNama").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 const item=induk(terpilih);if(!item)return;
 const name=prompt("Nama baru:",item.name);if(!name)return;
 const clean=name.trim();if(!clean||clean.includes("/")||!await namaTersedia(item.parent,clean,item.id))return alert("Nama tidak sah atau sudah digunakan.");
 item.name=clean;item.updated=Date.now();await simpanEntri(item);await muatDaftar();
});
$("pindahBerkas").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 const item=induk(terpilih);if(!item)return;
 const folders=entriCache.filter(x=>x.type==="folder"&&x.id!==item.id);
 const choices=["ROOT · Beranda",...folders.map(x=>x.id+" · "+x.name)];
 const answer=prompt("Masukkan ID folder tujuan, atau ROOT untuk beranda:\n"+choices.join("\n"),item.parent||"ROOT");
 if(answer===null)return;
 const target=answer==="ROOT"?"":answer.split(" · ")[0];
 if(target&&!folders.some(x=>x.id===target))return alert("Folder tujuan tidak ditemukan.");
 if(target===item.id)return alert("Tidak dapat memindahkan folder ke dalam dirinya sendiri.");
 let ancestor=induk(target);while(ancestor){if(ancestor.id===item.id)return alert("Tidak dapat memindahkan folder ke dalam turunannya.");ancestor=induk(ancestor.parent)}
 if(!await namaTersedia(target,item.name,item.id))return alert("Nama sudah ada di folder tujuan.");
 item.parent=target;item.updated=Date.now();await simpanEntri(item);folderAktif=target;await muatDaftar();
});
async function hapusPohon(id){
 const children=entriCache.filter(item=>item.parent===id);
 for(const child of children){if(child.type==="folder")await hapusPohon(child.id);await hapusEntri(child.id)}
}
$("hapusBerkas").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 const item=induk(terpilih);if(!item)return;
 if(!confirm("Hapus "+item.name+"? Tindakan ini tidak dapat dibatalkan."))return;
 if(item.type==="folder")await hapusPohon(item.id);
 await hapusEntri(item.id);terpilih=null;$("pilihanPanel").hidden=true;await muatDaftar();
});
function blobKeBase64(blob){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(",")[1]);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);
 });
}
$("eksporCadangan").addEventListener("click",async()=>{
 if(!await wajibMasuk())return;
 try{
  const all=await semuaEntri();const rows=[];
  for(const item of all)rows.push({id:item.id,parent:item.parent,name:item.name,type:item.type,mime:item.mime||"",size:item.size||0,updated:item.updated||Date.now(),data:item.blob?await blobKeBase64(item.blob):null});
  const backup={format:"PB_INTI_CADANGAN_1",created:new Date().toISOString(),entries:rows};
  const blob=new Blob([JSON.stringify(backup)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="PB_INTI_cadangan.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);pesan("cadanganPesan","Cadangan berhasil dibuat.");
 }catch(error){pesan("cadanganPesan","Gagal membuat cadangan: "+error.message)}
});
$("imporCadangan").addEventListener("change",async event=>{
 if(!await wajibMasuk()){event.target.value="";return;}
 const file=event.target.files[0];if(!file)return;
 try{
  const backup=JSON.parse(await file.text());if(backup.format!=="PB_INTI_CADANGAN_1"||!Array.isArray(backup.entries))throw new Error("Format cadangan tidak dikenal.");
  if(!confirm("Pulihkan "+backup.entries.length+" item? Item dengan ID sama akan diganti."))return;
  for(const row of backup.entries){
   const blob=row.data?await (await fetch("data:"+ (row.mime||"application/octet-stream")+";base64,"+row.data)).blob():null;
   await simpanEntri({id:row.id,parent:row.parent||"",name:row.name,type:row.type,mime:row.mime,size:row.size,updated:row.updated,blob});
  }
  await muatDaftar();pesan("cadanganPesan","Cadangan berhasil dipulihkan.");
 }catch(error){pesan("cadanganPesan","Gagal memulihkan: "+error.message)}
 finally{event.target.value=""}
});
mulai();

document.addEventListener("DOMContentLoaded",()=>{
 const salin=document.getElementById("salinKonteksChatGPT");
 if(salin)salin.addEventListener("click",async()=>{
  const area=document.getElementById("chatgptKonteks");
  try{await navigator.clipboard.writeText(area.value);document.getElementById("chatgptPesan").textContent="Konteks berhasil disalin. Tempelkan pada percakapan ChatGPT."}
  catch(error){area.select();document.getElementById("chatgptPesan").textContent="Pilih teks lalu salin secara manual."}
 });
});

window.PB_FILEMANAGER={
 muatDaftar,
 ambilPilihan:async()=>{
  const item=induk(terpilih);
  if(!item||item.type!=="file"||!item.blob)return null;
  return {name:item.name,content:await item.blob.text()};
 }
};

/* KENDALI NAVIGASI FILE MANAGER */
document.querySelectorAll('.navigasiDesktop [data-lokasi]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();modeLokasi=link.dataset.lokasi;folderAktif='';hasilCari='';$('cariBerkas').value='';
 document.querySelectorAll('.navigasiDesktop [data-lokasi]').forEach(item=>item.classList.toggle('navigasiAktif',item===link));
 $('pilihanPanel').hidden=true;terpilih=null;muatDaftar();
}));
document.querySelectorAll('.navigasiDesktop [data-tab-buka]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();const tab=link.dataset.tabBuka;
 document.querySelectorAll('.menuItem').forEach(item=>item.classList.toggle('aktif',item.dataset.tab===tab));
 ['terminal','berkas','pola','github','repositori','chatgpt','sistem','hosting'].forEach(name=>$(name+'Tab').hidden=name!==tab);
}));
$('folderKembali').addEventListener('click',()=>{if(posisiRiwayat>0){posisiRiwayat--;folderAktif=riwayatFolder[posisiRiwayat];modeLokasi='semua';muatDaftar()}});
$('folderMaju').addEventListener('click',()=>{if(posisiRiwayat<riwayatFolder.length-1){posisiRiwayat++;folderAktif=riwayatFolder[posisiRiwayat];modeLokasi='semua';muatDaftar()}});
$('folderNaik').addEventListener('click',()=>{const parent=induk(folderAktif);masukFolder(parent?parent.parent:'')});
$('tampilanDaftar').addEventListener('click',()=>{modeTampilan='daftar';$('tampilanDaftar').classList.add('terpilih');$('tampilanIkon').classList.remove('terpilih');renderDaftar()});
$('tampilanIkon').addEventListener('click',()=>{modeTampilan='ikon';$('tampilanIkon').classList.add('terpilih');$('tampilanDaftar').classList.remove('terpilih');renderDaftar()});
$('urutkanBerkas').addEventListener('click',()=>{urutNaik=!urutNaik;renderDaftar();$('urutkanBerkas').title=urutNaik?'Urutkan A sampai Z':'Urutkan Z sampai A'});
$('favoritBerkas').addEventListener('click',()=>{
 const item=induk(terpilih);if(!item)return;
 if(favoritIds.has(item.id)){favoritIds.delete(item.id);$('favoritBerkas').textContent='☆ Tambah favorit'}
 else{favoritIds.add(item.id);$('favoritBerkas').textContent='★ Hapus favorit'}
 localStorage.setItem('pb_berkas_favorit',JSON.stringify([...favoritIds]));renderDaftar();
});
