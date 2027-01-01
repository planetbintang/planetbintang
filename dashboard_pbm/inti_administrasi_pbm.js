/* √ PBM | Inti administrasi lintas halaman
   Modul ini hanya memperkuat antarmuka. Data nyata tetap memerlukan API server. */
(function(){
"use strict";
if(window.__PBM_ADMIN_INTI__)return;
window.__PBM_ADMIN_INTI__=true;
const pilih=(s,p=document)=>Array.from(p.querySelectorAll(s));
const buat=(tag,kelas,teks)=>{const e=document.createElement(tag);if(kelas)e.className=kelas;if(teks!==undefined)e.textContent=teks;return e};
let waktuStatus;
function kabar(teks){
 let lama=document.querySelector(".pbm_admin_status");
 if(lama)lama.remove();
 const e=buat("div","pbm_admin_status",teks);
 e.setAttribute("role","status");e.setAttribute("aria-live","polite");
 document.body.append(e);
 clearTimeout(waktuStatus);waktuStatus=setTimeout(()=>e.remove(),3200);
}
function alamatAkar(){
 const p=location.pathname.split("/");
 const i=p.indexOf("dashboard_pbm");
 return i<0?"./":"/"+p.slice(1,i+1).join("/")+"/";
}
function pasangBilah(){
 const utama=document.querySelector("main")||document.body;
 if(document.querySelector(".pbm_admin_bilah"))return;
 const bilah=buat("section","pbm_admin_bilah");
 bilah.setAttribute("aria-label","Kendali administrasi PBM");
 const ident=buat("div","pbm_admin_identitas");
 ident.append(buat("span","pbm_admin_tanda","√"));
 const nama=buat("span","", "PBM · PUSAT KENDALI");
 ident.append(nama);
 const kendali=buat("div","pbm_admin_kendali");
 const cari=buat("input","pbm_admin_cari");
 cari.type="search";cari.placeholder="Cari menu atau isi halaman…";
 cari.setAttribute("aria-label","Cari isi halaman");
 cari.autocomplete="off";
 const cetak=buat("button","pbm_admin_tombol","Cetak");
 cetak.type="button";cetak.onclick=()=>window.print();
 const beranda=buat("a","pbm_admin_tombol","Beranda PBM");
 beranda.href=alamatAkar()+"indeks.html";
 kendali.append(cari,cetak,beranda);bilah.append(ident,kendali);
 utama.insertBefore(bilah,utama.firstChild);
 cari.addEventListener("input",()=>saring(cari.value));
}
function saring(kata){
 const q=kata.trim().toLocaleLowerCase("id");
 const sasaran=pilih(".menu,.butir,.card,.tile,.item,article,details");
 let tampil=0;
 sasaran.forEach(el=>{
  const cocok=!q||el.textContent.toLocaleLowerCase("id").includes(q);
  el.classList.toggle("pbm_admin_sembunyi",!cocok);
  if(cocok)tampil++;
 });
 let info=document.getElementById("pbm_admin_hasil_cari");
 if(!info){info=buat("p","pbm_admin_kosong");info.id="pbm_admin_hasil_cari";const b=document.querySelector(".pbm_admin_bilah");b.after(info)}
 info.textContent=q?(tampil+" bagian ditemukan untuk “"+kata+"”."):"";
 info.hidden=!q;
}
function jejak(){
 const main=document.querySelector("main");
 if(!main||document.querySelector(".pbm_admin_jejak"))return;
 const nama=document.title.replace(/\s*[|·].*$/,"").trim();
 const nav=buat("nav","pbm_admin_jejak");
 nav.setAttribute("aria-label","Jejak halaman");
 const a=buat("a","","PBM");a.href=alamatAkar()+"indeks.html";
 const pemisah=buat("span","","›");
 const kini=buat("span","",nama||"Halaman administrasi");
 nav.append(a,pemisah,kini);
 const bilah=document.querySelector(".pbm_admin_bilah");
 if(bilah)bilah.after(nav);else main.insertBefore(nav,main.firstChild);
}
function siapkanTabel(){
 pilih("table").forEach(t=>{
  if(t.closest(".pbm_admin_tabel_bungkus"))return;
  const bungkus=buat("div","pbm_admin_tabel_bungkus");
  t.parentNode.insertBefore(bungkus,t);bungkus.append(t);
  pilih("th",t).forEach(th=>{th.title="Pilih untuk mengurutkan";th.tabIndex=0;th.classList.add("pbm_admin_fokus")});
  const urut=(th)=>{
   const indeks=Array.from(th.parentNode.children).indexOf(th);
   const badan=t.tBodies[0];if(!badan)return;
   const baris=Array.from(badan.rows);const naik=th.dataset.urut!=="naik";
   baris.sort((a,b)=>{
    const x=(a.cells[indeks]?.textContent||"").trim();
    const y=(b.cells[indeks]?.textContent||"").trim();
    const nx=Number(x.replace(/[^0-9,.-]/g,"").replace(",","."));
    const ny=Number(y.replace(/[^0-9,.-]/g,"").replace(",","."));
    return Number.isFinite(nx)&&Number.isFinite(ny)&&x!==""&&y!==""?(nx-ny)*(naik?1:-1):x.localeCompare(y,"id")*(naik?1:-1);
   });
   baris.forEach(r=>badan.append(r));th.dataset.urut=naik?"naik":"turun";
  };
  pilih("th",t).forEach(th=>{th.addEventListener("click",()=>urut(th));th.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();urut(th)}})});
 });
}
function siapkanFormulir(){
 pilih("form").forEach(f=>{
  f.addEventListener("submit",e=>{
   const wajib=pilih("[required]",f);
   const kosong=wajib.find(x=>!String(x.value||"").trim());
   if(kosong){e.preventDefault();kosong.focus();kabar("Lengkapi kolom wajib sebelum mengirim formulir.");}
  });
 });
}
function siapkanNavigasi(){
 pilih('a[href="#"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();kabar("Tautan ini belum memiliki tujuan halaman.");}));
}
function mulai(){
 pasangBilah();jejak();siapkanTabel();siapkanFormulir();siapkanNavigasi();
 document.documentElement.dataset.pbmAdministrasi="aktif";
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai,{once:true});
else mulai();
})();