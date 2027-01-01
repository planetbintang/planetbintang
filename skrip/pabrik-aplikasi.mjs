#!/usr/bin/env node
/**
 * Pabrik paket aplikasi PlanetBintang.
 * Membuat 512 artefak dalam 32 ranah dan 16 jenis berkas.
 * Nama direktori dan berkas mengikuti standar Bahasa Indonesia.
 * Tidak menimpa berkas lama kecuali opsi --paksa diberikan.
 */
import fs from "node:fs/promises";
import path from "node:path";

const RANAH = [
  "inti","konfigurasi","identitas","akses","sesi","pengguna","peran","kebijakan",
  "layanan","proses","peristiwa","notifikasi","antarmuka","navigasi","tampilan","tema",
  "data","skema","indeks","kueri","penyimpanan","tembolok","sinkronisasi","impor",
  "ekspor","validasi","integritas","keamanan","audit","pemantauan","diagnostik","pemulihan"
];
const ARTEFAK = [
  ["kontrak.reic","kontrak"],["aturan.reicss","gaya"],["mesin.reicjs","mesin"],
  ["struktur.reicdb","data"],["peristiwa.reicg","peristiwa"],["akses.ae","akses"],
  ["pertukaran.ea","pertukaran"],["antarmuka.aeea","antarmuka"],
  ["lapisan.ieje","lapisan"],["inti.nz","inti"],["index.html","halaman"],
  ["tampilan.css","gaya_tampilan"],["layanan.js","layanan"],
  ["skema.reicg","skema"],["pengujian.mjs","pengujian"],["panduan.md","panduan"]
];
const [nama, ...opsi] = process.argv.slice(2);
const paksa = opsi.includes("--paksa");
if (!/^[a-z]+(?:_[a-z]+)*$/.test(nama ?? "")) {
  console.error("Pakai: node scripts/pabrik-aplikasi.mjs nama_aplikasi [--paksa]");
  process.exit(2);
}
const akar = path.resolve("aplikasi", nama);
const aman = p => p.startsWith(akar + path.sep);
const kutip = s => JSON.stringify(s);
const hasil = [];
for (let i=0;i<RANAH.length;i++) for (let j=0;j<ARTEFAK.length;j++) {
  const ranah = RANAH[i], [berkas,jenis] = ARTEFAK[j];
  const tujuan = path.resolve(akar, ranah, berkas);
  if (!aman(tujuan)) throw new Error("Jalur keluaran tidak aman");
  const id = String(i+1).padStart(2,"0") + "." + String(j+1).padStart(2,"0");
  const metadata = {id, aplikasi:nama, ranah, artefak:jenis, format:"PlanetBintang REIC", versi:1};
  let isi;
  if (berkas.endsWith(".md")) isi = "# "+nama+" / "+ranah+"\n\nArtefak "+jenis+" dengan ID "+id+".\n\n- Pemilik: REIC Core\n- Ranah: "+ranah+"\n- Status: siap integrasi\n";
  else if (berkas.endsWith(".html")) isi = '<section data-reic-id="'+id+'" aria-label="'+ranah+'"><h2>'+ranah+'</h2><p>Area '+jenis+' untuk '+nama+'.</p></section>\n';
  else if (berkas.endsWith(".css") || berkas.endsWith(".reicss")) isi = ':host, [data-reic-id="'+id+'"] { box-sizing:border-box; }\n[data-reic-id="'+id+'"] { min-width:0; color:var(--pb-text,#18334a); }\n';
  else if (berkas.endsWith(".js") || berkas.endsWith(".mjs") || berkas.endsWith(".reicjs")) isi = 'export const identitas = Object.freeze('+JSON.stringify(metadata)+');\nexport function periksa(input = {}) { return { id: identitas.id, valid: input !== null && typeof input === "object", ranah: identitas.ranah }; }\n';
  else if (berkas.endsWith(".reicg")) isi = JSON.stringify({...metadata, properti:{aktif:true, pemilik:"reic-core", validasi:"wajib"}},null,2)+"\n";
  else isi = "# "+jenis.toUpperCase()+"\n"+Object.entries(metadata).map(([k,v])=>k+" = "+kutip(v)).join("\n")+"\n";
  await fs.mkdir(path.dirname(tujuan),{recursive:true});
  try { await fs.writeFile(tujuan,isi,{encoding:"utf8",flag:paksa?"w":"wx"}); hasil.push(tujuan); }
  catch (e) { if (e.code==="EEXIST" && !paksa) continue; throw e; }
}
const manifes = {aplikasi:nama,format:"PlanetBintang",jumlah_dibuat:hasil.length,target:512,ranah:RANAH.length,artefak_per_ranah:ARTEFAK.length,berkas:hasil.map(p=>path.relative(akar,p).split(path.sep).join("/"))};
const jalurManifes = path.join(akar,"manifes_paket.reicg");
try { await fs.writeFile(jalurManifes,JSON.stringify(manifes,null,2)+"\n",{encoding:"utf8",flag:paksa?"w":"wx"}); }
catch (e) { if (e.code!=="EEXIST" || paksa) throw e; }
console.log(JSON.stringify({aplikasi:nama,dibuat:hasil.length,target:512,direktori:akar},null,2));
