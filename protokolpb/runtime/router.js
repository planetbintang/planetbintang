const NS=/^[a-z0-9][a-z0-9._-]{0,62}$/;
const badPath=p=>p.includes("\\")||/%2f|%5c/i.test(p);
export function isPBURI(v){return typeof v==="string"&&/^pb:\/\//i.test(v);}
export function resolvePBURI(input,registry,{baseUrl}={}){
 if(typeof input!=="string"||input.length>2048)return {ok:false,code:"PB_URI_INVALID"};
 let u;try{u=new URL(input)}catch{return {ok:false,code:"PB_URI_INVALID"}}
 if(u.protocol!=="pb:"||u.username||u.password||u.port)return {ok:false,code:"PB_AUTHORITY_INVALID"};
 const ns=u.hostname.toLowerCase();if(!NS.test(ns))return {ok:false,code:"PB_NAMESPACE_INVALID"};
 if(badPath(u.pathname))return {ok:false,code:"PB_PATH_REJECTED"};
 let decoded;try{decoded=decodeURIComponent(u.pathname)}catch{return {ok:false,code:"PB_PATH_REJECTED"}}
 if(decoded.split("/").some(x=>x==="."||x===".."||/[\\\\\u0000-\u001f\u007f]/.test(x)))return {ok:false,code:"PB_PATH_REJECTED"};
 const routes=registry?.pbRoutes||(Array.isArray(registry?.services)?Object.fromEntries(registry.services.filter(s=>s&&typeof s.namespace==="string").map(s=>[s.namespace,{...s}])):null);if(!routes)return {ok:false,code:"PB_REGISTRY_UNAVAILABLE"};
 const key=Object.keys(routes).find(k=>k.toLowerCase()===ns);if(!key)return {ok:false,code:"PB_NAMESPACE_UNKNOWN"};
 const r=routes[key];if(r?.enabled!==true)return {ok:false,code:"PB_ROUTE_DISABLED"};
 let target;try{
  const suffix=decoded.replace(/^\//,"");
  if(r.type==="web"){
   if(!/^https:\/\//i.test(r.baseUrl||""))return {ok:false,code:"PB_TARGET_INVALID"};
   target=new URL((r.pathPrefix||"")+suffix,r.baseUrl.endsWith("/")?r.baseUrl:r.baseUrl+"/");
  }else if(r.type==="internal"){
   if(!/^https?:\/\//i.test(baseUrl||""))return {ok:false,code:"PB_BASE_URL_REQUIRED"};
   const prefix=String(r.pathPrefix||"./");if(prefix.split("/").includes(".."))return {ok:false,code:"PB_PREFIX_REJECTED"};
   target=new URL(prefix+suffix,baseUrl.endsWith("/")?baseUrl:baseUrl+"/");
   if(target.origin!==new URL(baseUrl).origin)return {ok:false,code:"PB_ORIGIN_REJECTED"};
  }else return {ok:false,code:"PB_ROUTE_TYPE_INVALID"};
 }catch{return {ok:false,code:"PB_TARGET_INVALID"}}
 target.search=u.search;target.hash=u.hash;
 if(!["https:","http:"].includes(target.protocol))return {ok:false,code:"PB_PROTOCOL_REJECTED"};
 return Object.freeze({ok:true,namespace:key,type:r.type,target:target.href,external:r.type==="web"});
}
