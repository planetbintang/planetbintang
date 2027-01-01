<?php
// RILEMANAJER: penjelajah repositori GitHub PlanetBintang.
// Tidak menyimpan token GitHub di server atau di berkas.
?><!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>RILEMANAJER — PlanetBintang</title>
<style>
:root{color-scheme:dark;--biru:#0981D1;--latar:#081421;--panel:#102337;--garis:#24445f;--teks:#eef7ff;--redup:#9fb5c8}
*{box-sizing:border-box}body{margin:0;background:linear-gradient(135deg,#07111d,#102b42);color:var(--teks);font:14px system-ui,Arial,sans-serif}
header{padding:18px 22px;border-bottom:1px solid var(--garis);background:#0b1a29;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
h1{font-size:20px;margin:0}p{color:var(--redup);margin:5px 0}
main{display:grid;grid-template-columns:minmax(250px,330px) 1fr;gap:14px;padding:14px;min-height:calc(100vh - 76px)}
.panel{background:var(--panel);border:1px solid var(--garis);border-radius:10px;min-width:0;overflow:hidden}
.toolbar{padding:12px;border-bottom:1px solid var(--garis);display:grid;gap:8px}
input,button{font:inherit;border:1px solid #355a78;border-radius:6px;padding:10px;background:#091a2a;color:var(--teks);min-width:0}
button{cursor:pointer;background:#075f9b;border-color:#0981D1}button:hover{background:#0878bd}
.repo-list{max-height:calc(100vh - 230px);overflow:auto}.repo{display:block;width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid #203c53;border-radius:0;padding:11px 13px}
.repo.active,.repo:hover{background:#123b59}.repo small{display:block;color:var(--redup);margin-top:3px}
.content{padding:14px;min-width:0}.crumb{color:#8fcfff;overflow-wrap:anywhere}.file-list{max-height:48vh;overflow:auto;margin-top:12px;border:1px solid var(--garis);border-radius:8px}
.file{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid #203c53;border-radius:0}
.file:hover{background:#123b59}.file small{color:var(--redup);margin-left:auto}
pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:55vh;overflow:auto;background:#07111d;border:1px solid var(--garis);padding:14px;border-radius:8px}
.status{padding:10px 12px;color:#b9d6eb}.muted{color:var(--redup)}.row{display:flex;gap:8px;flex-wrap:wrap}
@media(max-width:760px){main{grid-template-columns:1fr}.repo-list{max-height:34vh}.content{min-height:45vh}}
</style></head>
<body>
<header><div><h1>📁 RILEMANAJER</h1><p>Pusat akses repositori dan isi berkas PlanetBintang</p></div><div class="row"><span id="total" class="muted">Memuat indeks…</span><button id="refresh">Muat ulang</button></div></header>
<main>
<section class="panel">
 <div class="toolbar">
  <input id="filter" placeholder="Cari nama repositori…">
  <input id="token" type="password" autocomplete="off" placeholder="Token GitHub (opsional, untuk repositori privat)">
  <small class="muted">Token hanya digunakan di memori halaman ini. Gunakan token dengan izin baca isi repositori; jangan bagikan token.</small>
  <button id="connect">Terapkan akses dan muat ulang</button>
 </div>
 <div id="repos" class="repo-list"><div class="status">Mengambil daftar repositori…</div></div>
</section>
<section class="panel content">
 <div id="heading"><h2>Isi Repositori</h2><p>Pilih repositori di sebelah kiri untuk membuka daftar folder dan berkas.</p></div>
 <div id="status" class="status">Siap.</div>
 <div id="files" class="file-list"></div>
 <div id="viewer"></div>
</section>
</main>
<script>
(()=> {
 const owner='planetbintang', manifestUrl='repositori.json';
 let all=[], selected=null, token='';
 const $=id=>document.getElementById(id);
 const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const headers=()=>token?{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'}:{Accept:'application/vnd.github+json'};
 async function api(url){const r=await fetch(url,{headers:headers()});if(!r.ok){let m='HTTP '+r.status;if(r.status===401||r.status===403)m+=' — akses ditolak atau token tidak memiliki izin.';if(r.status===404)m+=' — repositori/berkas tidak ditemukan atau tidak dapat diakses.';throw Error(m)}return r.json()}
 function say(t){$('status').textContent=t}
 async function init(){try{const r=await fetch(manifestUrl,{cache:'no-store'});if(!r.ok)throw Error('Indeks repositori tidak dapat dibaca.');const d=await r.json();all=d.repositori||[];$('total').textContent=all.length+' repositori terindeks';renderRepos();say('Indeks dimuat. Pilih repositori untuk membaca isi.')}catch(e){say(e.message)}}
 function renderRepos(){const q=$('filter').value.toLowerCase();const items=all.filter(x=>(x.nama+' '+x.penuh).toLowerCase().includes(q));$('repos').innerHTML=items.map(x=>'<button class="repo '+(selected?.penuh===x.penuh?'active':'')+'" data-name="'+safe(x.penuh)+'"><b>'+safe(x.nama)+'</b><small>'+safe(x.cabang)+' · '+safe(x.visibilitas)+'</small></button>').join('')||'<div class="status">Repositori tidak ditemukan.</div>';document.querySelectorAll('.repo').forEach(b=>b.addEventListener('click',()=>openRepo(b.dataset.name)))}
 async function openRepo(full){selected=all.find(x=>x.penuh===full);renderRepos();$('heading').innerHTML='<h2>'+safe(full)+'</h2><p class="crumb">Cabang utama: '+safe(selected.cabang)+' · <a style="color:#8fcfff" href="'+safe(selected.url)+'" target="_blank" rel="noopener">Buka di GitHub</a></p>';$('files').innerHTML='';$('viewer').innerHTML='';say('Mengambil seluruh daftar berkas…');try{const d=await api('https://api.github.com/repos/'+full+'/git/trees/'+encodeURIComponent(selected.cabang)+'?recursive=1');if(d.truncated)say('Daftar pohon dipotong oleh GitHub. Menampilkan berkas yang diterima.');else say((d.tree||[]).length+' entri dimuat. Klik berkas untuk membaca isinya.');const tree=(d.tree||[]).filter(x=>x.type==='blob');$('files').innerHTML=tree.map(f=>'<button class="file" data-path="'+safe(f.path)+'">📄 '+safe(f.path)+'<small>'+Number(f.size||0).toLocaleString('id-ID')+' bita</small></button>').join('')||'<div class="status">Tidak ada berkas yang dapat ditampilkan.</div>';document.querySelectorAll('.file').forEach(b=>b.addEventListener('click',()=>openFile(b.dataset.path)));}catch(e){say(e.message+' Repositori privat memerlukan token dengan izin Contents: read.');}}
 async function openFile(path){$('viewer').innerHTML='';say('Membaca '+path+'…');try{const d=await api('https://api.github.com/repos/'+selected.penuh+'/contents/'+path.split('/').map(encodeURIComponent).join('/')+'?ref='+encodeURIComponent(selected.cabang));if(Array.isArray(d)||!d.content)throw Error('Berkas ini bukan teks biasa atau terlalu besar untuk pratinjau.');const raw=atob(d.content.replace(/\n/g,''));const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));const content=new TextDecoder('utf-8').decode(bytes);$('viewer').innerHTML='<h3>'+safe(path)+'</h3><pre></pre>';$('viewer').querySelector('pre').textContent=content;say('Isi berkas berhasil dimuat.');}catch(e){say('Gagal membuka berkas: '+e.message)}}
 $('filter').addEventListener('input',renderRepos);$('connect').addEventListener('click',()=>{token=$('token').value.trim();if(token)say('Akses token diterapkan pada sesi halaman ini.');else say('Mode tanpa token: hanya repositori publik yang dapat dibaca.');if(selected)openRepo(selected.penuh)});$('refresh').addEventListener('click',init);init();
})();
</script></body></html>