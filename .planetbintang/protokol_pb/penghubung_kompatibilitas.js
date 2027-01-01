/* Penghubung kompatibilitas Protokol PB dengan sistem akar terdahulu. */
(function(global){
'use strict';
const mesin=global.PB;
const konfigurasiLama=global.PB_KONFIGURASI||null;
const aturanLama=global.PB_ATURAN_ALAMAT||null;
const pemetaanLama=global.PB_PEMETAAN_RUTE||null;
const namaPeristiwa='pb:integrasi:siap';
function uraikan(alamat){
 if(!mesin||typeof mesin.uraiAlamat!=='function')throw new Error('Mesin inti Protokol PB belum tersedia.');
 return mesin.uraiAlamat(alamat);
}
function buka(alamat,ustaw){
 const hasil=uraikan(alamat);
 if(ustaw&&ustaw.hanyaAnalisis)return hasil;
 if(!hasil.alamatTujuan)throw new Error('Mesin PB tidak menghasilkan alamat tujuan.');
 const doc=global.document;
 if(doc&&doc.location&&typeof doc.location.assign==='function')doc.location.assign(hasil.alamatTujuan);
 return hasil;
}
function periksaKompatibilitas(){
 const hasil=[
  {nama:'Mesin PB baru',siap:Boolean(mesin&&mesin.versi)},
  {nama:'Konfigurasi lama',siap:Boolean(konfigurasiLama)},
  {nama:'Aturan alamat lama',siap:Boolean(aturanLama)},
  {nama:'Pemetaan rute lama',siap:Boolean(pemetaanLama)}
 ];
 return Object.freeze({siap:hasil[0].siap,waktu:new Date().toISOString(),komponen:Object.freeze(hasil),catatan:'Komponen lama dipertahankan; ketidaktersediaan komponen opsional tidak menghentikan mesin inti.'});
}
const penghubung=Object.freeze({versi:'1.0.0',uraiAlamat:uraikan,bukaAlamat:buka,periksa:periksaKompatibilitas});
Object.defineProperty(global,'PB_PENGHUBUNG',{value:penghubung,configurable:true,enumerable:true,writable:false});
if(mesin&&typeof mesin.kirim==='function')mesin.kirim(namaPeristiwa,periksaKompatibilitas());
if(global.document){
 const el=global.document.getElementById('statusSistem');
 if(el){el.dataset.pbIntegrasi='aktif';el.title='Mesin PB dan lapisan kompatibilitas telah dimuat.';}
}
})(window);
