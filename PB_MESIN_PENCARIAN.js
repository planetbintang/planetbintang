/* PB MESIN PENCARIAN √ · INDEKS, PEMERINGKATAN, DAN PENGAMBILAN DATA PUBLIK */
(()=>{"use strict";
const normal=(v)=>String(v??"").normalize("NFKD").replace(/[\\u0300-\\u036f]/g,"").toLocaleLowerCase("id-ID").trim();
const kata=(v)=>normal(v).split(/[^a-z0-9_.]+/).filter(Boolean);
const aman=(url)=>{try{return new URL(url).protocol==="https:"}catch{return false}};
function nilai(item){return [item.nama,item.deskripsi,item.kategori,item.repositori,item.cabang,item.sumber].map(normal).join(" ")}
function skor(item,query){
 const q=normal(query),token=kata(query),nama=normal(item.nama),uraian=normal(item.deskripsi),gabung=nilai(item);
 if(!q)return 0;
 let n=0;
 if(nama===q)n+=120;
 if(nama.startsWith(q))n+=55;
 if(nama.includes(q))n+=35;
 if(uraian.includes(q))n+=15;
 if(gabung.includes(q))n+=10;
 token.forEach(t=>{if(nama.includes(t))n+=18;else if(gabung.includes(t))n+=7});
 if(item.repositori)n+=8;
 if(item.sumber==="repositori")n+=5;
 return n;
}
function cariBerkas(daftar,query){
 const q=normal(query),token=kata(query);if(!q)return [];
 return (Array.isArray(daftar)?daftar:[]).map((item,urutan)=>{
  const nama=normal(item.name||item.nama),jalur=normal(item.path||item.jalur),jenis=normal(item.type||item.jenis),mime=normal(item.mime),repo=normal(item.githubRepo||item.repositori);
  const gabung=[nama,jalur,jenis,mime,repo].join(" ");
  let nilai=0;
  if(nama===q)nilai+=140;
  if(nama.startsWith(q))nilai+=70;
  if(nama.includes(q))nilai+=40;
  if(jalur.includes(q))nilai+=25;
  if(mime.includes(q)||jenis.includes(q)||repo.includes(q))nilai+=12;
  const cocok=token.every(t=>gabung.includes(t));
  if(cocok)nilai+=token.length*10;
  return {item,urutan,nilai,cocok};
 }).filter(x=>x.cocok&&x.nilai>0).sort((a,b)=>b.nilai-a.nilai||a.urutan-b.urutan).map(x=>x.item);
}
function cari(daftar,query,jenis="semua"){
 const q=normal(query);if(!q)return [];
 const unik=new Map();
 (Array.isArray(daftar)?daftar:[]).forEach(item=>{
  if(!item||!aman(item.url))return;
  const nilaiItem=nilai(item);
  const token=kata(q);
  const cocok=nilaiItem.includes(q)||token.some(t=>nilaiItem.includes(t));
  if(!cocok)return;
  const kunci=new URL(item.url).href.split("#")[0].replace(/\\/$/,"");
  const lama=unik.get(kunci);
  const nilaiSkor=skor(item,q);
  if(!lama||nilaiSkor>lama.skor)unik.set(kunci,{item,skor:nilaiSkor});
 });
 return [...unik.values()].sort((a,b)=>b.skor-a.skor).map(x=>x.item);
}
async function repositori(query){
 const url=new URL("https://api.github.com/search/repositories");
 url.searchParams.set("q",query+" user:planetbintang");
 url.searchParams.set("per_page","20");
 const r=await fetch(url.href,{headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});
 if(!r.ok)throw new Error("Indeks repositori GitHub tidak tersedia ("+r.status+")");
 const d=await r.json();
 return (d.items||[]).map(x=>({
  nama:x.full_name,
  url:x.html_url,
  deskripsi:x.description||"Repositori publik PlanetBintang.",
  kategori:"repositori",
  sumber:"repositori",
  repositori:x.full_name,
  cabang:x.default_branch,
  labelSumber:"GitHub · PlanetBintang"
 }));
}
window.PB_MESIN_PENCARIAN=Object.freeze({
 nama:"PB MESIN PENCARIAN",
 versi:"1.0.0",
 pemilik:"planetbintang",
 cari,
 cariBerkas,
 repositori,
 skor,
 normal,
 aman
});
})();