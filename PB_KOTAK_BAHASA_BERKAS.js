/* √ PUSAT BAHASA KOTAK BERKAS · . DAN _ */
(()=>{
 "use strict";
 const ambil=id=>document.getElementById(id);
 const ruang=ambil("daftarBerkas");
 if(!ruang)return;
 const buat=(nama,kelas,teks)=>{
  const unsur=document.createElement(nama);
  unsur.className=kelas;
  unsur.textContent=teks;
  return unsur;
 };
 const ambilJenis=baris=>{
  const ikon=baris.querySelector(".jenisIkon")?.textContent?.trim();
  return ikon==="▰"?"FOLDER":"BERKAS";
 };
 const ambilNama=baris=>{
  const judul=baris.querySelector(".namaItem > span:not(.jenisIkon)");
  return judul?.textContent?.trim()||"TANPA_NAMA";
 };
 const nomor=(nilai)=>{
  const angka=String(nilai).padStart(4,"0");
  return "."+angka+".";
 };
 function buatKotak(baris,urutan){
  const nama=baris.querySelector(".namaItem");
  if(!nama)return;
  let kotak=nama.querySelector(".pb_kotak_bahasa");
  if(!kotak){
   kotak=buat("span","pb_kotak_bahasa","");
   kotak.setAttribute("aria-label","Kode teks dan angka pola titik dan garis bawah");
   const barisAtas=buat("span","pb_kotak_bahasa_baris","");
   const nomorEl=buat("span","pb_kotak_bahasa_nomor","");
   const jenisEl=buat("span","pb_kotak_bahasa_jenis","");
   const tandaEl=buat("span","pb_kotak_bahasa_tanda","√");
   barisAtas.append(nomorEl,jenisEl,tandaEl);
   const barisBawah=buat("span","pb_kotak_bahasa_baris","");
   const namaEl=buat("span","pb_kotak_bahasa_nama","");
   barisBawah.append(namaEl);
   kotak.append(barisAtas,barisBawah);
   nama.append(kotak);
  }
  const isi=kotak.querySelectorAll(".pb_kotak_bahasa_baris");
  if(isi.length!==2)return;
  const nomorEl=isi[0].querySelector(".pb_kotak_bahasa_nomor");
  const jenisEl=isi[0].querySelector(".pb_kotak_bahasa_jenis");
  const namaEl=isi[1].querySelector(".pb_kotak_bahasa_nama");
  const jenis=ambilJenis(baris);
  const teks=ambilNama(baris);
  nomorEl.textContent=nomor(urutan);
  jenisEl.textContent="_"+jenis+"_";
  namaEl.textContent="._"+teks+"_ .";
  namaEl.title="._"+teks+"_ .";
  kotak.dataset.pbJenis=jenis.toLowerCase();
  kotak.dataset.pbNomor=String(urutan);
 }
 function perbarui(){
  const daftar=[...ruang.querySelectorAll(":scope > .item")];
  daftar.forEach((baris,index)=>buatKotak(baris,index+1));
  ruang.dataset.pbBahasaAktif="√";
 }
 let jadwal=false;
 const pengamat=new MutationObserver(()=>{
  if(jadwal)return;
  jadwal=true;
  queueMicrotask(()=>{
   jadwal=false;
   perbarui();
  });
 });
 pengamat.observe(ruang,{childList:true});
 perbarui();
 window.addEventListener("pageshow",perbarui);
 document.addEventListener("pb_berkas_diperbarui",perbarui);
})();
