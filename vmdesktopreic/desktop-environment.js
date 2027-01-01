/* PlanetBintang Desktop Environment service — integrated with the existing REIC browser runtime. */
(()=>{'use strict';
const VERSION='1.0.0',ROOT=document.querySelector('.reic-desktop'),FOOTER=document.querySelector('.desktop-footer');
if(!ROOT||window.PBDesktopEnvironment)return;
const state={startedAt:new Date().toISOString(),refreshes:0,visible:false};
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api={
 version:VERSION,
 get state(){return {...state,uptimeMs:Date.now()-Date.parse(state.startedAt)}},
 processes(){return window.REICProcessManager?.list?.()||[]},
 async storage(){return window.REICDB?.status?.()||{available:false,engine:'REICDB belum dimuat'}},
 refresh(){state.refreshes++;render();return this.snapshot()},
 snapshot(){return {version:VERSION,startedAt:state.startedAt,processes:this.processes(),runtime:window.REICKernel?.getState?.()||{ready:false},uptimeMs:Date.now()-Date.parse(state.startedAt)}},
 open(){state.visible=true;panel.hidden=false;render();panel.querySelector('.pde-close')?.focus();},
 close(){state.visible=false;panel.hidden=true;toggle.focus();},
 async persistSession(){const data={version:VERSION,startedAt:state.startedAt,lastSavedAt:new Date().toISOString(),snapshot:this.snapshot()};if(window.REICDB?.put){await window.REICDB.put('settings','desktop-environment-session',data);return true;}return false;}
};
window.PBDesktopEnvironment=api;
const toggle=document.createElement('button');toggle.type='button';toggle.id='pbDesktopEnvironmentToggle';toggle.textContent='LINGKUNGAN DESKTOP';toggle.setAttribute('aria-haspopup','dialog');toggle.addEventListener('click',()=>api.open());FOOTER?.insertBefore(toggle,FOOTER.lastElementChild||null);
const panel=document.createElement('section');panel.id='pbDesktopEnvironmentPanel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','pdeTitle');
panel.innerHTML='<div class="pde-window"><header class="pde-head"><div><h2 id="pdeTitle">DESKTOP ENVIRONMENT</h2><p>REIC session · runtime · process · storage</p></div><button class="pde-close" type="button">Tutup</button></header><div class="pde-body"><div class="pde-grid"><div class="pde-stat"><b data-pde-process>0</b><span>PROSES AKTIF</span></div><div class="pde-stat"><b data-pde-runtime>WEB</b><span>RUNTIME</span></div><div class="pde-stat"><b data-pde-storage>—</b><span>PENYIMPANAN</span></div></div><div class="pde-actions"><button type="button" data-pde-refresh>Perbarui status</button><button type="button" data-pde-save>Simpan sesi</button></div><div class="pde-processes" data-pde-list aria-live="polite"></div><div data-pde-status role="status">Memeriksa layanan desktop…</div></div></div>';
document.body.append(panel);
panel.querySelector('.pde-close').addEventListener('click',()=>api.close());
panel.addEventListener('click',e=>{if(e.target===panel)api.close()});
panel.querySelector('[data-pde-refresh]').addEventListener('click',()=>api.refresh());
panel.querySelector('[data-pde-save]').addEventListener('click',async()=>{const status=panel.querySelector('[data-pde-status]');try{const ok=await api.persistSession();status.textContent=ok?'Sesi tersimpan pada REICDB.':'REICDB belum tersedia; sesi tidak disimpan.';}catch(error){status.textContent='Gagal menyimpan sesi: '+error.message;}});
document.addEventListener('keydown',e=>{if(state.visible&&e.key==='Escape')api.close()});
function render(){
 const list=api.processes(),runtime=window.REICKernel?.getState?.()||{};
 panel.querySelector('[data-pde-process]').textContent=String(list.length);
 panel.querySelector('[data-pde-runtime]').textContent=runtime.ready?'AKTIF':'WEB';
 panel.querySelector('[data-pde-list]').innerHTML=list.length?list.map(p=>'<div class="pde-process"><b>'+esc(p.name)+'</b><span>'+esc(p.state)+' · '+esc(p.pid)+'</span></div>').join(''):'<div class="pde-empty">Belum ada proses aplikasi aktif yang tercatat.</div>';
 api.storage().then(s=>{panel.querySelector('[data-pde-storage]').textContent=s.available?'SIAP':'LOKAL';panel.querySelector('[data-pde-status]').textContent='Versi '+VERSION+' · Penyimpanan '+(s.engine||'browser')+' · pembaruan '+state.refreshes;}).catch(()=>{panel.querySelector('[data-pde-storage]').textContent='—'});
}
document.addEventListener('reic:os-event',e=>{if(state.visible&&/^process:/.test(e.detail?.type||''))render()});
document.addEventListener('reic:launch',e=>{if(e.detail?.name==='Desktop Environment')api.open()});
window.dispatchEvent(new CustomEvent('pb:desktop-environment-ready',{detail:{version:VERSION}}));
})();
