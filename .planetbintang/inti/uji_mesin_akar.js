/* Pengujian mandiri mesin akar dan registri PlanetBintang. Jalankan setelah memuat mesin_akar.js dan registri_sistem.js. */
(function(akar){
"use strict";
function tegas(kondisi,pesan){if(!kondisi)throw new Error("UJI GAGAL: "+pesan);}
function sama(a,b,pesan){tegas(Object.is(a,b),pesan+"; diharapkan "+String(b)+", diperoleh "+String(a));}
function gagal(fungsi,pesan){let terjadi=false;try{fungsi();}catch(_){terjadi=true;}tegas(terjadi,pesan);}
function jalankan(){
 const akarPB=akar.PB&&akar.PB.akar;
 if(!akarPB)throw new Error("Mesin akar belum dimuat.");
 const hasil=[];
 function uji(nama,f){try{f();hasil.push({nama,status:"LULUS"});}catch(e){hasil.push({nama,status:"GAGAL",pesan:e.message});}}
 uji("biner nol",()=>sama(akarPB.biner.keBiner(0),"0","Biner nol"));
 uji("biner positif",()=>sama(akarPB.biner.keBiner(42),"101010","Biner 42"));
 uji("lebar biner",()=>sama(akarPB.biner.keBiner(5,8),"00000101","Lebar biner"));
 uji("biner balik",()=>sama(akarPB.biner.dariBiner("101010"),42,"Konversi balik"));
 uji("biner panjang",()=>tegas(akarPB.biner.validasi("010101"),"Validasi biner"));
 uji("biner invalid",()=>tegas(!akarPB.biner.validasi("012"),"Penolakan digit lain"));
 uji("operasi DAN",()=>sama(akarPB.biner.operasiBit(6,3,"DAN"),2,"Operasi DAN"));
 uji("operasi ATAU",()=>sama(akarPB.biner.operasiBit(6,3,"ATAU"),7,"Operasi ATAU"));
 uji("operasi XOR",()=>sama(akarPB.biner.operasiBit(6,3,"XOR"),5,"Operasi XOR"));
 uji("tambah biner",()=>sama(akarPB.biner.tambah("1010","0011").hasil,"1101","Penjumlahan biner"));
 uji("tambah biner limpahan",()=>tegas(akarPB.biner.tambah("1111","0001").limpahan,"Deteksi limpahan"));
 uji("aritmetika tambah",()=>sama(akarPB.aritmetika.hitung("tambah",19,23),42,"Tambah"));
 uji("aritmetika kurang",()=>sama(akarPB.aritmetika.hitung("kurang",19,23),-4,"Kurang"));
 uji("aritmetika kali",()=>sama(akarPB.aritmetika.hitung("kali",7,6),42,"Kali"));
 uji("aritmetika bagi",()=>sama(akarPB.aritmetika.hitung("bagi",42,6),7,"Bagi"));
 uji("aritmetika sisa",()=>sama(akarPB.aritmetika.hitung("sisa",17,5),2,"Sisa"));
 uji("FPB",()=>sama(akarPB.aritmetika.fpb(84,30),6,"FPB"));
 uji("KPK",()=>sama(akarPB.aritmetika.kpk(12,18),36,"KPK"));
 uji("pembagian nol",()=>gagal(()=>akarPB.aritmetika.hitung("bagi",1,0),"Pembagian nol"));
 uji("operasi tak dikenal",()=>gagal(()=>akarPB.aritmetika.hitung("akar",2,3),"Operasi tak dikenal"));
 uji("alamat titik",()=>sama(akarPB.alamat.urai(".").tujuan,"https://planetbintang.github.io/","Alamat titik"));
 uji("alamat pb planetbintang",()=>sama(akarPB.alamat.urai("pb://planetbintang").tujuan,"https://planetbintang.github.io/","Alamat PB"));
 uji("alamat github pages",()=>sama(akarPB.alamat.urai("pb://planetbintang.github.io").tujuan,"https://planetbintang.github.io/","Alamat Pages"));
 uji("alamat domain com",()=>sama(akarPB.alamat.urai("pb://planetbintang.com").tujuan,"https://planetbintang.com/","Alamat domain"));
 uji("alamat com planetbintang",()=>sama(akarPB.alamat.urai("pb://com.planetbintang").tujuan,"https://planetbintang.com/","Alamat alias"));
 uji("tolak host PB asing",()=>gagal(()=>akarPB.alamat.urai("pb://asing.invalid"),"Host asing"));
 uji("tolak lintas akar",()=>gagal(()=>akarPB.alamat.urai("pb://planetbintang/../rahasia"),"Jalur keluar akar"));
 uji("pemeriksaan inti",()=>sama(akarPB.periksa().status,"LULUS","Pemeriksaan inti"));
 if(akar.PB.registriSistem){
  const r=akar.PB.registriSistem;
  uji("registri muat inti",()=>tegas(r.muatInti().jumlah>=7,"Registri inti"));
  uji("registri urutan dependensi",()=>tegas(r.urutan().indexOf("mesin_akar")<r.urutan().indexOf("antarmuka_utama"),"Urutan dependensi"));
  uji("registri ambil",()=>tegas(!!r.ambil("mesin_akar"),"Ambil komponen"));
  uji("registri status",()=>sama(r.periksa().status,"LULUS","Status registri"));
 }
 const ringkasan={jumlah:hasil.length,lulus:hasil.filter(x=>x.status==="LULUS").length,gagal:hasil.filter(x=>x.status==="GAGAL").length,hasil};
 if(akar.console)akar.console.info("[PLANETBINTANG] Hasil pengujian",ringkasan);
 if(typeof akar.dispatchEvent==="function"&&typeof akar.CustomEvent==="function")akar.dispatchEvent(new CustomEvent("pb:uji:selesai",{detail:ringkasan}));
 return ringkasan;
}
if(!akar.PB)throw new Error("Protokol PB belum dimuat.");akar.PB.jalankanPengujian=jalankan;
})(globalThis);
