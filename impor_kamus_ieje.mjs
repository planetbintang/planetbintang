#!/usr/bin/env node
/**
 * Pengimpor berkas CSV kamus ke berkas .ieje.
 * Gunakan hanya pada data yang boleh digunakan dan disebarluaskan.
 * Cara pakai: node impor_kamus_ieje.mjs /jalur/kamus.csv
 * Kolom kata wajib; kolom arti dan kelas_kata bersifat pilihan.
 */
import fs from "node:fs";
import path from "node:path";
function bacaCSV(teks){const baris=[];let kolom=[],nilai="",dalamKutipan=false;for(let i=0;i<teks.length;i++){const c=teks[i],berikut=teks[i+1];if(dalamKutipan){if(c==='"'&&berikut==='"'){nilai+='"';i++;}else if(c==='"')dalamKutipan=false;else nilai+=c;}else if(c==='"')dalamKutipan=true;else if(c===","){kolom.push(nilai);nilai="";}else if(c==="\n"){kolom.push(nilai);baris.push(kolom);kolom=[];nilai="";}else if(c!=="\r")nilai+=c;}if(nilai.length||kolom.length){kolom.push(nilai);baris.push(kolom);}return baris;}
const masukan=process.argv[2];if(!masukan||!fs.existsSync(masukan)){console.error("Cara pakai: node impor_kamus_ieje.mjs /jalur/kamus.csv");process.exit(2);}
const baris=bacaCSV(fs.readFileSync(masukan,"utf8"));if(!baris.length)throw Error("Berkas CSV kosong.");
const kepala=baris.shift().map(x=>x.trim().toLowerCase()),indeksKata=kepala.indexOf("kata")>=0?kepala.indexOf("kata"):kepala.indexOf("word"),indeksArti=kepala.indexOf("arti"),indeksKelas=kepala.indexOf("kelas_kata")>=0?kepala.indexOf("kelas_kata"):kepala.indexOf("type");if(indeksKata<0)throw Error("Kolom wajib 'kata' atau 'word' tidak ditemukan.");
const huruf=path.basename(process.cwd()).toLowerCase(),sasaran=/^[a-z]$/.test(huruf)?huruf:null,hitungan=new Map();let ditambahkan=0,dilewati=0;
for(const barisData of baris){const kata=(barisData[indeksKata]||"").trim().replace(/\s+/g," ");if(!kata||(sasaran&&kata[0].toLowerCase()!==sasaran)){dilewati++;continue;}const nama=kata.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu,"_").replace(/^_|_$/g,"")||"kata";const urutan=(hitungan.get(nama)||0)+1;hitungan.set(nama,urutan);const namaBerkas=(urutan===1?nama:nama+"_"+urutan)+".ieje";const isi={format:"planetbintang_kata_ieje/1",kata,arti:indeksArti>=0?(barisData[indeksArti]||"").trim():"",kelas_kata:indeksKelas>=0?(barisData[indeksKelas]||"").trim():"",bahasa:"Indonesia",sumber_data:path.basename(masukan),status_verifikasi:"perlu_verifikasi_sumber_dan_hak_penggunaan"};if(fs.existsSync(namaBerkas)){dilewati++;continue;}fs.writeFileSync(namaBerkas,JSON.stringify(isi,null,2)+"\n",{flag:"wx"});ditambahkan++;}
console.log(JSON.stringify({repositori:sasaran||"tanpa_penyaringan",berkas_ditambahkan:ditambahkan,baris_dilewati:dilewati},null,2));
