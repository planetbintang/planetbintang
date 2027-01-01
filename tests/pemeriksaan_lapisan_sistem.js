/* Pengujian kontrak integrasi seluruh lapisan Sistem Pusat PlanetBintang. */
(function(global){
"use strict";
function jalankan(){
 var m=global.PBIntegrasiLapisan;if(!m)throw Error("Penghubung lapisan belum dimuat.");
 var a=m.daftar(),w=["identitas_protokol","mesin_inti","antarmuka","layanan_belakang","runtime","data","penyimpanan","keamanan","api_integrasi","pemantauan","dokumentasi","pengujian","penerbitan","konfigurasi","akun_dan_akses","integrasi_aplikasi","runtime_pusat","integrasi_ai"];
 var hilang=w.filter(function(id){return !a.some(function(x){return x.id===id;});});
 if(hilang.length)throw Error("Lapisan belum terdaftar: "+hilang.join(", "));
 if(new Set(a.map(function(x){return x.id;})).size!==a.length)throw Error("Identitas lapisan ganda.");
 if(a.some(function(x){return !x.berkas||x.berkas.indexOf("\\")>=0;}))throw Error("Jalur lapisan tidak sah.");
 return Object.freeze({status:"LULUS",jumlah:a.length,lapisan:a.map(function(x){return x.id;})});
}
global.PBIntegrasiLapisanUji=Object.freeze({jalankan:jalankan});
})(typeof window!=="undefined"?window:globalThis);
