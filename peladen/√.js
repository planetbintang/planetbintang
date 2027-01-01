(()=>{'use strict';
if(document.getElementById('pb-os-shell'))return;
const groups=[
{group:'PUSAT SISTEM',items:[
['apps','Pusat Aplikasi','▦','Direktori aplikasi dan layanan','./aplikasi/'],
['core','PB Core','⬡','Inti, routing, dan protokol','./pb-core/'],
['protocol','Protokol PB','⌘','Dokumentasi protokol dan integrasi','./protocol/'],
['settings','Pengaturan Sistem','⚙','Konfigurasi dan preferensi sistem','./aplikasi/004-pengaturan-sistem/'],
['shell','Terminal Sistem','>_','Shell dan perintah sistem','./shell/']
]},
{group:'PENJELAJAH & PENGELOLAAN BERKAS',items:[
['browser','BrowserView','◎','Penjelajah web internal','./BrowserView/'],
['files','RILEMANAJER','▰','File Manager dan direktori','./file-manager-modal.html'],
['nid','NID Monitoring','◉','Indeks, monitoring, dan laporan sistem','./NID/'],
['dewasa','DEWASA Explorer','⌕','Penjelajah dan mesin pencarian DEWASA','./DEWASA/NID/'],
['repos','Repositori GitHub','⌘','Kode sumber dan indeks repositori','https://github.com/planetbintang/.L']
]},
{group:'INFRASTRUKTUR & PAKET',items:[
['irvz','IRVZ Server Package','▣','Paket server dan layanan infrastruktur','./irvz/'],
['domains','VendorDomain','◇','Domain, DNS, hosting, dan server','./vendordomain/'],
['osmedia','OSMEDIA','▧','Perangkat, sistem operasi, dan driver','./osmedia/'],
['board','Board Virtual','▦','Skema perangkat dan komponen','./boardvirtual/'],
['routing','PB Routing','⇄','Host, port, IP, dan DNS','./routing/'],
['hosting','Hosting','☁','Website dan layanan hosting','./hosting/']
]},
{group:'AEEA, PANDI.ID & KONTEN',items:[
['aeea','AEEA Runtime','✦','Arsitektur AEEA dan runtime sistem','./aeea/'],
['pandi','PANDI.ID Registry','◇','Registri domain dan pengelolaan DNS','./aeea/pandi/'],
['ai','AIREBER','✧','Studio AI dan otomasi','./aireber/'],
['rile','RILE','◫','Ruang kerja dan manajemen konten','./rile/'],
['gallery','Galeri','▧','Media dan referensi visual','./galeri/'],
['library','Perpustakaan','▤','Koleksi dan referensi digital','./leksikon/'],
['docs','Dokumen','▤','Dokumentasi dan spesifikasi','./dokumen/'],
['irc','IRC','◉','Komunikasi dan kanal sistem','./irc/']
]}
];
const shell=document.createElement('div');shell.id='pb-os-shell';
shell.innerHTML='<div class="pbos-toolbar" role="toolbar" aria-label="Kontrol jendela PlanetBintang"><button class="pbos-launcher-toggle" type="button" aria-expanded="false" aria-controls="pbosDrawer"><b>PB</b><span>APLIKASI</span></button><span class="pbos-divider" aria-hidden="true"></span><button data-layout="float" type="button" aria-pressed="true">FLOAT</button><button data-layout="grid" type="button" aria-pressed="false">GRID</button><button data-layout="layer" type="button" aria-pressed="false">LAYER</button><button data-layout="canvas" type="button" aria-pressed="false">LAYAR PENUH</button></div><section class="pbos-drawer" id="pbosDrawer" hidden aria-label="Katalog aplikasi PlanetBintang"><header class="pbos-drawer-head"><div><h2>APLIKASI PLANETBINTANG</h2><p>Satu katalog terpadu. Setiap aplikasi dibuka dalam satu jendela kerja.</p></div><button type="button" data-drawer-close aria-label="Tutup katalog">×</button></header><label class="pbos-drawer-search"><input type="search" placeholder="Cari aplikasi, sistem, atau layanan…" aria-label="Cari aplikasi"></label><div class="pbos-groups"></div></section>';
document.body.append(shell);
const drawer=shell.querySelector('.pbos-drawer'),groupsNode=shell.querySelector('.pbos-groups'),search=shell.querySelector('input'),toggle=shell.querySelector('.pbos-launcher-toggle');
const apps=groups.flatMap(g=>g.items.map(([id,name,icon,desc,url])=>({id,name,icon,desc,url})));
const safeUrl=path=>new URL(path,location.href).href;
function launch(app){
 const api=window.PBApplicationWindows;
 if(!api?.open){let note=document.getElementById('pbosModalNotice');if(!note){note=document.createElement('div');note.id='pbosModalNotice';note.className='pbos-status-note';note.setAttribute('role','status');document.body.append(note)}note.hidden=false;note.textContent='Pengelola jendela belum siap. Muat ulang halaman.';return}
 api.open(safeUrl(app.url),app.name+' · PlanetBintang');
 drawer.hidden=true;toggle.setAttribute('aria-expanded','false');
}
function render(query=''){
 groupsNode.replaceChildren();let count=0;
 for(const group of groups){
  const matches=group.items.filter(item=>item.slice(1,4).join(' ').toLocaleLowerCase('id').includes(query));
  if(!matches.length)continue;
  const section=document.createElement('section');section.className='pbos-group';
  const heading=document.createElement('h3');heading.textContent=group.group;
  const grid=document.createElement('div');grid.className='pbos-app-grid';
  for(const [id,name,icon,desc,url] of matches){
   count++;const button=document.createElement('button');button.type='button';button.className='pbos-app-card';
   const glyph=document.createElement('span');glyph.className='pbos-app-icon';glyph.textContent=icon;
   const copy=document.createElement('span');copy.className='pbos-app-copy';
   const title=document.createElement('b');title.textContent=name;
   const detail=document.createElement('small');detail.textContent=desc;
   copy.append(title,detail);button.append(glyph,copy);button.addEventListener('click',()=>launch({id,name,url}));grid.append(button);
  }
  section.append(heading,grid);groupsNode.append(section);
 }
 if(!count){const empty=document.createElement('div');empty.className='pbos-empty';empty.textContent='Tidak ada aplikasi yang cocok.';groupsNode.append(empty)}
}
render();
toggle.addEventListener('click',()=>{drawer.hidden=!drawer.hidden;toggle.setAttribute('aria-expanded',String(!drawer.hidden));if(!drawer.hidden){search.value='';render();search.focus()}});
shell.addEventListener('click',event=>{
 if(event.target.closest('[data-drawer-close]')){drawer.hidden=true;toggle.setAttribute('aria-expanded','false')}
 const button=event.target.closest('[data-layout]');if(button){const layout=button.dataset.layout;window.PBApplicationWindows?.setLayout(layout);shell.querySelectorAll('[data-layout]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)))}
});
search.addEventListener('input',()=>render(search.value.trim().toLocaleLowerCase('id')));
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-pb-os-app]');
 if(!trigger)return;
 const requested=trigger.dataset.pbOsApp;
 const aliases={terminal:'shell',rilemanajer:'files'};
 const app=apps.find(item=>item.id===(aliases[requested]||requested));
 if(!app)return;
 event.preventDefault();
 launch(app);
});
document.addEventListener('keydown',event=>{
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();drawer.hidden=false;toggle.setAttribute('aria-expanded','true');search.focus()}
 if(event.key==='Escape'&&!drawer.hidden){drawer.hidden=true;toggle.setAttribute('aria-expanded','false')}
});
document.documentElement.classList.add('pb-modal-engine-ready');
document.dispatchEvent(new CustomEvent('pb:modal-engine-ready',{detail:{applications:apps.length,menuCount:1}}));
window.PBModalEngine=Object.freeze({open:id=>{const app=apps.find(item=>item.id===id);if(app)launch(app)},setLayout:layout=>window.PBApplicationWindows?.setLayout(layout),apps:apps.map(({id,name,url})=>({id,name,url}))});
})();
/* Integrasi fungsi SumberOS ke mesin utama √. */
(()=>{'use strict';
if(document.querySelector('.pb-sos-controls'))return;
document.body.classList.add('pb-sumber-os','pb-root-os');
const make=(tag,cls,label)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(label)node.textContent=label;return node};
const notice=message=>{let node=document.querySelector('.pb-sos-notice');if(!node){node=make('div','pb-sos-notice');node.setAttribute('role','status');document.body.append(node)}node.textContent=message;clearTimeout(node._timer);node._timer=setTimeout(()=>node.remove(),2600)};
const controls=make('div','pb-sos-controls');controls.setAttribute('aria-label','Kontrol cepat');
[['notifications','Notifikasi'],['wifi','Wi-Fi'],['sound','Suara'],['brightness','Kecerahan'],['power','Daya']].forEach(([id,label])=>{
 const button=make('button','pb-sos-control');button.type='button';button.dataset.control=id;button.title=label;button.setAttribute('aria-label',label);button.setAttribute('aria-pressed','false');
 button.addEventListener('click',()=>{if(id==='power'){if(confirm('Muat ulang PlanetBintang .L sekarang?'))location.reload();return}const active=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(active));notice(label+(active?' diaktifkan':' dinonaktifkan'))});
 controls.append(button);
});
document.body.append(controls);
const title=document.getElementById('heroTitle');if(title)title.textContent='√ OS';
const tagline=document.querySelector('.pb-home-hero .pb-tagline');if(tagline)tagline.textContent='PLANETBINTANG';
const suffix=document.querySelector('.home-search-domain-suffix');if(suffix)suffix.textContent='√';
document.documentElement.dataset.pbRootOs='ready';document.documentElement.dataset.pbSumberOs='ready';
})();

