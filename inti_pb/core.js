/* PB Core frontend controller. No privileged network, filesystem, or server execution. */
(async function(){
"use strict";
const $=id=>document.getElementById(id);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let registry,routes;
function resolvePB(uri){
 if(typeof uri!=="string"||uri.length>1024)throw Error("Alamat kosong atau terlalu panjang");
 const u=new URL(uri);
 if(u.protocol!=="pb:")throw Error("Skema harus pb://");
 if(u.username||u.password||u.port)throw Error("Kredensial dan port tidak diperbolehkan");
 const key=u.hostname.toLowerCase(),entry=registry.protocol.namespaces[key];
 if(!entry||entry.enabled!==true)throw Error("Namespace PB tidak terdaftar");
 let target;
 if(entry.targetType==="internal"){target=new URL(entry.path,location.href)}
 else if(entry.targetType==="external"){target=new URL(entry.url)}
 else throw Error("Jenis tujuan belum didukung");
 if(entry.targetType==="internal"&&target.origin!==location.origin)throw Error("Rute internal lintas origin ditolak");
 return {protocol:"PB Protocol",brand:"Putih Biru PlanetBintang",namespace:key,target:target.href,description:entry.description};
}
function renderApps(){
 const term=$("search").value.toLowerCase(),cat=$("category").value;
 const items=registry.applications.filter(a=>(!cat||a.category===cat)&&(!term||(a.name+" "+a.description+" "+a.category).toLowerCase().includes(term)));
 $("apps").innerHTML=items.map(a=>'<article class="tile"><h3>'+safe(a.name)+'</h3><p>'+safe(a.description)+'</p><span class="tag">'+safe(a.category)+'</span><span class="tag">'+safe(a.status)+'</span><p><a class="link" href="'+safe(a.url)+'">BUKA APLIKASI</a></p></article>').join("")||'<p class="muted">Tidak ada aplikasi yang cocok.</p>';
}
function render(){
 $("appCount").textContent=registry.applications.length;
 $("serviceCount").textContent=registry.integrations.length;
 $("routeCount").textContent=Object.keys(registry.protocol.namespaces).length;
 const cats=[...new Set(registry.applications.map(a=>a.category))];
 $("category").innerHTML='<option value="">Semua kategori</option>'+cats.map(c=>'<option value="'+safe(c)+'">'+safe(c)+'</option>').join("");
 renderApps();
 $("services").innerHTML=registry.integrations.map(s=>'<article class="tile"><h3>'+safe(s.name)+'</h3><p>'+safe(s.description)+'</p><span class="tag">'+safe(s.protocol)+'</span><span class="tag">'+safe(s.mode)+'</span><p><a target="_blank" rel="noopener noreferrer" href="'+safe(s.url)+'">BUKA LAYANAN</a></p></article>').join("");
 $("storage").innerHTML=registry.storage.map(s=>'<article class="tile"><h3>'+safe(s.name)+'</h3><p>'+safe(s.description)+'</p><span class="tag">'+safe(s.status)+'</span></article>').join("");
 $("catalogStatus").textContent="Registry berhasil dimuat";
}
$("resolve").addEventListener("click",()=>{try{$("resolveOutput").textContent=JSON.stringify(resolvePB($("uri").value),null,2)}catch(e){$("resolveOutput").textContent="Tidak dapat di-resolve: "+e.message}});
$("search").addEventListener("input",renderApps);$("category").addEventListener("change",renderApps);
$("health").addEventListener("click",async()=>{const checks=[];for(const path of ["./registry.json","../routing/registry.json"]){try{const r=await fetch(path,{cache:"no-store"});checks.push({path,ok:r.ok,status:r.status})}catch(e){checks.push({path,ok:false,error:e.message})}}$("healthOutput").textContent=JSON.stringify({checkedAt:new Date().toISOString(),checks},null,2)});
try{const r=await fetch("./registry.json",{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);registry=await r.json();render();$("resolve").click()}catch(e){$("catalogStatus").textContent="Registry gagal dimuat";$("apps").textContent=e.message}
})();