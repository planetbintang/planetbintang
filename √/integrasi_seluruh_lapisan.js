/* Integrasi pemeriksaan seluruh lapisan Sistem Pusat PlanetBintang. */
(function (global) {
  "use strict";
  if (global.PBIntegrasiLapisan) return;
  var lapisan = [
    {id:"identitas_protokol",nama:"Identitas dan Protokol",berkas:".planetbintang/inti/konfigurasi_identitas.reic"},
    {id:"mesin_inti",nama:"Mesin Inti",berkas:".planetbintang/inti/mesin_akar.js"},
    {id:"antarmuka",nama:"Antarmuka",berkas:"√PB/index.html"},
    {id:"layanan_belakang",nama:"Layanan Belakang",berkas:".planetbintang/layanan/mesin_layanan_terpadu.js",eksternal:true},
    {id:"runtime",nama:"Runtime",berkas:"root_bus_aeea/pelaksana_universal.js"},
    {id:"data",nama:"Data",berkas:"√/data/identitas_direktori.pb",eksternal:true},
    {id:"penyimpanan",nama:"Penyimpanan",berkas:"√/storage/identitas_direktori.pb",eksternal:true},
    {id:"keamanan",nama:"Keamanan",berkas:".planetbintang/inti/mesin_keamanan.js"},
    {id:"api_integrasi",nama:"API dan Integrasi",berkas:".planetbintang/inti/mesin_integrasi.js",eksternal:true},
    {id:"pemantauan",nama:"Pemantauan",berkas:".planetbintang/pemantauan.aeea"},
    {id:"dokumentasi",nama:"Dokumentasi",berkas:"√/lapisan_sistem.pb.md"},
    {id:"pengujian",nama:"Pengujian",berkas:"tests/pemeriksaan_sumber_pusat.js"},
    {id:"penerbitan",nama:"Penerbitan",berkas:"√/pusat_sistem.json"},
    {id:"konfigurasi",nama:"Konfigurasi",berkas:"planetbintang-config.js"},
    {id:"akun_dan_akses",nama:"Akun dan Akses",berkas:"acct/index.html",eksternal:true},
    {id:"integrasi_aplikasi",nama:"Integrasi Aplikasi",berkas:".planetbintang/inti/penghubung_keseluruhan.js"},
    {id:"runtime_pusat",nama:"Runtime Pusat",berkas:"√/pengarah_pusat.js"},
    {id:"integrasi_ai",nama:"Integrasi AI",berkas:"mesin_ai/mesin.js",eksternal:true}
  ];
  var hasilTerakhir=null;
  function dasarAkar(){
    if(global.PBSystemCentral&&global.PBSystemCentral.dasar)return new URL(global.PBSystemCentral.dasar);
    var s=global.document&&global.document.currentScript;
    return new URL("../",s&&s.src?s.src:global.location.href);
  }
  async function cek(entri,dasar){
    try{
      var segmen=entri.berkas.split("/").map(function(x){return encodeURIComponent(decodeURIComponent(x));}).join("/");
      var url=new URL(segmen,dasar);
      if(url.origin!==dasar.origin||!url.href.startsWith(dasar.href))throw Error("Jalur keluar akar ditolak.");
      var r=await global.fetch(url.href,{credentials:"same-origin",cache:"no-cache"});
      if(!r.ok)throw Error("HTTP "+r.status);
      return {ada:true,url:url.href};
    }catch(e){return {ada:false,pesan:String(e.message||e)};}
  }
  async function periksa(){
    var dasar=dasarAkar(),rincian=[];
    for(var i=0;i<lapisan.length;i++){
      var x=lapisan[i],b=await cek(x,dasar);
      rincian.push(Object.freeze({id:x.id,nama:x.nama,status:!b.ada?"GAGAL":x.eksternal?"TERTUNDA":"AKTIF",berkas:x.berkas,url:b.url||null,pesan:b.pesan||(x.eksternal?"Berkas tersedia; layanan produksi memerlukan verifikasi backend tersendiri.":"Berkas sumber dapat dijangkau.")}));
    }
    var aktif=rincian.filter(function(x){return x.status==="AKTIF";}).length;
    var tertunda=rincian.filter(function(x){return x.status==="TERTUNDA";}).length;
    var gagal=rincian.filter(function(x){return x.status==="GAGAL";}).length;
    hasilTerakhir=Object.freeze({nama:"INTEGRASI_SELURUH_LAPISAN",versi:"1.0.0",status:gagal?"PERLU_PERBAIKAN":tertunda?"SEBAGIAN_TERHUBUNG":"TERHUBUNG",jumlah:rincian.length,aktif:aktif,tertunda:tertunda,gagal:gagal,lapisan:Object.freeze(rincian),waktu:new Date().toISOString()});
    if(global.PB)global.PB.hasilIntegrasiLapisan=hasilTerakhir;
    var runtime=global.PlanetBintangRuntime;
    if(runtime&&typeof runtime.daftarkan==="function"){try{runtime.daftarkan("integrasi.seluruh_lapisan",{periksa:periksa,hasil:function(){return hasilTerakhir;}},{lapisan:"sistem_pusat"});}catch(_){}}
    var bus=global.PlanetBintangRootBus;
    if(bus&&typeof bus.register==="function"){try{bus.register("integrasi.seluruh_lapisan",{periksa:periksa,hasil:function(){return hasilTerakhir;}},{lapisan:"sistem_pusat"});}catch(_){}}
    if(global.document){
      global.document.documentElement.setAttribute("data-pb-lapisan",hasilTerakhir.status.toLowerCase());
      var target=global.document.getElementById("status_pusat");
      if(target)target.textContent="Pemeriksaan lapisan: "+aktif+" aktif · "+tertunda+" menunggu layanan produksi · "+gagal+" gagal.";
      global.document.dispatchEvent(new global.CustomEvent("planetbintang:integrasi-lapisan-selesai",{detail:hasilTerakhir}));
    }
    return hasilTerakhir;
  }
  global.PBIntegrasiLapisan=Object.freeze({versi:"1.0.0",daftar:function(){return lapisan.map(function(x){return Object.assign({},x);});},periksa:periksa,hasil:function(){return hasilTerakhir;}});
  if(global.document){var mulai=function(){periksa().catch(function(e){if(global.console)global.console.error("[PB LAPISAN]",e);});};if(global.document.readyState==="loading")global.document.addEventListener("DOMContentLoaded",mulai,{once:true});else mulai();}
})(typeof window!=="undefined"?window:globalThis);
