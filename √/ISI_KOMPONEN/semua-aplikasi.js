/* Katalog Semua Aplikasi √OS — dibangun dari inventaris branch io. */
const ROOT="./";
const API="https://github.com/planetbintang/planetbintang.putihbiru";
const css=`
.sqrt-catalog{margin-top:22px;padding-top:18px;border-top:1px solid #dce8f7}
.sqrt-catalog-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.sqrt-catalog-head h3{margin:0;color:#173f76;font-size:16px}
.sqrt-catalog-count{font-size:10px;color:#71839a;background:#edf4ff;padding:6px 9px;border-radius:30px}
.sqrt-catalog-search{width:100%;padding:11px 13px;border:1px solid #d8e5f7;border-radius:11px;background:white;font:inherit;font-size:12px;margin:0 0 13px;color:#18375d}
.sqrt-catalog-search:focus{outline:2px solid #9bc4ff;border-color:#1769e0}
.sqrt-catalog-section{margin:17px 0 9px;font-size:12px;font-weight:850;color:#456489;letter-spacing:.04em}
.sqrt-catalog-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:9px}
.sqrt-catalog-card{display:flex;flex-direction:column;gap:7px;min-height:112px;padding:13px;border:1px solid #dce7f6;border-radius:13px;background:linear-gradient(145deg,#fff,#f7faff);color:#1e3d63;text-decoration:none;transition:transform .16s,border-color .16s,box-shadow .16s}
.sqrt-catalog-card:hover{transform:translateY(-2px);border-color:#9fc5f7;box-shadow:0 8px 20px #174b9414}
.sqrt-catalog-card b{font-size:12px;color:#1556ad}
.sqrt-catalog-card span{font-size:11px;line-height:1.5;color:#667b96}
.sqrt-catalog-card small{margin-top:auto;font-size:10px;font-weight:800;color:#1769e0}
.sqrt-catalog-empty{padding:18px;border:1px dashed #b9cde8;border-radius:12px;color:#6a7e99;font-size:12px}
@media(max-width:650px){.sqrt-catalog-grid{grid-template-columns:1fr 1fr}.sqrt-catalog-card{min-height:125px;padding:11px}}
@media(max-width:390px){.sqrt-catalog-grid{grid-template-columns:1fr}}
`;
let manifestPromise;
function loadManifest(){if(!manifestPromise)manifestPromise=fetch("./√/ISI_KOMPONEN/katalog-aplikasi.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("Katalog tidak dapat dimuat ("+r.status+")");return r.json();});return manifestPromise;}
function github(path,kind){return API+"/"+(kind==="folder"?"tree":"blob")+"/io/"+path.split("/").map(encodeURIComponent).join("/");}
function card(title,description,url,action){const a=document.createElement("a");a.className="sqrt-catalog-card";a.href=url;a.target="_blank";a.rel="noopener noreferrer";const b=document.createElement("b"),s=document.createElement("span"),sm=document.createElement("small");b.textContent=title;s.textContent=description;sm.textContent=action+" ↗";a.append(b,s,sm);return a;}
async function mount(host){if(!host||host.dataset.sqrtCatalogMounted==="true")return;host.dataset.sqrtCatalogMounted="true";const root=document.createElement("section");root.className="sqrt-catalog";const styleId="sqrt-catalog-style";if(!document.getElementById(styleId)){const st=document.createElement("style");st.id=styleId;st.textContent=css;document.head.append(st);}root.innerHTML='<div class="sqrt-catalog-head"><h3>Ekosistem Sistem √OS</h3><span class="sqrt-catalog-count">Memuat inventaris…</span></div><input class="sqrt-catalog-search" type="search" placeholder="Cari aplikasi, sistem, modul, atau kategori…" aria-label="Cari katalog aplikasi"><div class="sqrt-catalog-modules"></div><div class="sqrt-catalog-categories"></div>';host.append(root);const count=root.querySelector(".sqrt-catalog-count"),input=root.querySelector("input"),mods=root.querySelector(".sqrt-catalog-modules"),cats=root.querySelector(".sqrt-catalog-categories");try{const data=await loadManifest();const draw=()=>{const q=input.value.trim().toLocaleLowerCase("id");mods.replaceChildren();cats.replaceChildren();const visibleModules=data.modules.filter(x=>(x.name+" "+x.group+" "+x.description+" "+x.path).toLocaleLowerCase("id").includes(q));const visibleCats=data.categories.filter(x=>(x.name+" "+x.path).toLocaleLowerCase("id").includes(q));count.textContent=visibleModules.length+" modul · "+visibleCats.length+" kategori";const mh=document.createElement("div");mh.className="sqrt-catalog-section";mh.textContent="APLIKASI DAN MODUL SISTEM";mods.append(mh);const mg=document.createElement("div");mg.className="sqrt-catalog-grid";visibleModules.forEach(x=>mg.append(card(x.name,x.description,x.launch||github(x.path,"file"),x.launch?"Buka aplikasi":"Lihat sumber modul")));if(!visibleModules.length)mg.innerHTML='<div class="sqrt-catalog-empty">Tidak ada modul yang cocok.</div>';mods.append(mg);const ch=document.createElement("div");ch.className="sqrt-catalog-section";ch.textContent="KATEGORI KOMPONEN UI/UX";cats.append(ch);const cg=document.createElement("div");cg.className="sqrt-catalog-grid";visibleCats.forEach(x=>cg.append(card(x.name,"Folder komponen dan file spesifikasi yang tersimpan di repository.",github(x.path,"folder"),"Jelajahi folder")));if(!visibleCats.length)cg.innerHTML='<div class="sqrt-catalog-empty">Tidak ada kategori yang cocok.</div>';cats.append(cg);};input.addEventListener("input",draw);draw();}catch(error){count.textContent="Katalog belum tersedia";mods.innerHTML='<div class="sqrt-catalog-empty">'+String(error.message)+" · Periksa koneksi lalu muat ulang aplikasi.</div>";}}
window.SqrtAllApps={mount};
