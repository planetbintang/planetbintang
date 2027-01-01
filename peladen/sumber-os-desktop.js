(()=>{"use strict";
const $=s=>document.querySelector(s),desk=$("#pb-sumber-desktop");
if(!desk||desk.dataset.ready==="1")return;desk.dataset.ready="1";
const launch=(key,label)=>{const api=window.PBApplicationWindows;if(!api)return;
const routes={browser:["./BrowserView/","BrowserView · Penjelajah Web"],files:["./#fileManager","RILEMANAJER · Pengelola Berkas"],settings:["./aplikasi/004-pengaturan-sistem/","Pengaturan Sistem"],terminal:["./aplikasi/005-terminal-sistem/","Terminal Sistem"],protocol:["./protocol/","Protokol PB"],apps:["./aplikasi/","Aplikasi PlanetBintang"],library:["./leksikon/","Perpustakaan"]};
const item=routes[key];if(item)api.open(new URL(item[0],location.href).href,label||item[1]);};
desk.addEventListener("click",e=>{const b=e.target.closest("[data-os-app]");if(b){launch(b.dataset.osApp);$("#pb-os-apps").classList.remove("is-open");return}
if(e.target.closest("#pb-os-menu")){$("#pb-os-apps").classList.toggle("is-open");return}
const q=e.target.closest("[data-os-quick]");if(q){const messages={notice:"Pusat notifikasi siap.",wifi:"Pengaturan jaringan tersedia melalui Pengaturan Sistem.",sound:"Kontrol suara perangkat dikelola oleh sistem operasi perangkat.",light:"Tampilan Sumber OS menggunakan tema terang.",power:"Sesi web aman. Tutup jendela aplikasi untuk kembali ke desktop."};const toast=$("#pb-os-toast");toast.textContent=messages[q.dataset.osQuick]||"";toast.classList.add("is-visible");return}
if(e.target.closest("#pb-os-task")){$("#pbApplicationDock button")?.click();}});
$("#pb-os-search-form").addEventListener("submit",e=>{e.preventDefault();const value=$("#pb-os-search").value.trim();if(!value)return;const match=[...desk.querySelectorAll("[data-os-app]")].find(b=>b.textContent.toLowerCase().includes(value.toLowerCase()));if(match)launch(match.dataset.osApp);else{launch("browser");setTimeout(()=>{const frame=$("#pbApplicationWindow iframe");try{frame.contentWindow.document.querySelector("#browser-address").value=value;frame.contentWindow.document.querySelector("#browser-form").requestSubmit()}catch{}},900)}});
$("#pb-os-search").addEventListener("input",e=>{const q=e.target.value.toLowerCase();desk.querySelectorAll(".pb-os-launchers button").forEach(b=>b.hidden=q&&!b.textContent.toLowerCase().includes(q))});
const clock=$("#pb-os-clock");const tick=()=>{clock.textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"2-digit",month:"long",hour:"2-digit",minute:"2-digit"}).format(new Date())};tick();setInterval(tick,30000);
})();