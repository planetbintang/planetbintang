/* Compatibility facade for PlanetBintang applications; delegates to the canonical AIREBER account API client. */
(()=>{'use strict';
const current=document.currentScript;
const engineUrl=new URL('./planetbintang-config.js',current?.src||location.href).href;
function expose(){
 const pb=window.PBConfig;if(!pb)return false;
 if(!window.PlanetBintangConfig){
  const bridge=Object.freeze({
   bootstrap:async()=>{if(pb.authenticated()){const user=await pb.me();await pb.load('system');await pb.load('member');return {user,configuration:pb.snapshot()}}return {user:null,configuration:pb.snapshot()}},
   sync:async(scope,config,reason)=>{const result=await pb.save(scope,config);await pb.load(scope);return {...result,reason}},
   get:(path,scope='member',fallback)=>{const id=pb.user()?.id||'local-preview',value=pb.get(path,scope,id);return value===undefined?fallback:value},
   set:(path,value,scope='member')=>pb.set(path,value,scope,pb.user()?.id||'local-preview'),
   snapshot:()=>pb.snapshot(),
   registrySync:items=>pb.syncRegistry(items),
   versions:scope=>pb.history(scope),
   restore:(scope,id)=>pb.restore(scope,id),
   subscribe:fn=>pb.subscribe(fn),
   apiBase:()=>pb.apiBase(),
   connected:()=>pb.authenticated()
  });
  Object.defineProperty(window,'PlanetBintangConfig',{value:bridge,writable:false,configurable:false});
 }
 return true;
}
if(!expose()){const script=document.createElement('script');script.src=engineUrl;script.onload=expose;script.onerror=()=>console.error('PlanetBintang configuration engine failed to load.');document.head.appendChild(script);}
})();