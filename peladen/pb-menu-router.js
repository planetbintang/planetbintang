/* PlanetBintang PB URI router — account namespace: PUTIHBIRU */
(function(global){
'use strict';
const ACCOUNT='PUTIHBIRU', PREFIX='pb://'+ACCOUNT+'/';
function normalize(uri){
 if(typeof uri!=='string'||uri.slice(0,PREFIX.length).toLowerCase()!==PREFIX.toLowerCase()) return null;
 return uri.slice(PREFIX.length).replace(/^\/+/, '').split(/[?#]/)[0];
}
async function open(uri){
 const key=normalize(uri);
 if(!key) throw new Error('PB URI tidak cocok dengan akun '+ACCOUNT);
 const response=await fetch('./pb-menu-registry.json',{cache:'no-store'});
 if(!response.ok) throw new Error('Registri PB tidak tersedia');
 const registry=await response.json();
 const item=registry.menus.find(x=>x.uri.toLowerCase()===(PREFIX+key).toLowerCase());
 if(!item) throw new Error('Rute PB tidak terdaftar: '+key);
 location.href='./'+item.file;
 return item;
}
global.PBProtocol=Object.freeze({account:ACCOUNT,prefix:PREFIX,resolve:open,href:(category,slug)=>PREFIX+category+'/'+slug});
document.addEventListener('click',event=>{
 const link=event.target.closest('[data-pb-uri]');
 if(!link)return;
 event.preventDefault();
 open(link.getAttribute('data-pb-uri')).catch(error=>{
  const status=document.getElementById('pb-route-status');
  if(status)status.textContent=error.message;else console.error(error);
 });
});
})(window);
