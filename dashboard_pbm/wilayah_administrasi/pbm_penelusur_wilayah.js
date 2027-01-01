"use strict";
const alamatData = "pbm_data/";
const pilihan = { provinsi: document.querySelector("#pbm_provinsi"), kabupaten: document.querySelector("#pbm_kabupaten"), kecamatan: document.querySelector("#pbm_kecamatan"), desa: document.querySelector("#pbm_desa") };
const hasil = document.querySelector("#pbm_hasil");
const status = document.querySelector("#pbm_status");
let data = { provinsi: [], kabupaten: [], kecamatan: [], desa: [] };
function bacaCSV(teks) {
  const baris = teks.trim().split(/\r?\n/);
  const pecah = s => { const a=[]; let v="", kutip=false; for(let i=0;i<s.length;i++){const c=s[i]; if(c==='"'&&s[i+1]==='"'&&kutip){v+='"';i++;} else if(c==='"') kutip=!kutip; else if(c===","&&!kutip){a.push(v);v="";} else v+=c;} a.push(v); return a; };
  const tajuk=pecah(baris.shift());
  return baris.map(b=>{const nilai=pecah(b);return Object.fromEntries(tajuk.map((k,i)=>[k,nilai[i]??""]));});
}
async function muat(nama,berkas){const r=await fetch(alamatData+berkas);if(!r.ok)throw new Error("Berkas "+berkas+" tidak dapat dibaca");data[nama]=bacaCSV(await r.text());}
function isi(select,daftar,nilai,label,teksAwal){select.replaceChildren(new Option(teksAwal,""));daftar.forEach(x=>select.add(new Option(x[label],x[nilai])));select.disabled=!daftar.length;}
function kosongkan(dari){const urutan=["kabupaten","kecamatan","desa"];const i=urutan.indexOf(dari);urutan.slice(i).forEach(k=>{pilihan[k].replaceChildren(new Option("Pilih "+k.replace("_"," "),""));pilihan[k].disabled=true;});}
function tampilkan(){const p=data.provinsi.find(x=>x.id===pilihan.provinsi.value);const k=data.kabupaten.find(x=>x.id===pilihan.kabupaten.value);const c=data.kecamatan.find(x=>x.id===pilihan.kecamatan.value);const d=data.desa.find(x=>x.id===pilihan.desa.value);const baris=[["Provinsi",p],["Kabupaten/Kota",k],["Kecamatan",c],["Desa/Kelurahan",d]].filter(x=>x[1]);hasil.replaceChildren();if(!baris.length){hasil.textContent="Pilih wilayah untuk melihat susunan administrasinya.";return;}baris.forEach(([judul,obj])=>{const bagian=document.createElement("section");bagian.className="pbm_hasil_item";const h=document.createElement("strong");h.textContent=judul;const t=document.createElement("span");t.textContent=obj.name+" · Kode "+obj.id;bagian.append(h,t);hasil.append(bagian);});}
pilihan.provinsi.addEventListener("change",()=>{const id=pilihan.provinsi.value;isi(pilihan.kabupaten,data.kabupaten.filter(x=>x.province_id===id),"id","name","Pilih kabupaten/kota");kosongkan("kecamatan");tampilkan();});
pilihan.kabupaten.addEventListener("change",()=>{const id=pilihan.kabupaten.value;isi(pilihan.kecamatan,data.kecamatan.filter(x=>x.regency_id===id),"id","name","Pilih kecamatan");kosongkan("desa");tampilkan();});
pilihan.kecamatan.addEventListener("change",()=>{const id=pilihan.kecamatan.value;isi(pilihan.desa,data.desa.filter(x=>x.district_id===id),"id","name","Pilih desa/kelurahan");tampilkan();});
pilihan.desa.addEventListener("change",tampilkan);
(async()=>{try{status.textContent="Memuat data wilayah…";await Promise.all([muat("provinsi","pbm_provinsi.csv"),muat("kabupaten","pbm_kabupaten_kota.csv"),muat("kecamatan","pbm_kecamatan.csv"),muat("desa","pbm_desa_kelurahan.csv")]);isi(pilihan.provinsi,data.provinsi,"id","name","Pilih provinsi");status.textContent="Data tersedia: "+data.provinsi.length+" provinsi, "+data.kabupaten.length+" kabupaten/kota, "+data.kecamatan.length+" kecamatan, dan "+data.desa.length+" desa/kelurahan.";tampilkan();}catch(e){status.textContent="Gagal memuat data: "+e.message;}})();
