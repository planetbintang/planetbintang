/* Pengarah pusat lintas lapisan PlanetBintang. */
(function(lingkungan,buat){
"use strict";
if(typeof module!=="undefined"&&module.exports)module.exports={buat:buat};
if(!lingkungan||!lingkungan.document)return;
const tag=lingkungan.document.currentScript;
const dasar=tag&&tag.src?new URL("../",tag.src).href:new URL("../",lingkungan.location.href).href;
const pusat=buat(dasar,lingkungan);
if(!lingkungan.PBSystemCentral)Object.defineProperty(lingkungan,"PBSystemCentral",{value:pusat,configurable:false,writable:false});
pusat.terapkan();
pusat.bacaRegistri().then(function(data){pusat.daftarkanDirektori(data);}).catch(function(galat){lingkungan.document.documentElement.dataset.pbCentralRegistry="tertunda";});
lingkungan.document.addEventListener("planetbintang:root-bus-siap",function(){pusat.bacaRegistri().then(function(data){pusat.daftarkanDirektori(data);}).catch(function(){});});
const runtime=lingkungan.PlanetBintangRuntime;
if(runtime&&typeof runtime.daftarkan==="function"){try{runtime.daftarkan("sistem.pusat",pusat,{lapisan:"seluruh_sistem"});}catch(_){}}
const bus=lingkungan.PlanetBintangRootBus;
if(bus&&typeof bus.register==="function"){try{bus.register("sistem.pusat",pusat,{lapisan:"seluruh_sistem"});}catch(_){}}
})(typeof window!=="undefined"?window:null,function buatPengarah(dasarMasuk,lingkungan){
"use strict";
const dasar=new URL(dasarMasuk);if(!dasar.pathname.endsWith("/"))dasar.pathname+="/";
const pilihan=Object.freeze({
"/(root)":{label:"/(root)",jalur:"",peran:"sumber_akar_standar",jenis:"standar"},
"/(docs)":{label:"/(docs)",jalur:"docs/",peran:"sumber_dokumentasi_standar",jenis:"standar"},
"/(√)":{label:"/(√)",jalur:"√/index.html",peran:"akar_sistem_pusat",jenis:"khusus"},
"/(√PB)":{label:"/(√PB)",jalur:"√PB/index.html",peran:"antarmuka_publik_utama",jenis:"khusus"}
});
function aman(teks){
const nilai=String(teks==null?"":teks).trim();
if(!nilai||nilai.indexOf("\\")>=0)throw new TypeError("Alamat pusat tidak sah.");
let buka;try{buka=decodeURIComponent(nilai);}catch(_){throw new TypeError("Pengodean alamat tidak sah.");}
if(buka.split("/").some(x=>x===".."||x==="."))throw new Error("Akses keluar dari akar Sistem Pusat ditolak.");
return nilai;
}
function uraikan(masukan){
const nilai=aman(masukan);if(pilihan[nilai])return pilihan[nilai];
if(/^pb:\/\//i.test(nilai)){
const nama=nilai.slice(5).replace(/^\/+/, "").split(/[?#]/)[0].toLowerCase();
if(nama==="home"||nama==="pebe"||nama==="")return pilihan["/(√PB)"];
if(nama==="pusat"||nama==="system"||nama==="sistem")return pilihan["/(√)"];
if(nama==="docs"||nama==="dokumentasi")return pilihan["/(docs)"];
return{label:"pb://"+nama,jalur:nama,peran:"alamat_protokol",jenis:"protokol"};
}
if(nilai==="√/"||nilai==="√")return pilihan["/(√)"];
if(nilai==="√PB/"||nilai==="√PB")return pilihan["/(√PB)"];
return{label:nilai,jalur:nilai.replace(/^\/+/, ""),peran:"jalur_internal",jenis:"internal"};
}
function selesaikan(masukan){
const entri=uraikan(masukan),hasil=new URL(entri.jalur,dasar);
if(hasil.origin!==dasar.origin||!hasil.href.startsWith(dasar.href))throw new Error("Alamat ditolak karena berada di luar akar Sistem Pusat.");
return hasil.href;
}
function sumberAktif(lokasi){
const jalur=String(lokasi||(typeof location!=="undefined"?location.pathname:dasar.pathname));
const relatif=jalur.startsWith(dasar.pathname)?jalur.slice(dasar.pathname.length):jalur.replace(/^\/+/, "");
if(relatif===""||relatif==="index.html")return pilihan["/(root)"];
if(relatif==="docs"||relatif.startsWith("docs/"))return pilihan["/(docs)"];
if(relatif==="√"||relatif.startsWith("√/"))return pilihan["/(√)"];
if(relatif==="√PB"||relatif.startsWith("√PB/"))return pilihan["/(√PB)"];
return{label:"jalur_internal",peran:"halaman_layanan",jenis:"internal"};
}
function terapkan(){
if(typeof document==="undefined")return sumberAktif();
const aktif=sumberAktif(location.pathname),akar=document.documentElement;
akar.dataset.pbCentralSystem="aktif";akar.dataset.pbSource=aktif.label;akar.dataset.pbSourceRole=aktif.peran;akar.dataset.pbSourceType=aktif.jenis;akar.dataset.pbCentralRoot=dasar.pathname;
document.dispatchEvent(new CustomEvent("planetbintang:sistem-pusat-siap",{detail:{aktif:aktif,dasar:dasar.href,pilihan:pilihan}}));return aktif;
}
const direktoriTerdaftar=new Map();
function identitasDirektori(nama){
return String(nama).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");
}
function daftarkanDirektori(data){
const daftar=Array.isArray(data&&data.urutan_direktori)?data.urutan_direktori:[];
for(const nama of daftar){
const id="direktori.pusat."+identitasDirektori(nama);
const item=Object.freeze({id:id,nama:nama,jalur:"√/"+nama+"/",status:"TERSEDIA",registri:"√/pusat_sistem.json"});
direktoriTerdaftar.set(id,item);
const runtime=lingkungan&&lingkungan.PlanetBintangRuntime;
const bus=lingkungan&&lingkungan.PlanetBintangRootBus;
if(runtime&&typeof runtime.daftarkan==="function"){try{runtime.daftarkan(id,item,{lapisan:"sistem_pusat",status:"TERSEDIA"});}catch(_){}}
if(bus&&typeof bus.register==="function"){try{bus.register(id,item,{lapisan:"sistem_pusat",status:"TERSEDIA"});}catch(_){}}
}
const hasil=Object.freeze({status:"TERSEDIA",jumlah:direktoriTerdaftar.size,daftar:Array.from(direktoriTerdaftar.values())});
if(lingkungan&&lingkungan.document){
lingkungan.document.documentElement.dataset.pbCentralDirectories=String(hasil.jumlah);
lingkungan.document.dispatchEvent(new lingkungan.CustomEvent("planetbintang:direktori-pusat-siap",{detail:hasil}));
}
return hasil;
}
async function bacaRegistri(){
const jawaban=await fetch(new URL("√/pusat_sistem.json",dasar),{credentials:"same-origin",cache:"no-cache"});
if(!jawaban.ok)throw new Error("Registri Sistem Pusat tidak tersedia: HTTP "+jawaban.status);
const data=await jawaban.json();daftarkanDirektori(data);return data;
}
async function periksaLapisan(){
const registri=await bacaRegistri(),daftar=Array.isArray(registri.urutan_direktori)?registri.urutan_direktori:[];
const hasil=await Promise.all(daftar.map(async function(nama){
const alamatKontrak=new URL("√/"+encodeURIComponent(nama)+"/kontrak_lapisan.json",dasar);
try{const jawaban=await fetch(alamatKontrak.href,{credentials:"same-origin",cache:"no-cache"});if(!jawaban.ok)return{nama:nama,tersedia:false,status_http:jawaban.status};
const kontrak=await jawaban.json();return{nama:nama,tersedia:true,status_http:jawaban.status,status:kontrak.status||"terdaftar",peran:kontrak.peran||""};}
catch(galat){return{nama:nama,tersedia:false,status_http:0,pesan:galat.message};}
}));
return Object.freeze({jumlah:hasil.length,tersedia:hasil.filter(function(x){return x.tersedia;}).length,hasil:hasil,waktu:new Date().toISOString()});
}
function buka(masukan){if(typeof location==="undefined")throw new Error("Navigasi hanya tersedia di peramban.");location.assign(selesaikan(masukan));}
return Object.freeze({versi:"1.1.0",dasar:dasar.href,pilihan:pilihan,uraikan:uraikan,selesaikan:selesaikan,sumberAktif:sumberAktif,terapkan:terapkan,bacaRegistri:bacaRegistri,periksaLapisan:periksaLapisan,buka:buka,status:function(){return{status:"siap",dasar:dasar.href,sumber:sumberAktif().label,jumlahPilihan:4};}});
});
