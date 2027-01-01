/* PB WebView Protocol v1.1
 * Application-level address protocol for PlanetBintang BrowserView.
 * pb:// addresses are resolved by this layer; they are not registered OS URL schemes.
 */
(()=>{"use strict";
const VERSION="1.1";
const BASE="https://planetbintang.github.io/.L/BrowserView/";
const routes=Object.freeze({
  home:{url:BASE,label:"Beranda BrowserView"},
  start:{url:BASE,label:"Mulai BrowserView"},
  planetbintang:{url:"https://planetbintang.github.io/.L/",label:"PlanetBintang .L"},
  repo:{url:"https://github.com/planetbintang/.L",label:"Repositori PlanetBintang .L"},
  github:{url:"https://github.com/",label:"GitHub"},
  pages:{url:"https://pages.github.com/",label:"GitHub Pages"},
  google:{url:"https://www.google.com/",label:"Google"},
  wikipedia:{url:"https://id.wikipedia.org/",label:"Wikipedia"},
  help:{url:"https://developer.mozilla.org/",label:"Dokumentasi Web MDN"},
  about:{url:BASE+"#about",label:"Tentang PB WebView"}
});
const apps=Object.freeze({
  chat:{label:"AI Workspace"},
  browser:{label:"BrowserView"},
  terminal:{label:"Terminal"},
  editor:{label:"Code Editor"},
  files:{label:"File Manager"},
  rilemanajer:{label:"RILEMANAJER"},
  database:{label:"Database"},
  api:{label:"API Console"},
  tasks:{label:"Task Monitor"},
  computer:{label:"Computer View"},
  settings:{label:"Pengaturan"}
});
function fail(error){return {ok:false,error:String(error||"Alamat tidak valid."),internal:false,version:VERSION}}
function resolve(input){
  const raw=String(input??"").trim();
  if(!raw)return fail("Masukkan alamat web atau perintah PB.");
  if(/^pb:\/\//i.test(raw)){
    let parsed;
    try{parsed=new URL(raw)}catch{return fail("Format alamat PB tidak valid.")}
    const command=(parsed.hostname||"").toLowerCase();
    if(command==="search"){
      const q=parsed.searchParams.get("q")||parsed.pathname.replace(/^\//,"");
      if(!q.trim())return fail("Gunakan pb://search?q=kata-kunci.");
      return {ok:true,url:"https://www.google.com/search?q="+encodeURIComponent(q.trim()),label:"Pencarian PB",internal:true,command,version:VERSION};
    }
    if(command==="open"){
      const target=parsed.searchParams.get("url")||"";
      if(!target)return fail("Gunakan pb://open?url=https%3A%2F%2Fexample.com.");
      return resolve(target);
    }
    if(command==="app"){
      const app=(parsed.pathname.split("/").filter(Boolean)[0]||"").toLowerCase();
      if(!apps[app])return fail("Aplikasi PB tidak dikenal. Gunakan pb://app/browser atau pb://app/files.");
      return {ok:true,action:"open-app",app,label:apps[app].label,internal:true,command,version:VERSION};
    }
    const route=routes[command];
    if(!route)return fail("Perintah PB tidak dikenal: "+command+". Ketik pb://home, pb://app/browser, atau pb://help.");
    return {ok:true,url:route.url,label:route.label,internal:true,command,version:VERSION};
  }
  let value=raw;
  if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)){
    if(value.includes(".")&&!/[\s]/.test(value))value="https://"+value;
    else value="https://www.google.com/search?q="+encodeURIComponent(value);
  }
  try{
    const url=new URL(value);
    if(!["http:","https:"].includes(url.protocol))return fail("Hanya alamat HTTP, HTTPS, dan alias PB yang diizinkan.");
    if(url.username||url.password)return fail("URL yang memuat kredensial tidak diizinkan.");
    return {ok:true,url:url.href,label:url.hostname,internal:false,command:"web",version:VERSION};
  }catch{return fail("Alamat URL tidak valid.")}
}
window.PBWebViewProtocol=Object.freeze({
  version:VERSION,scheme:"pb://",routes,apps,resolve,
  listRoutes:()=>Object.entries(routes).map(([key,value])=>({address:"pb://"+key,...value})),
  listApps:()=>Object.entries(apps).map(([key,value])=>({address:"pb://app/"+key,...value}))
});
})();