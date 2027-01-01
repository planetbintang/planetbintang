import {searchKnowledge} from "../PEMBANGUNAN_OTOMATIS_BERFUNGSI/_PENGETAHUAN/mesin-pengetahuan.js";
import {getKamusStatus} from "../PEMBANGUNAN_OTOMATIS_BERFUNGSI/KAMUS_INDONESIA/KATA/mesin-kamus.js";
// MESIN OTOMATIS BERINTI √ — dispatcher tindakan lokal yang transparan.
// Hanya menjalankan kemampuan UI yang benar-benar tersedia; tidak mengeksekusi kode prompt.
const has=(s,terms)=>terms.some(t=>s.includes(t));
export function planCoreAction(prompt){
 const source=String(prompt||"").normalize("NFKC").toLocaleLowerCase("id-ID").trim();
  const negated=/(?:\bjangan\b|\btidak\s+boleh\b|\bdilarang\b|\btanpa\s+melakukan\b)/u.test(source);
 const destructive=has(source,["hapus","hilangkan","delete","reset semua","kosongkan semua"]);
 if(destructive&&!negated)return {action:"blocked_destructive",requiresConfirmation:true,reason:"Instruksi berpotensi menghapus atau mengubah data. Mesin inti tidak menjalankan tindakan destruktif tanpa konfirmasi khusus.",source};
 if(has(source,["tampilkan riwayat","lihat riwayat","buka riwayat","riwayat pemrosesan"]))return {action:"show_history",source};
 if(has(source,["buka katalog","tampilkan katalog","lihat katalog","daftar komponen","katalog komponen"]))return {action:"show_catalog",source};
 if(has(source,["bersihkan prompt","bersihkan ruang kerja","kosongkan prompt"]))return {action:"clear_workspace",source};
 if(has(source,["bantuan","cara menggunakan","apa yang bisa dilakukan","daftar fungsi"]))return {action:"help",source};
 return {action:"analyze",source};
}
export async function executeCore(prompt,{processWords,processSymbolicOS,resolveLogic,log,ui={}}={}){
 if(typeof processWords!=="function"||typeof processSymbolicOS!=="function"||typeof resolveLogic!=="function")throw new Error("Modul inti √ belum lengkap.");
 const plan=planCoreAction(prompt);
 log?.({step:"√ · Perencanaan otomatis",detail:"Instruksi dipetakan ke kemampuan lokal yang tersedia.",action:plan.action});
 if(plan.action==="blocked_destructive")return {kind:"blocked",message:plan.reason,plan};
 const actions={show_history:[ui.showHistory,"Riwayat pemrosesan ditampilkan."],show_catalog:[ui.showCatalog,"Katalog komponen ditampilkan."],clear_workspace:[ui.clearWorkspace,"Ruang kerja dibersihkan."],help:[ui.showHelp,"Panduan fungsi √ ditampilkan."]};
 if(actions[plan.action]){const [fn,message]=actions[plan.action];if(typeof fn!=="function")throw new Error("Fungsi UI untuk "+plan.action+" tidak tersedia.");fn();log?.({step:"√ · Eksekusi fungsi",detail:message});return {kind:"action",message,plan};}
 log?.({step:"√ · Mesin KATA",detail:"Menjalankan normalisasi, tokenisasi, kamus, dan ekstraksi struktur."});
 const result=processWords(prompt,log);
 const dictionaryStatus=getKamusStatus();
 log?.({step:"√ · KAMUS_INDONESIA / KATA",detail:"Pencocokan kata menggunakan kamus lokal yang terhubung.",dictionaryEntries:dictionaryStatus.jumlah,status:dictionaryStatus.status});
 const knowledge=searchKnowledge(prompt,result.tokens,5);
 result.knowledge=knowledge;
 result.dictionaryStatus=dictionaryStatus;
 log?.({step:"√ · _PENGETAHUAN",detail:"Pencarian referensi lokal berdasarkan kecocokan kata dan topik.",matches:knowledge.length,records:knowledge.map(x=>x.title)});
 const resolved=resolveLogic({text:prompt,logic:result.logic});
 log?.({step:"√ · LOGISI_LOGIKA",detail:"Menetapkan operasi, batasan, dan kebutuhan kehati-hatian.",operation:resolved.operation,caution:resolved.caution});
 const symbolic=processSymbolicOS(prompt,result,log,resolved);
 log?.({step:"√ · Hasil orkestrasi",detail:"Keluaran KATA, LOGISI_LOGIKA, dan SIMBOLIKOS disatukan."});
 return {kind:"analysis",result,resolved,symbolic,plan};
}
