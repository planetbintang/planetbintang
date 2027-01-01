/* PB FILE MANAGER √ · KENDALI INTERAKSI TAMBAHAN */
(()=>{
 "use strict";
 const ambil=id=>document.getElementById(id);
 const ruang=ambil("daftarBerkas");
 if(!ruang)return;
 let menu=null;
 const tutupMenu=()=>{if(menu){menu.remove();menu=null}};
 const pilihBaris=baris=>{baris?.click();baris?.scrollIntoView({block:"nearest",behavior:"smooth"})};
 const tombolAksi=(id)=>{const el=ambil(id);if(el&&!el.disabled)el.click()};
 function buatMenu(x,y,baris){
  tutupMenu();
  const nama=baris.querySelector(".namaItem")?.textContent?.trim()||"Item";
  menu=document.createElement("div");menu.className="pb_menu_konteks";menu.setAttribute("role","menu");
  const tindakan=[
   ["Buka atau pilih","bukaBerkas"],
   ["Ubah nama","ubahNama"],
   ["Pindahkan","pindahBerkas"],
   ["Tambah atau hapus favorit","favoritBerkas"],
   ["Unduh","unduhBerkas"],
   ["Hapus","hapusBerkas"]
  ];
  tindakan.forEach(([label,id])=>{
   const b=document.createElement("button");b.type="button";b.textContent=label;b.setAttribute("role","menuitem");
   b.addEventListener("click",()=>{tutupMenu();tombolAksi(id)});menu.append(b);
  });
  document.body.append(menu);
  const lebar=205,tinggi=255;
  menu.style.left=Math.max(8,Math.min(x,innerWidth-lebar-8))+"px";
  menu.style.top=Math.max(8,Math.min(y,innerHeight-tinggi-8))+"px";
 }
 ruang.addEventListener("contextmenu",event=>{
  const baris=event.target.closest(".item");if(!baris)return;
  event.preventDefault();pilihBaris(baris);buatMenu(event.clientX,event.clientY,baris);
 });
 document.addEventListener("pointerdown",event=>{if(menu&&!menu.contains(event.target))tutupMenu()});
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){tutupMenu();return}
  const tag=document.activeElement?.tagName;
  const sedangMengetik=tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||document.activeElement?.isContentEditable;
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="f"){
   event.preventDefault();ambil("cariBerkas")?.focus();return;
  }
  if(sedangMengetik)return;
  if(event.altKey&&event.key==="ArrowLeft"){event.preventDefault();tombolAksi("folderKembali")}
  if(event.altKey&&event.key==="ArrowRight"){event.preventDefault();tombolAksi("folderMaju")}
  if(event.altKey&&event.key==="ArrowUp"){event.preventDefault();tombolAksi("folderNaik")}
  if((event.ctrlKey||event.metaKey)&&event.shiftKey&&event.key.toLowerCase()==="n"){
   event.preventDefault();tombolAksi("folderBaru");
  }
  if(event.key==="Enter"&&document.querySelector(".itemTerpilih"))tombolAksi("bukaBerkas");
  if(event.key==="Delete"&&document.querySelector(".itemTerpilih"))tombolAksi("hapusBerkas");
 });
 ruang.addEventListener("dblclick",event=>{
  const baris=event.target.closest(".item");if(!baris)return;
  const aksi=baris.querySelector("button");
  if(aksi?.textContent==="Buka")aksi.click();
  else{pilihBaris(baris);tombolAksi("bukaBerkas")}
 });
 ["dragenter","dragover"].forEach(jenis=>ruang.addEventListener(jenis,event=>{
  if(!event.dataTransfer?.types?.includes("Files"))return;
  event.preventDefault();ruang.classList.add("pb_drop_aktif");
 }));
 ["dragleave","drop"].forEach(jenis=>ruang.addEventListener(jenis,event=>{
  if(jenis==="drop"&&event.dataTransfer?.files?.length){
   event.preventDefault();
   const input=ambil("unggahFile");
   if(input){
    try{input.files=event.dataTransfer.files;input.dispatchEvent(new Event("change",{bubbles:true}))}
    catch(error){console.warn("Unggah seret dan lepas tidak tersedia",error)}
   }
  }
  ruang.classList.remove("pb_drop_aktif");
 }));
 document.addEventListener("visibilitychange",()=>{if(document.hidden)tutupMenu()});
 const cari=ambil("cariBerkas");
 if(cari)cari.setAttribute("aria-label","Cari folder dan berkas");
 ruang.setAttribute("aria-label","Daftar folder dan berkas. Klik untuk memilih, klik dua kali untuk membuka, atau klik kanan untuk tindakan.");
})();

/* Komponen editor terpisah dimuat dari indeks utama. */
