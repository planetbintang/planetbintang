(()=>{'use strict';
const registry=Array.isArray(window.PB_CENTER_REGISTRY)?window.PB_CENTER_REGISTRY:[];
const base=new URL('./',location.href);
const resolve=(path)=>{try{return new URL(path,base).href}catch{return null}};
const modal=()=>{
 let root=document.getElementById('pbCenterModal');
 if(root)return root;
 root=document.createElement('div');root.id='pbCenterModal';root.className='pb-center-modal';root.setAttribute('aria-hidden','true');
 root.innerHTML='<section class="pb-center-dialog" role="dialog" aria-modal="true" aria-labelledby="pbCenterTitle"><header class="pb-center-head"><div><h3 id="pbCenterTitle"></h3><p id="pbCenterDesc"></p></div><button class="pb-center-close" type="button" aria-label="Tutup">×</button></header><div id="pbCenterSubs" class="pb-center-subgrid"></div><section id="pbCenterDetail" class="pb-center-detail" hidden aria-live="polite"></section></section>';
 document.body.append(root);
 const close=()=>{root.setAttribute('aria-hidden','true');document.body.style.overflow='';};
 root.addEventListener('click',e=>{if(e.target===root||e.target.closest('.pb-center-close'))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.getAttribute('aria-hidden')==='false')close();});
 return root;
};
function openGroup(group){
 const root=modal(),grid=root.querySelector('#pbCenterSubs'),detail=root.querySelector('#pbCenterDetail');
 root.querySelector('#pbCenterTitle').textContent=group.title;
 root.querySelector('#pbCenterDesc').textContent=group.desc||'Pusat sistem PlanetBintang.';
 grid.replaceChildren();detail.replaceChildren();detail.hidden=true;
 (group.items||[]).forEach((item,index)=>{
  const card=document.createElement('button');card.type='button';card.className='pb-center-subcard';
  const title=document.createElement('b');title.textContent=item.label;
  const copy=document.createElement('small');copy.textContent=item.detail;
  const action=document.createElement('span');action.textContent='BUKA RINCIAN ↗';
  card.append(title,copy,action);
  card.addEventListener('click',()=>{
   detail.replaceChildren();detail.hidden=false;
   const heading=document.createElement('h4');heading.textContent=item.label;
   const paragraph=document.createElement('p');paragraph.textContent=item.detail;
   const path=resolve(item.url);
   const open=document.createElement('button');open.type='button';open.className='pb-center-open';open.textContent='BUKA SISTEM DI JENDELA √ OS';
   open.disabled=!path;
   open.addEventListener('click',()=>{
    const windows=window.PBApplicationWindows;
    if(path&&new URL(path,base).origin!==location.origin){window.open(path,'_blank','noopener,noreferrer');return;}
    if(windows?.open&&path){windows.open(path,item.label+' · '+group.title);root.setAttribute('aria-hidden','true');document.body.style.overflow='';}
    else if(path)location.href=path;
   });
   detail.append(heading,paragraph,open);
  });
  grid.append(card);
 });
 root.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
const grid=document.getElementById('pbCenterGrid');
if(grid){
 grid.replaceChildren();
 registry.forEach((group,index)=>{
  const card=document.createElement('button');card.type='button';card.className='pb-center-card';
  const icon=document.createElement('span');icon.className='pb-center-icon';icon.textContent=String(index+1).padStart(2,'0');
  const title=document.createElement('strong');title.textContent=group.title;
  const desc=document.createElement('small');desc.textContent=group.desc;
  card.append(icon,title,desc);card.addEventListener('click',()=>openGroup(group));grid.append(card);
 });
}
window.PBCenterDirectory=Object.freeze({groups:registry,open:id=>{const group=registry.find(item=>item.id===id);if(group)openGroup(group);},close:()=>document.getElementById('pbCenterModal')?.setAttribute('aria-hidden','true')});
document.documentElement.dataset.pbCenterDirectory='ready';
})();