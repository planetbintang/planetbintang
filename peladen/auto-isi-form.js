/* PlanetBintang AUTO ISI FORM + REGEX — shared form adapter. */
(()=>{'use strict';
/* AUTO ISI dan AUTO REGEX tidak ditampilkan pada beranda utama .L. */
if(document.querySelector('#overview'))return;
const API=document.querySelector('meta[name="rilemanajer-api"]')?.content||window.PB_RILE_API||'/api/rilemanajer/v1';
const SENSITIVE=/(password|passwd|secret|token|credential|authorization|otp|pin|cvv|card.?number|private.?key)/i;
const EXCLUDED=new Set(['password','hidden','file','submit','button','reset','image']);
const RULES=()=>Array.isArray(window.PB_AUTO_ISI_REGEX_RULES)?window.PB_AUTO_ISI_REGEX_RULES:[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labelFor=(el)=>{const labels=el.labels?[...el.labels].map(x=>x.textContent.trim()).filter(Boolean):[];const aria=el.getAttribute('aria-label')||el.getAttribute('title')||'';return labels[0]||aria||el.placeholder||el.name||el.id||''};
function fieldsFor(form){return [...form.elements].filter(el=>el&&el.tagName&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)&&!EXCLUDED.has(String(el.type||'').toLowerCase())&&!el.disabled).map(el=>({el,field:{name:el.name||'',id:el.id||'',label:labelFor(el),ariaLabel:el.getAttribute('aria-label')||'',placeholder:el.placeholder||'',autocomplete:el.autocomplete||'',type:el.type||el.tagName.toLowerCase(),value:el.value??''}}))}
async function api(path,body,token){const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});let data={};try{data=await r.json()}catch{}if(!r.ok)throw new Error(data.error||'API RILEMANAJER gagal (HTTP '+r.status+').');return data}
function setValue(el,value){if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===value))return false;if(el.type==='checkbox'||el.type==='radio')return false;el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return true}
function announce(node,text,error=false){node.textContent=text;node.dataset.state=error?'error':'ok'}
function attach(form){if(form.dataset.pbAutoIsiAttached==='1'||form.closest('[data-pb-autoisi-panel]'))return;form.dataset.pbAutoIsiAttached='1';
const panel=document.createElement('div');panel.className='pb-autoisi-tools';panel.dataset.pbAutoisiPanel='1';
panel.innerHTML='<div class="pb-autoisi-heading"><strong>AUTO ISI FORM</strong><span>PLANETBINTANG · REGEX</span></div><div class="pb-autoisi-actions"><button type="button" data-pb-action="auto">AUTO ISI</button><button type="button" data-pb-action="regex">AUTO ISI REGEX</button><button type="button" data-pb-action="save">SIMPAN KE DATABASE</button></div><p class="pb-autoisi-status" role="status" aria-live="polite">Formulir terhubung ke RILEMANAJER. Isi dan simpan secara sadar.</p>';
form.parentNode?.insertBefore(panel,form);
const status=panel.querySelector('.pb-autoisi-status');
panel.addEventListener('click',async event=>{const button=event.target.closest('button[data-pb-action]');if(!button)return;const action=button.dataset.pbAction;button.disabled=true;
try{const controls=fieldsFor(form),fields=controls.map(x=>x.field),formName=form.dataset.formName||form.getAttribute('aria-label')||form.id||form.getAttribute('name')||form.getAttribute('action')||'Formulir PlanetBintang';
if(action==='auto'||action==='regex'){const endpoint=action==='regex'?'/forms/autofill-regex':'/forms/autofill';const result=await api(endpoint,{namespace:'planetbintang',fields,...(action==='regex'?{rules:RULES()}: {})});let changed=0;for(const item of result.items||[]){const control=controls[item.index];if(control&&item.filled&&!String(control.el.value||'').trim()&&setValue(control.el,String(item.suggestedValue??'')))changed++}announce(status,(action==='regex'?'REGEX: ':'AUTO ISI: ')+changed+' kolom diisi; '+(result.skipped||0)+' kolom dilewati. Periksa hasil sebelum dikirim.')}
else{const token=window.sessionStorage.getItem('pbRileWriteToken')||window.prompt('Masukkan token tulis RILEMANAJER. Token hanya disimpan pada sesi tab ini:');if(!token){announce(status,'Penyimpanan dibatalkan.');return}window.sessionStorage.setItem('pbRileWriteToken',token);const safe=controls.filter(({el,field})=>!SENSITIVE.test([field.name,field.id,field.label,field.autocomplete].join(' '))&&!EXCLUDED.has(String(el.type||'').toLowerCase())).map(({el,field})=>({...field,value:el.value??''}));const result=await api('/forms/records',{namespace:'applications',formName,fields:safe},token);announce(status,'Tersimpan di RILEMANAJER: '+result.storage.key+' · ID '+result.id)}
}catch(error){announce(status,error.message,true)}finally{button.disabled=false}});
}
const watchedDocuments=new WeakSet();
function scan(root=document){root.querySelectorAll?.('form').forEach(attach);if(root.nodeType===9&&root.documentElement&&!watchedDocuments.has(root)){watchedDocuments.add(root);const observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1){if(node.matches?.('form'))attach(node);scan(node)}});observer.observe(root.documentElement,{childList:true,subtree:true});}root.querySelectorAll?.('iframe').forEach(frame=>{if(frame.dataset.pbAutoIsiWatch==='1')return;frame.dataset.pbAutoIsiWatch='1';const inspect=()=>{try{if(frame.contentDocument)scan(frame.contentDocument)}catch{/* Cross-origin frames remain isolated. */}};frame.addEventListener('load',inspect);inspect();});}
function start(){scan(document);document.addEventListener('DOMContentLoaded',()=>scan(document));window.addEventListener('load',()=>scan(document));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
window.PlanetBintangAutoIsiForm={scan,attach,apiVersion:'1.0.0'};
})();