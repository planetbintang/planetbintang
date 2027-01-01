/* PlanetBintang PB URI router — PUTIHBIRU account namespace */
(function(global){
 'use strict';
 const ACCOUNT='PUTIHBIRU', PREFIX='pb://'+ACCOUNT+'/';
 async function open(uri){
  if(typeof uri!=='string'||!uri.toLowerCase().startsWith(PREFIX.toLowerCase())) throw new Error('PB URI tidak cocok dengan akun '+ACCOUNT);
  const key=uri.slice(PREFIX.length).replace(/^\\/+/, '').split(/[?#]/)[0];
  const response=await fetch('./planetbintang/pb-menu-registry.json',{cache:'no-store'});
  if(!response.ok) throw new Error('Registri PB tidak tersedia');
  const registry=await response.json();
  const item=registry.menus.find(x=>x.uri.toLowerCase()===(PREFIX+key).toLowerCase());
  if(!item) throw new Error('Rute PB tidak terdaftar: '+key);
  global.location.href=item.route;
  return item;
 }
 global.PBProtocol=Object.freeze({account:ACCOUNT,prefix:PREFIX,resolve:open,href:(category,slug)=>PREFIX+category+'/'+slug});
 document.addEventListener('click',event=>{
  const link=event.target.closest('[data-pb-uri]'); if(!link)return;
  event.preventDefault(); open(link.getAttribute('data-pb-uri')).catch(error=>{
   const status=document.getElementById('pb-route-status');
   if(status)status.textContent=error.message;else console.error(error);
  });
 });
})(window);
