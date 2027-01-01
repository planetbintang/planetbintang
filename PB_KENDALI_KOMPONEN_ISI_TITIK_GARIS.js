/* √ KENDALI KOMPONEN ISI BERKAS · TITIK DAN GARIS BAWAH */
(()=>{
 "use strict";
 const cari=id=>document.getElementById(id);
 const contoh={
  teks_titik:". a . b . c",
  angka_titik:"0.1.2.3.4.5",
  simbol_titik:". : ; · • ∴",
  teks_garis:"A_B_C_D_E",
  angka_garis:"0_1_2_3_4",
  simbol_garis:"_ . _ + _ x _"
 };
 const nama={
  teks_titik:"Pola teks bertitik",
  angka_titik:"Pola angka bertitik",
  simbol_titik:"Pola simbol bertitik",
  teks_garis:"Pola teks bergaris bawah",
  angka_garis:"Pola angka bergaris bawah",
  simbol_garis:"Pola simbol bergaris bawah"
 };
 function sisipkan(area,isi){
  if(!area)return false;
  const awal=Number.isInteger(area.selectionStart)?area.selectionStart:area.value.length;
  const akhir=Number.isInteger(area.selectionEnd)?area.selectionEnd:awal;
  const sebelum=area.value.slice(0,awal);
  const sesudah=area.value.slice(akhir);
  const perluBaris=sebelum.length>0&&!sebelum.endsWith("\n");
  const teks=(perluBaris?"\n":"")+isi;
  area.value=sebelum+teks+sesudah;
  const posisi=sebelum.length+teks.length;
  area.focus();
  area.setSelectionRange(posisi,posisi);
  area.dispatchEvent(new Event("input",{bubbles:true}));
  return true;
 }
 function pasangTombol(){
  const area=cari("editorIsi");
  document.querySelectorAll("[data_pb_sisipkan]").forEach(tombol=>{
   if(tombol.dataset.pbSiap==="ya")return;
   tombol.dataset.pbSiap="ya";
   tombol.addEventListener("click",()=>{
    const kunci=tombol.dataset.pbSisipkan;
    if(!Object.prototype.hasOwnProperty.call(contoh,kunci))return;
    if(!area)return;
    sisipkan(area,contoh[kunci]);
    const pesan=cari("editorPesan");
    if(pesan)pesan.textContent=nama[kunci]+" disisipkan. Simpan untuk menerapkan perubahan.";
   });
  });
 }
 function pasangPintasan(){
  const area=cari("editorIsi");
  if(!area||area.dataset.pbPintasan==="ya")return;
  area.dataset.pbPintasan="ya";
  area.addEventListener("keydown",event=>{
   if(!(event.ctrlKey||event.metaKey)||!event.shiftKey)return;
   const kunci=event.key.toLowerCase();
   const daftar={t:"teks_titik",a:"angka_titik",s:"simbol_titik",g:"teks_garis",n:"angka_garis",m:"simbol_garis"};
   const pola=daftar[kunci];
   if(!pola)return;
   event.preventDefault();
   sisipkan(area,contoh[pola]);
   const pesan=cari("editorPesan");
   if(pesan)pesan.textContent=nama[pola]+" disisipkan.";
  });
 }
 function mulai(){
  pasangTombol();
  pasangPintasan();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai,{once:true});
 else mulai();
})();
