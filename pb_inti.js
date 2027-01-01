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
async function buatAkun(password){
 const salt=acak(16);
 const hash=await turunanKunci(password,salt);
 localStorage.setItem("pb_inti_akun",JSON.stringify({identitas:"PBPEMILIK",salt:keHex(salt),hash}));
 localStorage.setItem("pb_inti_sesi","aktif");
}
async function cocokAkun(password){
 const akun=await bacaAkun();
 if(!akun)return false;
 const salt=Uint8Array.from(akun.salt.match(/.{2}/g),x=>parseInt(x,16));
 const hash=await turunanKunci(password,salt);
 return hash===akun.hash;
}
function tampilkan(mode){
 $("setupPanel").hidden=mode!=="setup";
 $("loginPanel").hidden=mode!=="login";
 $("appPanel").hidden=mode!=="app";
 $("statusText").textContent=mode==="app"?"Pemilik aktif · lokal":mode==="setup"?"Aktivasi lokal":"Menunggu masuk";
}
async function mulai(){
 try{
  db=await bukaBasisData();
  const akun=await bacaAkun();
  if(!akun){tampilkan("setup");return}
  if(sessionStorage.getItem("pb_inti_sesi")==="aktif"){tampilkan("app");await muatDaftar();return}
  tampilkan("login");
 }catch(error){alert("Penyimpanan browser tidak dapat dibuka: "+error.message)}
}
$("setupForm").addEventListener("submit",async event=>{
 event.preventDefault();
 const a=$("setupPass").value,b=$("setupPass2").value;
 if(a.length<8)return pesan("setupPesan","Kata sandi minimal 8 karakter.");
 if(a!==b)return pesan("setupPesan","Kata sandi tidak sama.");
 try{await buatAkun(a);sessionStorage.setItem("pb_inti_sesi","aktif");$("setupPass").value="";$("setupPass2").value="";tampilkan("app");await muatDaftar()}catch(error){pesan("setupPesan",error.message)}
});
$("loginForm").addEventListener("submit",async event=>{
 event.preventDefault();
 if($("identitas").value.trim()!=="PBPEMILIK")return pesan("loginPesan","Identitas pemilik tidak sah.");
 if(!await cocokAkun($("kataSandi").value))return pesan("loginPesan","Kata sandi salah.");
 sessionStorage.setItem("pb_inti_sesi","aktif");$("kataSandi").value="";pesan("loginPesan","");tampilkan("app");await muatDaftar();
});
$("keluarBtn").addEventListener("click",()=>{sessionStorage.removeItem("pb_inti_sesi");folderAktif=ROOT;terpilih=null;tampilkan("login")});
document.querySelectorAll(".menuItem").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll(".menuItem").forEach(item=>item.classList.toggle("aktif",item===button));
 ["terminal","berkas","pola","github","sistem"].forEach(tab=>$(tab+"Tab").hidden=tab!==button.dataset.tab);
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
 const root=document.createElement("button");root.textContent="⌂ Beranda";root.addEventListener("click",()=>{folderAktif=ROOT;muatDaftar()});nav.append(root);
 jalurFolder(folderAktif).forEach(item=>{
  const sep=document.createElement("span");sep.textContent="›";nav.append(sep);
  const button=document.createElement("button");button.textContent=item.name;button.addEventListener("click",()=>{folderAktif=item.id;muatDaftar()});nav.append(button);
 });
}
function pilih(item){
 terpilih=item?.id||null;
 $("pilihanPanel").hidden=!item;
 if(item)$("pilihanNama").textContent=(item.type==="folder"?"Folder: ":"Berkas: ")+item.name;
 renderDaftar();
}
function renderDaftar(){
 const list=$("daftarBerkas");list.replaceChildren();
 const items=hasilCari?entriCache.filter(item=>item.name.toLowerCase().includes(hasilCari)):turunan(folderAktif);
 items.sort((a,b)=>a.type===b.type?a.name.localeCompare(b.name):a.type==="folder"?-1:1);
 $("jumlahBerkas").textContent=items.length+" item";
 if(!items.length){const p=document.createElement("p");p.className="redup";p.textContent=hasilCari?"Tidak ada hasil pencarian.":"Folder ini masih kosong.";list.append(p);return}
 items.forEach(item=>{
  const row=document.createElement("div");row.className="item"+(terpilih===item.id?" itemTerpilih":"");
  const name=document.createElement("div");name.className="namaItem";
  const icon=document.createElement("span");icon.className="jenisIkon";icon.textContent=item.type==="folder"?"▰":"▤";
  const title=document.createElement("span");title.textContent=item.name;name.append(icon,title);
  const size=document.createElement("span");size.className="ukuran";size.textContent=item.type==="folder"?"Folder":ukuran(item.size||0);
  const button=document.createElement("button");button.className="tombol";button.textContent=item.type==="folder"?"Buka":"Pilih";
  button.addEventListener("click",()=>{if(item.type==="folder"&&!hasilCari){folderAktif=item.id;terpilih=null;muatDaftar()}else pilih(item)});
  row.addEventListener("click",event=>{if(event.target===row||event.target===name||event.target===title)pilih(item)});
  row.append(name,size,button);list.append(row);
 });
}
async function muatDaftar(){
 entriCache=await semuaEntri();buatJejak();renderDaftar();
 if(terpilih){const item=induk(terpilih);if(item){$("pilihanPanel").hidden=false;$("pilihanNama").textContent=item.name}else pilih(null)}
}
$("cariBerkas").addEventListener("input",event=>{hasilCari=event.target.value.trim().toLowerCase();renderDaftar()});
async function namaTersedia(parent,name,abaikan){
 return !entriCache.some(item=>item.parent===parent&&item.name.toLowerCase()===name.toLowerCase()&&item.id!==abaikan);
}
$("folderBaru").addEventListener("click",async()=>{
 const name=prompt("Nama folder baru:");if(!name)return;
 const clean=name.trim();if(!clean||clean.includes("/"))return alert("Nama folder tidak sah.");
 if(!await namaTersedia(folderAktif,clean))return alert("Nama sudah digunakan.");
 await simpanEntri({id:idBaru(),parent:folderAktif,name:clean,type:"folder",size:0,updated:Date.now()});await muatDaftar();
});
$("berkasBaru").addEventListener("click",async()=>{
 const name=prompt("Nama berkas baru:","catatan_baru.txt");if(!name)return;
 const clean=name.trim();if(!clean||clean.includes("/"))return alert("Nama berkas tidak sah.");
 if(!await namaTersedia(folderAktif,clean))return alert("Nama sudah digunakan.");
 const blob=new Blob([""],{type:"text/plain"});
 await simpanEntri({id:idBaru(),parent:folderAktif,name:clean,type:"file",mime:"text/plain",size:0,blob,updated:Date.now()});await muatDaftar();
});
$("unggahFile").addEventListener("change",async event=>{
 const files=Array.from(event.target.files||[]);
 for(const file of files){
  if(!await namaTersedia(folderAktif,file.name)){if(!confirm(file.name+" sudah ada. Tetap simpan dengan nama yang sama?"))continue}
  await simpanEntri({id:idBaru(),parent:folderAktif,name:file.name,type:"file",mime:file.type||"application/octet-stream",size:file.size,blob:file,updated:Date.now()});
 }
 event.target.value="";await muatDaftar();
});
async function bukaTerpilih(){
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
 const item=induk(editorId);if(!item)return;
 const blob=new Blob([$("editorIsi").value],{type:item.mime||"text/plain;charset=utf-8"});
 item.blob=blob;item.size=blob.size;item.updated=Date.now();await simpanEntri(item);await muatDaftar();pesan("editorPesan","Perubahan tersimpan di perangkat.");
});
$("unduhBerkas").addEventListener("click",()=>{
 const item=induk(terpilih);if(!item||item.type!=="file")return;
 const url=URL.createObjectURL(item.blob);const a=document.createElement("a");a.href=url;a.download=item.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$("ubahNama").addEventListener("click",async()=>{
 const item=induk(terpilih);if(!item)return;
 const name=prompt("Nama baru:",item.name);if(!name)return;
 const clean=name.trim();if(!clean||clean.includes("/")||!await namaTersedia(item.parent,clean,item.id))return alert("Nama tidak sah atau sudah digunakan.");
 item.name=clean;item.updated=Date.now();await simpanEntri(item);await muatDaftar();
});
$("pindahBerkas").addEventListener("click",async()=>{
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
 try{
  const all=await semuaEntri();const rows=[];
  for(const item of all)rows.push({id:item.id,parent:item.parent,name:item.name,type:item.type,mime:item.mime||"",size:item.size||0,updated:item.updated||Date.now(),data:item.blob?await blobKeBase64(item.blob):null});
  const backup={format:"PB_INTI_CADANGAN_1",created:new Date().toISOString(),entries:rows};
  const blob=new Blob([JSON.stringify(backup)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="PB_INTI_cadangan.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);pesan("cadanganPesan","Cadangan berhasil dibuat.");
 }catch(error){pesan("cadanganPesan","Gagal membuat cadangan: "+error.message)}
});
$("imporCadangan").addEventListener("change",async event=>{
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
