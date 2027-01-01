/* √ PENGHITUNG KOTAK EFISIEN · BACA UKURAN SEKALI, TULIS SEKALI */
(()=>{
 "use strict";
 const akar=document.getElementById("berkasTab");
 const ringkasan=document.getElementById("pbRingkasanGaris");
 if(!akar||!ringkasan)return;
 const aturan=[
  "#berkasTab",".navigasiDesktop",".navigasiJudul",".navigasiDesktop>a",
  ".navigasiStatus",".barisJudul",".pb_geometri_pusat",".pb_geometri_kepala",
  ".pb_geometri_peta",".pb_geometri_kotak",".pb_geometri_kartu",
  ".aksiPilihan",".bilahPerkakas",".lokasiAktif",".alatAtas",".jejak",
  "#daftarBerkas","#daftarBerkas>.item",
  "#daftarBerkas>.item .pb_kotak_bahasa","#pilihanPanel","#editorPanel",
  ".pb_komponen_isi",".pb_komponen_isi_grup",".pb_komponen_isi_bawah",
  ".pb_ringkasan_garis",".tombol",".ikonPerkakas",".pb_geometri_node"
 ];
 const format=nilai=>"_"+String(nilai).padStart(4,"0")+"_";
 const sisi=ukuran=>Math.max(1,Math.ceil(ukuran/12));
 const sudahDiamati=new WeakSet();
 let tertunda=false;
 let jumlahElemen=[];
 const ukuranPengamat=typeof ResizeObserver==="function"
  ?new ResizeObserver(()=>jadwalkan()):null;
 function pilih(){
  const kumpulan=new Set();
  aturan.forEach(pola=>akar.querySelectorAll(pola).forEach(item=>kumpulan.add(item)));
  return [...kumpulan];
 }
 function amati(item){
  if(!ukuranPengamat||sudahDiamati.has(item))return;
  sudahDiamati.add(item);
  ukuranPengamat.observe(item);
 }
 function labelUntuk(item){
  let label=item.querySelector(":scope > .pb_garis_jumlah");
  if(!label){
   label=document.createElement("span");
   label.className="pb_garis_jumlah";
   label.setAttribute("aria-hidden","true");
   item.append(label);
  }
  return label;
 }
 function perbarui(){
  tertunda=false;
  const elemen=pilih();
  const bacaan=elemen.map(item=>{
   amati(item);
   const kotak=item.getBoundingClientRect();
   const garis=kotak.width&&kotak.height
    ?sisi(kotak.width)*2+sisi(kotak.height)*2:0;
   return {item,garis,label:null};
  });
  let totalGaris=0;
  bacaan.forEach(data=>{
   totalGaris+=data.garis;
   data.label=labelUntuk(data.item);
  });
  bacaan.forEach(data=>{
   const teks=format(data.garis);
   if(data.label.textContent!==teks)data.label.textContent=teks;
   data.item.dataset.pbJumlahGaris=String(data.garis);
  });
  const totalTitik=totalGaris*2;
  const totalBagian=bacaan.length;
  const angka=[
   [format(totalGaris),"GARIS"],
   [format(totalTitik),"TITIK"],
   [format(totalBagian),"BAGIAN"]
  ];
  ringkasan.querySelectorAll(".pb_ringkasan_nilai").forEach((unsur,indeks)=>{
   if(!angka[indeks])return;
   const isi=angka[indeks][0]+" "+angka[indeks][1];
   if(unsur.textContent!==isi)unsur.textContent=isi;
  });
  ringkasan.dataset.pbGaris=String(totalGaris);
  ringkasan.dataset.pbTitik=String(totalTitik);
  ringkasan.dataset.pbBagian=String(totalBagian);
 }
 function jadwalkan(){
  if(tertunda)return;
  tertunda=true;
  requestAnimationFrame(perbarui);
 }
 const perubahan=new MutationObserver(perubahanList=>{
  const perubahanNyata=perubahanList.some(perubahanItem=>
   [...perubahanItem.addedNodes,...perubahanItem.removedNodes].some(node=>{
    if(node.nodeType!==1)return node.nodeType===3&&node.textContent.trim().length>0;
    return !node.classList.contains("pb_garis_jumlah");
   })
  );
  if(perubahanNyata)jadwalkan();
 });
 perubahan.observe(akar,{childList:true,subtree:true});
 window.addEventListener("resize",jadwalkan,{passive:true});
 window.addEventListener("pageshow",jadwalkan);
 document.addEventListener("pb_berkas_diperbarui",jadwalkan);
 jadwalkan();
})();