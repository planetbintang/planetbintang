/* PlanetBintang cross-application configuration bridge. */
(()=>{'use strict';
const TOKEN_KEYS=['planetbintang.config.token.v1','aireber.account.token.v1'];
function hasSession(){return TOKEN_KEYS.some(k=>{try{return !!localStorage.getItem(k)}catch{return false}})}
function apply(system){
 if(!system||typeof system!=='object')return;
 const root=document.documentElement;
 root.dataset.pbTheme=String(system.theme||'white-blue');
 const sumber=system.sourceSelection||{};
 root.dataset.pbCentralSource=sumber.primary||'/(√)';
 root.dataset.pbInterfaceSource=sumber.interface||'/(√PB)';
 root.dataset.pbSourceMode=sumber.mode||'central';
 root.dataset.pbMaintenance=system.maintenance?'on':'off';
 root.lang=system.locale||root.lang||'id';
 root.style.setProperty('--pb-brand',system.brand||'PlanetBintang');
 root.style.setProperty('--pb-primary','#087bd0');
 root.style.setProperty('--pb-surface','#f3f8fc');
 root.style.setProperty('--pb-text','#18324a');
 for(const [key,value] of Object.entries(system.features||{}))root.dataset['pbFeature'+key.replace(/[^a-z0-9]/gi,'')]=value?'enabled':'disabled';
 if(system.maintenance&&!document.querySelector('[data-pb-maintenance-banner]')){
  const banner=document.createElement('aside');banner.dataset.pbMaintenanceBanner='true';banner.textContent='PLANETBINTANG · Pemeliharaan sistem sedang berlangsung';
  Object.assign(banner.style,{position:'sticky',top:'0',zIndex:'99999',padding:'9px 14px',background:'#fff2d6',color:'#765018',borderBottom:'1px solid #e8d29e',font:'600 12px system-ui',textAlign:'center'});
  document.body?.prepend(banner);
 }
 window.dispatchEvent(new CustomEvent('planetbintang:configuration-ready',{detail:{system}}));
}
function start(){
 if(!window.PBConfig)return;
 window.PBConfig.subscribe(state=>apply(state.system));
 if(hasSession())window.PBConfig.me().then(async user=>{await window.PBConfig.load('system');await window.PBConfig.load('member');apply(window.PBConfig.snapshot().system);}).catch(error=>window.dispatchEvent(new CustomEvent('planetbintang:configuration-error',{detail:{message:error.message}})));
 else apply(window.PBConfig.snapshot().system);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();