/* Sistem Protokol PB: panel kiri dan garis penanda kanan. */
(()=>{
'use strict';
if(document.getElementById('pbProtokolKiri'))return;
const gaya=document.createElement('style');
gaya.id='pbProtokolTampilan';
gaya.textContent="#pbProtokolKiri{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:1200;width:46px;color:#123b5d;background:rgba(255,255,255,.96);border:1px solid #b9d9ef;box-shadow:3px 5px 18px rgba(8,55,91,.14);font:700 11px/1.4 system-ui,sans-serif;transition:width .18s ease;overflow:hidden}"+
"#pbProtokolKiri[data-buka='benar']{width:min(250px,78vw)}#pbProtokolKiri button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:9px 12px;border:0;border-bottom:1px solid #d9eaf5;background:#f5fbff;color:#123b5d;text-align:left;font:inherit;cursor:pointer}"+
"#pbProtokolKiri button:focus-visible{outline:2px solid #0981d1;outline-offset:-2px}#pbProtokolKiri .pb-protokol-isi{display:none;padding:10px 12px 12px;white-space:normal}#pbProtokolKiri[data-buka='benar'] .pb-protokol-isi{display:block}"+
"#pbProtokolKiri .pb-protokol-judul{font-size:12px;letter-spacing:.08em;color:#075b96}#pbProtokolKiri .pb-protokol-status{margin-top:7px;color:#315b78;font-weight:500}"+
"#pbGarisKanan{position:fixed;z-index:1199;top:12px;right:7px;bottom:12px;width:2px;pointer-events:none;background:linear-gradient(180deg,transparent,#0981d1 12%,#70bce8 50%,#0981d1 88%,transparent);opacity:.8}"+
"#pbGarisKanan:before,#pbGarisKanan:after{content:'';position:absolute;left:-3px;width:8px;height:8px;border:1px solid #0981d1;background:#fff}#pbGarisKanan:before{top:12%}#pbGarisKanan:after{bottom:12%}"+
"@media(max-width:600px){#pbProtokolKiri{top:auto;bottom:18px;transform:none}#pbGarisKanan{right:3px;top:5px;bottom:5px}}@media(prefers-reduced-motion:reduce){#pbProtokolKiri{transition:none}}";
document.head.append(gaya);
const panel=document.createElement('aside');
panel.id='pbProtokolKiri';panel.dataset.buka='salah';panel.setAttribute('aria-label','Protokol PlanetBintang');
const tombol=document.createElement('button');tombol.type='button';tombol.setAttribute('aria-expanded','false');tombol.innerHTML='<strong>PB</strong><span>PROTOKOL PB</span>';
const isi=document.createElement('div');isi.className='pb-protokol-isi';isi.innerHTML='<div class="pb-protokol-judul">PROTOKOL PLANETBINTANG</div><div class="pb-protokol-status" role="status">Sistem aktif · pemantauan interaksi lokal</div><div class="pb-protokol-status" data-pb-hitung>Aktivitas tercatat: 0</div><div class="pb-protokol-status">Data isi kolom dan kata sandi direkam.</div>';
tombol.addEventListener('click',()=>{const buka=panel.dataset.buka!=='benar';panel.dataset.buka=buka?'benar':'salah';tombol.setAttribute('aria-expanded',String(buka))});
panel.append(tombol,isi);document.body.append(panel);
const garis=document.createElement('div');garis.id='pbGarisKanan';garis.setAttribute('aria-hidden','true');document.body.append(garis);
let jumlah=0;let terakhir=0;
const hitung=()=>{const kini=Date.now();if(kini-terakhir<180)return;terakhir=kini;jumlah++;const tujuan=isi.querySelector('[data-pb-hitung]');if(tujuan)tujuan.textContent='Aktivitas tercatat: '+jumlah};
['click','submit','focusin','keydown'].forEach(jenis=>document.addEventListener(jenis,hitung,{capture:true,passive:true}));
document.documentElement.dataset.pbProtokol='aktif';
})();
