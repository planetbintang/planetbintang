(()=>{"use strict";
const modules=[
 ["Core","core/","Kontrak pesan, identitas, validasi, dan lifecycle."],
 ["Architecture","architecture/","Lapisan sistem dan batas tanggung jawab."],
 ["Framework","framework/","Pola modul dan API bersama."],
 ["Engine","engine/","Dispatcher, izin, batas waktu, dan pemrosesan tugas."],
 ["Runtime","runtime/","Resolver URI PB, konteks eksekusi, dan capability."],
 ["Registry","registry/","Daftar layanan dan namespace PB."],
 ["Configuration","configuration/","Konfigurasi dan validasi kebijakan."],
 ["Standards","standards/","Kompatibilitas dan keamanan."],
 ["Documentation","documentation/","Panduan implementasi dan operasional."],
 ["Versioning","versioning/","Versi dan migrasi."],
 ["Middleware Pipeline","engine/pipeline.js","Rantai middleware untuk validasi, audit, dan kebijakan."],
 ["Service Discovery","registry/discovery.js","Penemuan layanan berdasarkan namespace dan capability."],
 ["Health & Readiness","runtime/health.js","Pemeriksaan kesiapan komponen runtime PB."],
 ["RILEWAY","rileway/index.js","Pintu masuk HTTP resmi PB; menggantikan penamaan gateway."],
 ["PB Root Bus","rootbus/","Bus inti komunikasi dan integrasi internal PlanetBintang."]
];
const root=document.querySelector("#modules");
if(root){root.replaceChildren();for(const [name,path,description] of modules){
 const card=document.createElement("article");card.className="module";
 const h=document.createElement("h3");h.textContent=name;
 const p=document.createElement("p");p.textContent=description;
 const a=document.createElement("a");a.href="./"+path+(path.endsWith("/")?"README.md":"");a.textContent=path.endsWith("/")?"Buka modul →":"Buka sistem →";
 card.append(h,p,a);root.append(card);
}}
const status=document.querySelector("#status");
async function start(){
 const report={protocol:"PB/1.0",mode:"client-runtime",modules:modules.length,checks:[],checkedAt:new Date().toISOString()};
 try{
  const [router,configuration,registryResponse,configResponse]=await Promise.all([
   import("./runtime/router.js"),import("./configuration/validate.js"),
   fetch("./registry/services.json",{cache:"no-store"}),fetch("./configuration/defaults.json",{cache:"no-store"})
  ]);
  if(!registryResponse.ok||!configResponse.ok)throw new Error("Berkas registry atau konfigurasi tidak dapat dimuat.");
  const [registry,config]=await Promise.all([registryResponse.json(),configResponse.json()]);
  const configCheck=configuration.validatePBConfig(config);
  const baseUrl=new URL("../",location.href).href;
  const routeCheck=router.resolvePBURI("pb://PUTIHBIRU/",registry,{baseUrl});
  report.checks=[
   {name:"registry-services",ok:Array.isArray(registry.services)&&registry.services.length>0,serviceCount:registry.services?.length||0},
   {name:"configuration",ok:configCheck.valid,errors:configCheck.errors},
   {name:"pb-uri-router",ok:routeCheck.ok,target:routeCheck.target||null,code:routeCheck.code||null},
   {name:"https-policy",ok:registry.policy?.allowNonHttpTargets===false&&registry.policy?.allowCredentials===false}
  ];
  report.ready=report.checks.every(x=>x.ok);
  report.note="Pemeriksaan runtime browser selesai. Backend server, database, DNS, dan proxy tidak diuji oleh halaman statis.";
 }catch(error){
  report.ready=false;report.checks.push({name:"runtime-load",ok:false,error:error.message});
  report.note="Runtime belum siap; periksa pemuatan berkas dan konsol browser.";
 }
 if(status)status.textContent=JSON.stringify(report,null,2);
}
start();
})();