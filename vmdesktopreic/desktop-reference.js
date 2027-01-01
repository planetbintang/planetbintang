/* PB desktop reference launcher — preserves the existing PBRootOS application host. */
(()=>{'use strict';
const stage=document.querySelector('.desktop-stage');if(!stage||document.getElementById('pb-reference-home'))return;
const home=document.createElement('section');home.id='pb-reference-home';home.setAttribute('aria-label','Desktop utama PlanetBintang');
const shortcuts=[['Komputer','🖥️','Sistem OS'],['File Saya','📁','File Manager'],['Browser','🌐','Browser'],['Recycle Bin','🗑️','Recycle Bin'],['Pengaturan','⚙️','Pengaturan'],['Tentang OS','ℹ️','Tentang OS']];
const launch=(name)=>{if(name==='Browser')window.PBRootOS?.openBrowser();else if(name==='Recycle Bin')window.PBRootOS?.openApp('File Manager');else window.PBRootOS?.openApp(name)};
home.innerHTML=`
<aside class="pb-ref-left">${shortcuts.map(([label,icon,app])=>`<button class="pb-ref-shortcut" data-launch="${app}"><span class="ico">${icon}</span><span>${label}</span></button>`).join('')}</aside>
<div class="pb-ref-status"><span class="time" data-ref-time>20:25</span><span><small data-ref-date>Sel, 16 Des 2026</small></span><span class="sysico">│　⌁　◖))　⏻</span></div>
<div class="pb-ref-center"><header class="pb-ref-logo">
<svg class="pb-ref-planet" viewBox="0 0 180 150" role="img" aria-label="Logo planet"><defs><linearGradient id="pbPlanet" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0ba5ff"/><stop offset="1" stop-color="#0644bd"/></linearGradient></defs><circle cx="88" cy="76" r="48" fill="url(#pbPlanet)"/><ellipse cx="88" cy="77" rx="91" ry="22" fill="none" stroke="#0751c8" stroke-width="10" transform="rotate(-24 88 77)"/><path d="M24 91 Q88 111 151 43" fill="none" stroke="#fff" stroke-width="5"/><path d="M151 10l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" fill="#0752cb"/></svg>
<h1>SUMBER OS</h1><p>INDONESIA</p></header>
<form class="pb-ref-search" data-ref-search><span class="glass">⌕</span><input type="search" placeholder="Cari aplikasi, file, atau fitur..." aria-label="Cari aplikasi, file, atau fitur"><button aria-label="Cari">⌕</button></form>
<section class="pb-ref-apps"><h2 class="pb-ref-apphead"><span style="font-size:30px;color:#0788f3">▦</span> Aplikasi Utama</h2><div class="pb-ref-grid">
<button class="pb-ref-app" data-launch="Sistem OS"><span class="appico">🖥️</span><span>Mesin<br>Desktop</span></button>
<button class="pb-ref-app" data-launch="Browser"><span class="appico">🌐</span><span>Web<br>Browser</span></button>
<button class="pb-ref-app" data-launch="Runtime Board"><span class="appico">🧊</span><span>Runtime<br>Board</span></button>
<button class="pb-ref-app" data-launch="Modal Proses"><span class="appico">💜</span><span>Modal<br>Proses</span></button>
<button class="pb-ref-app" data-launch="File Manager"><span class="appico">📁</span><span>RILEMANAJER<br>(File Manager)</span></button></div>
<div class="pb-ref-info"><span class="pb-ref-db">🛢️</span><span><b>Sistem Informasi</b><small>1.800.000+ file sistem</small></span><button data-launch="Aplikasi">Lihat Semua　›</button></div></section></div>
<footer class="pb-ref-taskbar"><button class="pb-ref-start" data-launch="Aplikasi" aria-label="Menu aplikasi">▦</button><form class="pb-ref-tasksearch" data-ref-search><span>⌕</span><input type="search" placeholder="Cari di Sumber OS..."></form><nav class="pb-ref-pins"><button data-launch="File Manager" title="File Manager">📁</button><button data-launch="Browser" title="Browser">🌐</button><button data-launch="Pengaturan" title="Pengaturan">⚙️</button><button data-launch="Tentang OS" title="Tentang OS">ℹ️</button><button data-launch="Runtime Board" title="Runtime Board">🧊</button></nav><div class="pb-ref-tray"><span>⌃</span><span>⌁</span><span>◖))</span><span>▰</span><span class="clock"><b data-ref-time>20:25</b><small data-ref-date>Sel, 16 Des 2026</small></span></div></footer>`;
stage.append(home);
home.addEventListener('click',e=>{const b=e.target.closest('[data-launch]');if(b){launch(b.dataset.launch);return}});
home.querySelectorAll('[data-ref-search]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const q=form.querySelector('input').value.trim();if(!q)return;if(/file|folder|berkas/i.test(q))launch('File Manager');else if(/browser|web|internet/i.test(q))launch('Browser');else if(/pengaturan|setting/i.test(q))launch('Pengaturan');else window.PBRootOS?.openBrowser('https://www.google.com/search?q='+encodeURIComponent(q))}));
const update=()=>{const d=new Date(),time=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',hour12:false}),date=d.toLocaleDateString('id-ID',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});home.querySelectorAll('[data-ref-time]').forEach(x=>x.textContent=time);home.querySelectorAll('[data-ref-date]').forEach(x=>x.textContent=date)};update();setInterval(update,30000);
window.PBDesktopReference={launch,version:'1.0.0'};
})();