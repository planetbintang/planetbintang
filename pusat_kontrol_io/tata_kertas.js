/* PENGATUR TATA LETAK, KOMPONEN, TRANSPORT DAN PELACAKAN KERTAS */
"use strict";
(()=>{
const $=id=>document.getElementById(id), jejak=[], komponen=[];
const bawaan={kepala:{posisi:"atas",ukuran:18},tubuh:{posisi:"tengah",ukuran:14},kaki:{posisi:"bawah",ukuran:12},lebar:640,tinggi:420,cahaya:100,warnaLatar:"#ffffff",warnaTeks:"#18324b",sudut:"persegi",transport:"diam"};
let indeks=0;
const kunci="planetbintang_tampilan_kertas_jejak";
const lapor=(bagian,aksi,hasil="tersimpan")=>{
 const d=new Date(),x={indeks:++indeks,waktu:d.toLocaleTimeString("id-ID",{hour12:false}),bagian,aksi,hasil};
 jejak.unshift(x);if(jejak.length>80)jejak.pop();renderJejak();
 try{localStorage.setItem(kunci,JSON.stringify(jejak));}catch{}
 window.dispatchEvent(new CustomEvent("planetbintang:tampilan",{detail:x}));
};
function renderJejak(){
 const t=$("jejakTampilanKertas");t.replaceChildren();
 if(!jejak.length){const r=t.insertRow(),c=r.insertCell();c.colSpan=5;c.textContent="Belum ada perubahan.";}
 jejak.slice(0,30).forEach(x=>{const r=t.insertRow();[x.indeks,x.waktu,x.bagian,x.aksi,x.hasil].forEach(v=>{const c=r.insertCell();c.textContent=String(v);});});
 $("jumlahJejakTampilan").textContent=jejak.length+" JEJAK";
}
function muatJejak(){try{const a=JSON.parse(localStorage.getItem(kunci)||"[]");if(Array.isArray(a)){jejak.push(...a.slice(0,80));indeks=jejak.reduce((m,x)=>Math.max(m,Number(x.indeks)||0),0);}}catch{}renderJejak();}
function konfigurasi(){
 return {kepala:{posisi:$("posisiKepala").value,ukuran:Number($("ukuranKepala").value)},tubuh:{posisi:$("posisiTubuh").value,ukuran:Number($("ukuranTubuh").value)},kaki:{posisi:$("posisiKaki").value,ukuran:Number($("ukuranKaki").value)},lebar:Number($("lebarKertas").value),tinggi:Number($("tinggiKertas").value),cahaya:Number($("cahayaKertas").value),warnaLatar:$("warnaLatarKertas").value,warnaTeks:$("warnaTeksKertas").value,sudut:$("sudutKertas").value,transport:$("transportKertas").value,komponen:komponen.map(x=>({...x}))};
}
function isiForm(c){
 $("posisiKepala").value=c.kepala.posisi;$("ukuranKepala").value=c.kepala.ukuran;
 $("posisiTubuh").value=c.tubuh.posisi;$("ukuranTubuh").value=c.tubuh.ukuran;
 $("posisiKaki").value=c.kaki.posisi;$("ukuranKaki").value=c.kaki.ukuran;
 $("lebarKertas").value=c.lebar;$("tinggiKertas").value=c.tinggi;$("cahayaKertas").value=c.cahaya;
 $("warnaLatarKertas").value=c.warnaLatar;$("warnaTeksKertas").value=c.warnaTeks;$("sudutKertas").value=c.sudut;$("transportKertas").value=c.transport;
 komponen.splice(0,komponen.length,...(c.komponen||[]));gambarKomponen();
}
function posisi(el,nilai){
 el.classList.remove("posisi_kertas_kiri","posisi_kertas_tengah","posisi_kertas_kanan");
 el.classList.add("posisi_kertas_"+(nilai==="kiri"?"kiri":nilai==="kanan"?"kanan":"tengah"));
 el.style.alignItems=nilai==="kiri"?"flex-start":nilai==="kanan"?"flex-end":"center";
 el.style.justifyContent=nilai==="atas"?"flex-start":nilai==="bawah"?"flex-end":"center";
 el.style.textAlign=nilai==="kiri"?"left":nilai==="kanan"?"right":"center";
}
function buatKomponen(x){
 const wadah=document.createElement("div");wadah.className="komponen_kertas";
 const jenis=x.jenis,isi=String(x.isi||"");
 if(jenis==="gambar"||jenis==="video"||jenis==="film"){
  let u;try{u=new URL(isi,location.href);}catch{wadah.textContent="Alamat media tidak sah";return wadah;}
  if(!["http:","https:"].includes(u.protocol)){wadah.textContent="Media harus memakai HTTP atau HTTPS";return wadah;}
  if(jenis==="gambar"){const img=document.createElement("img");img.src=u.href;img.alt="Gambar kertas";img.loading="lazy";wadah.append(img);}
  else {const v=document.createElement("video");v.src=u.href;v.controls=true;v.preload="metadata";v.setAttribute("aria-label",jenis==="film"?"Film kertas":"Video kertas");wadah.append(v);}
 }else if(jenis==="tabel"){
  const t=document.createElement("table"),tb=t.createTBody(),baris=Math.min(200,Math.max(1,x.baris||1)),kolom=Math.min(24,Math.max(1,x.kolom||1));
  for(let i=0;i<baris;i++){const r=tb.insertRow();for(let j=0;j<kolom;j++){const c=r.insertCell();c.textContent=i===0?"Kolom "+(j+1):"Baris "+(i+1)+" · "+(j+1);}}
  wadah.append(t);
 }else{wadah.textContent=isi;}
 return wadah;
}
function gambarKomponen(){
 const t=$("pratinjauTubuh");t.replaceChildren();
 const kepala=$("pratinjauKepala"),kaki=$("pratinjauKaki");
 kepala.replaceChildren(document.createTextNode("KEPALA KERTAS"));
 kaki.replaceChildren(document.createTextNode("KAKI KERTAS"));
 komponen.forEach(x=>{const target=x.bagian==="kepala"?kepala:x.bagian==="kaki"?kaki:t;target.append(buatKomponen(x));});
}
function terapkan(){
 const c=konfigurasi(),p=$("pratinjauKertasLengkap"),h=$("pratinjauKepala"),t=$("pratinjauTubuh"),f=$("pratinjauKaki");
 if(c.lebar<160||c.lebar>1600||c.tinggi<160||c.tinggi>2400)throw Error("Ukuran kertas di luar batas.");
 p.style.width="min(100%, "+c.lebar+"px)";p.style.minHeight=c.tinggi+"px";p.style.background=c.warnaLatar;p.style.color=c.warnaTeks;p.style.filter="brightness("+c.cahaya/100+")";
 p.classList.toggle("sudut_kertas_lancip",c.sudut==="lancip");
 [ [h,c.kepala],[t,c.tubuh],[f,c.kaki] ].forEach(([el,b])=>{el.style.fontSize=b.ukuran+"px";posisi(el,b.posisi);});
 const arah={diam:"TETAP",atas_bawah:"KEPALA → TUBUH → KAKI",bawah_atas:"KAKI → TUBUH → KEPALA",kiri_kanan:"KIRI → TENGAH → KANAN",kanan_kiri:"KANAN → TENGAH → KIRI"};
 p.style.display="flex";
 p.style.flexDirection=c.transport==="kiri_kanan"?"row":c.transport==="kanan_kiri"?"row-reverse":c.transport==="bawah_atas"?"column-reverse":"column";
 [h,t,f].forEach(el=>{el.style.flex="1 1 auto";});
 h.style.flexGrow="0";f.style.flexGrow="0";
 p.dataset.transport=c.transport;
 $("statusTampilanKertas").textContent=arah[c.transport];
 gambarKomponen();
 return c;
}
function ambilTerpilih(){const id=$("pilihKertas").value;if(!id)throw Error("Pilih kertas terlebih dahulu.");return id;}
$("tambahKomponenKertas").addEventListener("click",()=>{
 const jenis=$("jenisKomponenKertas").value,isi=$("isiKomponenKertas").value.trim();
 if(!isi){$("pesanTampilanKertas").textContent="Isi komponen atau alamat media wajib diisi.";return;}
 const x={jenis,isi,bagian:$("bagianKomponenKertas").value,kolom:Number($("kolomKomponenKertas").value),baris:Number($("barisKomponenKertas").value)};
 komponen.push(x);gambarKomponen();lapor(x.bagian,"tambah komponen "+jenis);$("isiKomponenKertas").value="";$("pesanTampilanKertas").textContent="Komponen ditambahkan ke pratinjau. Simpan pengaturan untuk merekamnya pada kertas.";
});
$("simpanTampilanKertas").addEventListener("click",()=>{
 try{const id=ambilTerpilih(),c=terapkan();if(!window.SistemKertas||!window.SistemKertas.aturTampilan)throw Error("Kernel kertas belum siap.");window.SistemKertas.aturTampilan(id,c);lapor("kepala_tubuh_kaki","simpan tata letak kertas "+id);$("pesanTampilanKertas").textContent="Pengaturan kepala, tubuh, kaki, komponen, ukuran, cahaya, warna, sudut, dan transport tersimpan."; }
 catch(e){$("pesanTampilanKertas").textContent="Pengaturan belum tersimpan: "+e.message;}
});
$("resetTampilanKertas").addEventListener("click",()=>{isiForm(bawaan);terapkan();lapor("seluruh_bagian","atur ulang pratinjau");$("pesanTampilanKertas").textContent="Pratinjau diatur ulang. Simpan untuk menerapkan pada kertas terpilih.";});
["posisiKepala","ukuranKepala","posisiTubuh","ukuranTubuh","posisiKaki","ukuranKaki","lebarKertas","tinggiKertas","cahayaKertas","warnaLatarKertas","warnaTeksKertas","sudutKertas","transportKertas"].forEach(id=>$(id).addEventListener("change",()=>{try{terapkan();lapor(id,"ubah pengaturan");}catch(e){$("pesanTampilanKertas").textContent=e.message;}}));
$("pilihKertas").addEventListener("change",()=>{
 const daftar=window.SistemKertas?.daftar?.()||[],x=daftar.find(v=>v.id===$("pilihKertas").value);
 isiForm(x?.tampilan||bawaan);terapkan();$("pesanTampilanKertas").textContent=x?"Pengaturan kertas "+x.indeks+" dimuat.":"Pilih kertas untuk mengatur tampilan.";
});
window.addEventListener("planetbintang:kertas",e=>{if(e.detail?.aksi==="buat_kertas")lapor("direktori_kertas","kertas baru "+(e.detail.indeks||""))});
muatJejak();isiForm(bawaan);terapkan();
window.PengaturanTampilanKertas=Object.freeze({pratinjau:terapkan,jejak:()=>jejak.map(x=>({...x})),konfigurasi});
})();