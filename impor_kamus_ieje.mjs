#!/usr/bin/env node
/** Pengimpor CSV kamus ke berkas .ieje. Gunakan hanya data yang sah.
 * Pemakaian: node impor_kamus_ieje.mjs /jalur/kamus.csv
 * Tajuk: kata atau word; arti; kelas_kata atau type.
 */
import fs from "node:fs";
import path from "node:path";
function uraikanCSV(teks){const hasil=[];let baris=[],bidang="",kutip=false;for(let i=0;i<teks.length;i++){const c=teks[i],n=teks[i+1];if(kutip){if(c==='"'&&n==='"'){bidang+='"';i++;}else if(c==='"')kutip=false;else bidang+=c;}else if(c==='"')kutip=true;else if(c===","){baris.push(bidang);bidang="";}else if(c==="\n"){baris.push(bidang);hasil.push(baris);baris=[];bidang="";}else if(c!=="\r")bidang+=c;}if(bidang.length||baris.length){baris.push(bidang);hasil.push(baris);}return hasil;}
const jalurMasukan=process.argv[2];if(!jalurMasukan||!fs.existsSync(jalurMasukan)){console.error("Gunakan: node impor_kamus_ieje.mjs /jalur/kamus.csv");process.exit(2);}
const data=uraikanCSV(fs.readFileSync(jalurMasukan,"utf8"));if(!data.length)throw Error("Berkas CSV kosong.");
const tajuk=data.shift().map(x=>x.trim().toLowerCase()),iKata=tajuk.indexOf("kata")>=0?tajuk.indexOf("kata"):tajuk.indexOf("word"),iArti=tajuk.indexOf("arti"),iKelas=tajuk.indexOf("kelas_kata")>=0?tajuk.indexOf("kelas_kata"):tajuk.indexOf("type");if(iKata<0)throw Error("Kolom wajib 'kata' atau 'word' tidak ditemukan.");
const namaDirektori=path.basename(process.cwd()).toLowerCase(),hurufDirektori=/^[a-z]$/.test(namaDirektori)?namaDirektori:null;let ditambahkan=0,dilewati=0;
for(const baris of data){const kata=(baris[iKata]||"").trim().replace(/\s+/g," ");if(!kata||(hurufDirektori&&kata[0].toLowerCase()!==hurufDirektori)){dilewati++;continue;}const dasar=kata.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu,"_").replace(/^_+|_+$/g,"")||"kata",nama=dasar+".ieje";if(fs.existsSync(nama)){dilewati++;continue;}const rekaman={format:"planetbintang-kata-ieje/1",kata,arti:iArti>=0?(baris[iArti]||"").trim():"",kelas_kata:iKelas>=0?(baris[iKelas]||"").trim():"",bahasa:"Indonesia",sumber_data:path.basename(jalurMasukan),status_verifikasi:"perlu_verifikasi_sumber_dan_hak_penggunaan"};fs.writeFileSync(nama,JSON.stringify(rekaman,null,2)+"\n",{flag:"wx"});ditambahkan++;}
console.log(JSON.stringify({direktori:hurufDirektori||"tanpa_penyaringan",berkas_ditambahkan:ditambahkan,baris_dilewati:dilewati},null,2));
