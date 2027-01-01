"use strict";
(()=>{
 const DB="pb_inti_penyimpanan",STORE="entri",VERSION=1;
 const $=id=>document.getElementById(id);
 let token="",repositori=[];
function perluMasuk(){
 if(sessionStorage.getItem("pb_inti_sesi")==="aktif")return true;
 const tombol=document.getElementById("tombolMasuk");
 if(tombol)tombol.click();
 status("Masuk terlebih dahulu untuk mengimpor repositori atau mengirim perubahan.");
 return false;
}

 const status=teks=>{const el=$("repoPesan");if(el)el.textContent=teks};
 const bukaDB=()=>new Promise((resolve,reject)=>{
  const r=indexedDB.open(DB,VERSION);
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
 });
 const simpan=async rows=>{
  const db=await bukaDB();
  await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,"readwrite"),s=tx.objectStore(STORE);
   rows.forEach(row=>s.put(row));tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
  });db.close();
 };
 const semua=async()=>{
  const db=await bukaDB();
  const rows=await new Promise((resolve,reject)=>{
   const r=db.transaction(STORE).objectStore(STORE).getAll();
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
  });db.close();return rows;
 };
 const api=async(url,options={})=>{
  const response=await fetch("https://api.github.com"+url,{
   ...options,headers:{
    Accept:"application/vnd.github+json",
    Authorization:"Bearer "+token,
    "X-GitHub-Api-Version":"2022-11-28",
    ...(options.body?{"Content-Type":"application/json"}:{}),
    ...(options.headers||{})
   }
  });
  const body=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(body.message||("GitHub HTTP "+response.status));
  return body;
 };
 const bytesBlob=base64=>{
  const raw=atob(base64.replace(/\s/g,"")),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return new Blob([bytes]);
 };
 const toBase64=async blob=>{
  const bytes=new Uint8Array(await blob.arrayBuffer());let binary="";
  for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
  return btoa(binary);
 };
 const identitas=(repo,path)=>"ghfile:"+repo+":"+path;
 async function ambilRepositori(){
  if(!perluMasuk())return;
  token=$("githubToken").value.trim();
  if(!token)return status("Masukkan token GitHub dengan izin Contents: Read and write serta Metadata: Read.");
  sessionStorage.setItem("pb_github_token_sesi",token);
  try{
   let page=1,all=[];
   while(true){
    const batch=await api("/user/repos?per_page=100&page="+page+"&sort=updated&affiliation=owner,collaborator,organization_member");
    all.push(...batch.filter(repo=>repo.owner&&repo.owner.login==="planetbintang"));if(batch.length<100)break;page++;
   }
   repositori=all;
   const list=$("daftarRepositori");list.replaceChildren();
   all.forEach(repo=>{
    const row=document.createElement("div");row.className="repoBaris";
    const title=document.createElement("b");title.textContent=repo.full_name;
    const meta=document.createElement("small");meta.textContent=(repo.private?"Privat":"Publik")+" · cabang "+repo.default_branch;
    const link=document.createElement("a");link.href=repo.html_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="GitHub ↗";
    row.append(title,meta,link);list.append(row);
   });
   $("repoJumlah").textContent=all.length+" repositori";
   status("Terhubung sebagai "+(await api("/user")).login+". "+all.length+" repositori milik planetbintang ditemukan. Daftar privat dan publik disertakan; isi lengkap diimpor saat tombol impor digunakan. Token hanya disimpan pada sesi browser.");
  }catch(error){status("Gagal menghubungkan: "+error.message);}
 }
 async function imporSatu(repo){
  const branch=repo.default_branch;
  const tree=await api("/repos/"+repo.full_name+"/git/trees/"+encodeURIComponent(branch)+"?recursive=1");
  if(tree.truncated)throw new Error(repo.full_name+": daftar berkas terpotong oleh GitHub.");
  const rows=[],rootId="ghrepo:"+repo.full_name;
  rows.push({id:rootId,parent:"",name:repo.name,type:"folder",size:0,updated:Date.now(),githubRepo:repo.full_name,githubBranch:branch});
  const folders=new Map([["",rootId]]);
  const files=tree.tree.filter(item=>item.type==="blob");
  for(let i=0;i<files.length;i++){
   const file=files[i],parts=file.path.split("/"),name=parts.pop();
   let parentPath="",parentId=rootId;
   for(const part of parts){
    parentPath=parentPath?parentPath+"/"+part:part;
    if(!folders.has(parentPath)){
     const id="ghdir:"+repo.full_name+":"+parentPath;
     rows.push({id,parent:parentId,name:part,type:"folder",size:0,updated:Date.now(),githubRepo:repo.full_name,githubBranch:branch,githubPath:parentPath});
     folders.set(parentPath,id);
    }
    parentId=folders.get(parentPath);
   }
   const blobData=await api("/repos/"+repo.full_name+"/git/blobs/"+file.sha);
   if(blobData.encoding!=="base64")throw new Error("Format blob tidak didukung: "+file.path);
   const blob=bytesBlob(blobData.content);
   rows.push({
    id:identitas(repo.full_name,file.path),parent:parentId,name,type:"file",
    mime:"application/octet-stream",size:blob.size,blob,updated:Date.now(),
    github:{repo:repo.full_name,branch,path:file.path,sha:file.sha},dirty:false
   });
   if(i%20===0)status("Mengimpor "+repo.full_name+" · "+(i+1)+"/"+files.length+" berkas");
  }
  await simpan(rows);return files.length;
 }
 async function imporSemua(){
  if(!perluMasuk())return;
  if(!token)token=sessionStorage.getItem("pb_github_token_sesi")||"";
  if(!token)return status("Hubungkan GitHub terlebih dahulu.");
  if(!repositori.length)return status("Muat daftar repositori terlebih dahulu.");
  if(!confirm("Salin "+repositori.length+" repositori ke penyimpanan lokal browser? Repositori besar dapat memerlukan waktu dan ruang penyimpanan."))return;
  let ok=0,fail=0,total=0;
  for(const repo of repositori){
   try{total+=await imporSatu(repo);ok++;}
   catch(error){fail++;status("Lewati "+repo.full_name+": "+error.message);}
  }
  if(window.PB_FILEMANAGER)await window.PB_FILEMANAGER.muatDaftar();
  status("Impor selesai: "+ok+" repositori, "+total+" berkas. Gagal: "+fail+". Data tersimpan di perangkat ini.");
 }
 async function sinkronkan(){
  if(!perluMasuk())return;
  if(!token)token=sessionStorage.getItem("pb_github_token_sesi")||"";
  if(!token)return status("Hubungkan GitHub terlebih dahulu.");
  const rows=await semua(),dirty=rows.filter(x=>x.type==="file"&&x.github&&x.dirty&&x.blob);
  if(!dirty.length)return status("Tidak ada perubahan lokal yang menunggu dikirim.");
  if(!confirm("Kirim "+dirty.length+" berkas yang berubah ke repositori GitHub?"))return;
  let ok=0,fail=0;
  for(const item of dirty){
   try{
    const gh=item.github,content=await toBase64(item.blob);
    const result=await api("/repos/"+gh.repo+"/contents/"+gh.path.split("/").map(encodeURIComponent).join("/"),{
     method:"PUT",body:JSON.stringify({
      message:"Perbarui berkas melalui PB File Manager √",
      content,sha:gh.sha,branch:gh.branch
     })
    });
    item.github.sha=result.content.sha;item.dirty=false;item.updated=Date.now();await simpan([item]);ok++;
   }catch(error){fail++;status("Gagal mengirim "+item.name+": "+error.message);}
  }
  status("Sinkronisasi selesai: "+ok+" berhasil, "+fail+" gagal. Perubahan yang gagal tetap tersimpan lokal.");
 }
 function hubungkan(){
  const ambil=$("ambilBerkasChatGPT");
  if(ambil)ambil.addEventListener("click",async()=>{
   const hasil=window.PB_FILEMANAGER?await window.PB_FILEMANAGER.ambilPilihan():null;
   if(!hasil){$("chatgptPesan").textContent="Pilih berkas teks di File Manager terlebih dahulu.";return;}
   const area=$("chatgptKonteks");
   area.value=area.value+"\n\nBerkas terpilih: "+hasil.name+"\n\n"+hasil.content;
   $("chatgptPesan").textContent="Isi berkas ditambahkan ke konteks ChatGPT. Periksa sebelum menyalin.";
  });
  const saved=sessionStorage.getItem("pb_github_token_sesi");
  if(saved)$("githubToken").value=saved;
  $("hubungkanGitHub").addEventListener("click",ambilRepositori);
  $("imporSemuaRepositori").addEventListener("click",imporSemua);
  $("kirimPerubahanGitHub").addEventListener("click",sinkronkan);
  $("hapusTokenGitHub").addEventListener("click",()=>{
   sessionStorage.removeItem("pb_github_token_sesi");$("githubToken").value="";token="";
   status("Token sesi dihapus dari browser ini.");
  });
 }
 document.addEventListener("DOMContentLoaded",hubungkan);
 window.PB_REPOSITORI={muat:ambilRepositori,impor:imporSemua,sinkronkan};
})();