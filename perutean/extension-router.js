/* PlanetBintang Extension Router - safe capability mapping, not a universal code executor. */
(function(root){
"use strict";
function getExtension(path){
  const clean=String(path||"").split(/[?#]/)[0].replace(/\\/g,"/");
  const name=clean.slice(clean.lastIndexOf("/")+1).toLowerCase();
  const dot=name.lastIndexOf(".");
  return dot>0?name.slice(dot+1):"";
}
function buildIndex(registry){
  const index=Object.create(null);
  for(const [handler,entry] of Object.entries(registry.handlers||{})){
    for(const ext of entry.extensions||[]){
      const key=String(ext).toLowerCase().replace(/^\\./,"");
      if(!/^[a-z0-9][a-z0-9+_-]{0,31}$/.test(key)) continue;
      if(index[key]) throw new Error("Ekstensi duplikat: "+key);
      index[key]={handler,label:entry.label,action:entry.action};
    }
  }
  return index;
}
function resolve(path,registry){
  if(!registry||registry.schemaVersion!==1) throw new Error("Registry ekstensi tidak valid");
  const extension=getExtension(path),index=buildIndex(registry),match=index[extension];
  if(!extension) return {known:false,extension:"",...registry.unknown};
  if(!match) return {known:false,extension,...registry.unknown};
  return {known:true,extension,...match};
}
root.PlanetBintangExtensions=Object.freeze({getExtension,resolve});
})(typeof window!=="undefined"?window:globalThis);
