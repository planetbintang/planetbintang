/* PB Dynamic Button Engine · shared runtime */
(() => {
"use strict";
if (window.PBButtonEngine) return;
const operations=["Aktifkan","Nonaktifkan","Periksa","Buka","Muat ulang","Simpan status","Pulihkan","Kunci","Buka kunci","Sinkronkan","Hubungkan","Putuskan","Jalankan","Hentikan","Jeda","Lanjutkan","Validasi","Verifikasi","Pindai","Bersihkan","Arsipkan","Pulihkan arsip","Salin identitas","Tandai","Lepas tanda","Prioritaskan","Turunkan prioritas","Mulai","Akhiri","Uji","Konfigurasi","Terapkan","Batalkan","Ekspor","Impor","Unduh","Unggah","Tampilkan","Sembunyikan","Fokuskan","Perbarui","Segarkan","Bandingkan","Diagnostik","Pantau","Notifikasi","Izin akses","Cabut izin","Reset status","Lihat log"];
const targets=["Dashboard","Navigasi","Menu utama","Galeri","Perpustakaan","File Manager","Desktop","Browser","Terminal","Runtime","Kernel","Proses","Penyimpanan","Database","API","AI Chat","AI Models","AI Runtime","Cloud","Data Center","Server","Jaringan","Domain","DNS","Hosting","Keamanan","Autentikasi","Pengguna","Peran","Hak akses","Konfigurasi","Tema","Aksen","Bentuk tombol","Notifikasi","Aktivitas","Log sistem","Workflow","Integrasi","Orkestrator","Project Manager","Code Generator","Live Code","Editor","Preview","Pengujian","Deployment","Repository","Branch","Protokol PB"];
const routes={"Dashboard":"./","Galeri":"./galeri/","Perpustakaan":"./perpustakaan/","File Manager":"./rile/","Desktop":"./vmdesktopreic/","Browser":"./","Terminal":"./vmdesktopreic/","AI Chat":"./aicair/","AI Models":"./aicair/","Cloud":"./aircloud/","Data Center":"./aircloud/","Server":"./aircloud/","Domain":"./vendordomain/","DNS":"./vendordomain/","Hosting":"./hosting/","Keamanan":"./vendordomain/","Workflow":"./","Integrasi":"./protokolpb/","Live Code":"./livecode/","Editor":"./livecode/","Repository":"https://github.com/planetbintang/.L","Branch":"https://github.com/planetbintang/.L/tree/io","Protokol PB":"./protokolpb/"};
const registry=new Map();
for(let i=0;i<2500;i++){const id="PB-"+String(i+1).padStart(4,"0");registry.set(id,{id,operation:operations[Math.floor(i/50)],target:targets[i%50],active:false});}
const state=new Map();
function run(id,element){const command=registry.get(id);if(!command)throw new Error("Perintah PB tidak dikenal: "+id);const detail={id,operation:command.operation,target:command.target,element:element||null,at:new Date().toISOString()};const op=command.operation;
if(["Aktifkan","Mulai","Jalankan","Hubungkan","Buka kunci","Lanjutkan","Terapkan"].includes(op))state.set(id,true);
else if(["Nonaktifkan","Hentikan","Putuskan","Kunci","Jeda","Akhiri","Cabut izin","Reset status"].includes(op))state.set(id,false);
else if(op==="Salin identitas"&&navigator.clipboard?.writeText)navigator.clipboard.writeText(id).catch(()=>{});
else if((op==="Buka"||op==="Tampilkan")&&routes[command.target]){const url=routes[command.target];if(/^https:\/\//.test(url))window.open(url,"_blank","noopener,noreferrer");else location.href=url;}
else if(op==="Muat ulang"||op==="Segarkan")location.reload();
else if(op==="Fokuskan"){const search=document.querySelector('input[type="search"],input[placeholder*="Cari"],input[aria-label*="Cari"]');if(search)search.focus();}
document.dispatchEvent(new CustomEvent("pb:button-action",{detail:{...detail,active:state.get(id)===true}}));
if(element){element.setAttribute("aria-pressed",String(state.get(id)===true));element.dataset.pbState=state.get(id)===true?"active":"idle";}
return detail;}
const api=Object.freeze({version:"1.0.0",total:registry.size,registry,run,getState:id=>state.get(id)===true,attach(root=document){root.querySelectorAll("[data-pb-command]").forEach(el=>{if(el.dataset.pbBound==="true")return;el.dataset.pbBound="true";el.addEventListener("click",()=>{try{run(el.dataset.pbCommand,el);}catch(error){console.error("[PB-DBE]",error);}});});}});
window.PBButtonEngine=api;
const css=document.createElement("style");css.textContent='[data-pb-command]{border:1px solid #0981d1;border-radius:0;background:#fff;color:#075a98;cursor:pointer}[data-pb-command]:hover{background:#eaf5fc}[data-pb-command]:focus-visible{outline:3px solid #78bce8;outline-offset:3px}[data-pb-command][aria-pressed="true"]{background:#dceffa;border-color:#075a98}#pb-dbe-launch{position:fixed;right:14px;bottom:14px;z-index:99990;min-height:42px;padding:9px 13px;border:1px solid #fff;border-radius:0;background:#0981d1;color:#fff;font:700 12px system-ui;box-shadow:0 3px 12px #163b5a55;cursor:pointer}';document.head.append(css);
if(!document.getElementById("pb-dbe-launch")){const b=document.createElement("button");b.id="pb-dbe-launch";b.type="button";b.textContent="PB BUTTON ENGINE";b.setAttribute("aria-label","Buka PB Dynamic Button Engine");b.addEventListener("click",()=>{location.href=new URL("./protokolpb/interface/buttonengine/",document.baseURI).href;});document.body.append(b);}
api.attach();
new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)api.attach(node);}))).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("DOMContentLoaded",()=>api.attach(),{once:true});
})();