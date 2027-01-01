/* √ PUSAT AKSARA TITIK GARIS · HURUF ANGKA DAN SIMBOL */
(()=>{
 "use strict";
 const skrip=document.currentScript;
 const indeks=new URL("PB_INDEKS_AKSARA_TITIK_GARIS.json",skrip.src);
 const panel=document.getElementById("pbAksaraPanel")||document.querySelector(".pb_aksara_panel");
 if(!panel)return;
 const masukan=panel.querySelector("#pbAksaraMasukan"),hasil=panel.querySelector("#pbAksaraHasil");
 const hitung=panel.querySelector("#pbAksaraHitung"),katalog=panel.querySelector("#pbAksaraKatalog");
 const tombol=panel.querySelector("#pbAksaraKosongkan"),terapkan=panel.querySelector("#pbAksaraTerapkan");
 const sasaran=document.getElementById("berkasTab");
 let peta=new Map(),siap=false,aktif=true,pengamat=null;
 const buat=(tag,kelas,isi)=>{
  const el=document.createElement(tag);
  if(kelas)el.className=kelas;
  if(isi!==undefined)el.textContent=isi;
  return el;
 };
 function ringkas(teks){
  let karakter=0,garis=0,titik=0,tidakDikenal=0;
  for(const huruf of teks){
   if(huruf===" ")continue;
   karakter++;
   const data=peta.get(huruf);
   if(!data){tidakDikenal++;continue;}
   garis+=Number(data.garis)||0;titik+=Number(data.titik)||0;
  }
  return {karakter,garis,titik,tidakDikenal};
 }
 function gambar(teks){
  hasil.replaceChildren();
  for(const huruf of teks){
   if(huruf===" "){hasil.append(buat("span","pb_aksara_jarak"," "));continue;}
   const data=peta.get(huruf);
   if(!data){hasil.append(buat("span","pb_aksara_tanda",huruf));continue;}
   const ikon=buat("img","pb_aksara_glyph");
   ikon.src=new URL(data.berkas,indeks).href;ikon.alt=huruf;
   ikon.title=huruf+" · "+data.garis+" garis · "+data.titik+" titik";
   ikon.dataset.karakter=huruf;ikon.dataset.garis=String(data.garis);ikon.dataset.titik=String(data.titik);hasil.append(ikon);
  }
  const nilai=ringkas(teks);
  hitung.replaceChildren(
   buat("span","","_"+String(nilai.karakter).padStart(4,"0")+"_ KARAKTER"),
   buat("span","","_"+String(nilai.garis).padStart(4,"0")+"_ GARIS"),
   buat("span","","_"+String(nilai.titik).padStart(4,"0")+"_ TITIK")
  );
  if(nilai.tidakDikenal)hitung.append(buat("span","","_"+nilai.tidakDikenal+"_ SIMBOL BELUM TERDAFTAR"));
  panel.dataset.pbKarakter=String(nilai.karakter);
  panel.dataset.pbGaris=String(nilai.garis);panel.dataset.pbTitik=String(nilai.titik);
 }
 function isiKatalog(daftar){
  katalog.replaceChildren();
  const kelompok=[["huruf_besar","HURUF BESAR"],["huruf_kecil","HURUF KECIL"],["angka","ANGKA"],["titik","TITIK DAN GARIS DASAR"],["simbol_titik","RAGAM SIMBOL TITIK"],["simbol_garis","RAGAM GARIS BAWAH DAN GARIS"],["simbol_umum","TANDA BACA DAN SIMBOL UMUM"]];
  kelompok.forEach(([jenis,nama])=>{
   const isi=daftar.filter(data=>data.jenis===jenis);if(!isi.length)return;
   const bagian=buat("section","pb_aksara_kelompok");bagian.append(buat("h3","",nama));
   const kisi=buat("div","pb_aksara_katalog_grup");
   isi.forEach(data=>{
    const kartu=buat("button","pb_aksara_item");kartu.type="button";
    kartu.dataset.karakter=data.karakter;kartu.dataset.jenis=data.jenis;
    kartu.title=data.karakter+" · "+data.garis+" garis · "+data.titik+" titik";
    const ikon=buat("img","");ikon.src=new URL(data.berkas,indeks).href;ikon.alt=data.karakter;
    kartu.append(ikon,buat("small","",data.karakter));kisi.append(kartu);
   });
   bagian.append(kisi);katalog.append(bagian);
  });
 }
 const teksDiproses=new WeakSet();
 function teksAsli(node){
  if(!node.parentElement||teksDiproses.has(node))return;
  if(!node.nodeValue||!node.nodeValue.trim())return;
  const induk=node.parentElement;
  if(induk.closest("script,style,textarea,input,select,option,svg,code,pre,[contenteditable='true']"))return;
  const asli=node.nodeValue,fragmen=document.createDocumentFragment();
  let bagian="";
  for(const huruf of asli){
   const data=peta.get(huruf);
   if(!data){bagian+=huruf;continue;}
   if(bagian){fragmen.append(document.createTextNode(bagian));bagian="";}
   const ikon=buat("img","pb_aksara_inline");
   ikon.src=new URL(data.berkas,indeks).href;
   ikon.alt="";
   ikon.setAttribute("aria-hidden","true");
   ikon.dataset.pbAksaraKarakter=huruf;
   ikon.dataset.jenis=data.jenis;
   ikon.dataset.garis=String(data.garis);
   ikon.dataset.titik=String(data.titik);
   ikon.title=huruf+" · "+data.garis+" garis · "+data.titik+" titik";
   fragmen.append(ikon);
  }
  if(!fragmen.childNodes.length)return;
  if(bagian)fragmen.append(document.createTextNode(bagian));
  teksDiproses.add(node);
  node.replaceWith(fragmen);
 }
 function terapkanPadaTampilan(akar){
  if(!akar||!aktif)return;
  const penjelajah=document.createTreeWalker(akar,NodeFilter.SHOW_TEXT),daftar=[];
  while(penjelajah.nextNode())daftar.push(penjelajah.currentNode);
  daftar.forEach(teksAsli);
 }
 function pulihkanTampilan(){
  if(!sasaran)return;
  sasaran.querySelectorAll("img[data-pb-aksara-karakter]").forEach(el=>{
   el.replaceWith(document.createTextNode(el.dataset.pbAksaraKarakter||""));
  });
 }
 function aturTampilan(){
  if(!sasaran||!terapkan)return;aktif=terapkan.checked;
  if(aktif){
   terapkanPadaTampilan(sasaran);terapkan.textContent="√ Tampilan aksara aktif";
   if(!pengamat){
    pengamat=new MutationObserver(perubahan=>perubahan.forEach(item=>item.addedNodes.forEach(node=>{
     if(node.nodeType===Node.TEXT_NODE)teksAsli(node);
     else if(node.nodeType===Node.ELEMENT_NODE)terapkanPadaTampilan(node);
    })));
    pengamat.observe(sasaran,{childList:true,subtree:true});
   }
  }else{
   if(pengamat){pengamat.disconnect();pengamat=null;}
   pulihkanTampilan();terapkan.textContent="Terapkan aksara pada tampilan";
  }
 }
 async function mulai(){
  try{
   const jawaban=await fetch(indeks,{cache:"no-cache"});
   if(!jawaban.ok)throw new Error("Indeks aksara tidak dapat dibaca.");
   const data=await jawaban.json();peta=new Map(data.karakter.map(item=>[item.karakter,item]));
   siap=true;isiKatalog(data.karakter);gambar(masukan.value);
   if(terapkan&&sasaran){terapkan.checked=true;aturTampilan();}
   panel.dataset.pbStatus="aktif";panel.dataset.pbJumlah=String(data.jumlah_berkas_svg);
  }catch(gagal){
   panel.dataset.pbStatus="gagal";
   hitung.textContent="Indeks aksara belum dapat dimuat. Gunakan GitHub Pages atau peladen lokal.";
  }
 }
 masukan.addEventListener("input",()=>{if(siap)gambar(masukan.value);});
 tombol.addEventListener("click",()=>{masukan.value="";masukan.focus();gambar("");});
 if(terapkan)terapkan.addEventListener("change",aturTampilan);
 panel.addEventListener("click",acara=>{
  const kartu=acara.target.closest(".pb_aksara_item");if(!kartu||!panel.contains(kartu))return;
  const karakter=kartu.dataset.karakter;if(!karakter)return;
  masukan.value+=karakter;gambar(masukan.value);masukan.focus();
 });
 mulai();
})();