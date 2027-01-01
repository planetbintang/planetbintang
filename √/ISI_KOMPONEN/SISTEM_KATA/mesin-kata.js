import {lookupKamusIndonesia} from "../../PEMBANGUNAN_OTOMATIS_BERFUNGSI/KAMUS_INDONESIA/KATA/mesin-kamus.js";
// Mesin kata √: pemrosesan berbasis aturan, kamus inti lokal, dan penanda logika.
export const KAMUS_INTI={
  "buat":["aksi","membentuk sesuatu"],"bangun":["aksi","membangun atau menyusun"],"tambah":["aksi","menambahkan unsur"],"hapus":["aksi","menghilangkan unsur"],"ubah":["aksi","mengubah keadaan"],"perbaiki":["aksi","memperbaiki kesalahan"],"pindah":["aksi","memindahkan lokasi"],"hubungkan":["aksi","menghubungkan sistem"],"integrasikan":["aksi","menggabungkan sistem"],"tampilkan":["aksi","menampilkan informasi"],"cari":["aksi","menemukan informasi"],"jelaskan":["aksi","memberi penjelasan"],"analisis":["aksi","mengurai informasi"],"proses":["aksi","mengolah masukan"],"jalankan":["aksi","menjalankan fungsi"],"simpan":["aksi","menyimpan data"],"baca":["aksi","membaca data"],"tulis":["aksi","membuat teks"],"login":["akses","masuk ke akun"],"masuk":["akses","memulai sesi akun"],"registrasi":["akses","membuat akun"],"daftar":["akses","membuat akun"],"keluar":["akses","mengakhiri sesi"],"kata":["konsep","unit bahasa"],"kalimat":["konsep","rangkaian kata"],"sistem":["konsep","kumpulan unsur terhubung"],"komponen":["konsep","bagian pembentuk antarmuka"],"fungsi":["konsep","perilaku yang dapat dijalankan"],"file":["konsep","berkas digital"],"folder":["konsep","wadah berkas"],"menu":["konsep","pilihan navigasi"],"tombol":["konsep","pemicu aksi"],"data":["konsep","informasi terstruktur"],"logis":["logika","berdasarkan hubungan sebab dan tujuan"],"karena":["logika","penanda alasan"],"agar":["logika","penanda tujuan"],"supaya":["logika","penanda tujuan"],"jika":["logika","syarat"],"maka":["logika","konsekuensi"],"dan":["penghubung","menggabungkan unsur"],"atau":["penghubung","pilihan alternatif"],"tetapi":["penghubung","kontras"],"tidak":["negasi","penyangkalan"],"belum":["negasi","keadaan belum terpenuhi"],"setelah":["urutan","tahap berikutnya"],"sebelum":["urutan","tahap sebelumnya"],"kemudian":["urutan","langkah lanjutan"],"pertama":["urutan","awal"],"kedua":["urutan","lanjutan"],"semua":["kuantitas","keseluruhan"],"setiap":["kuantitas","masing-masing"],"hanya":["batasan","pembatas"],"dengan":["relasi","cara atau penyerta"],"untuk":["tujuan","peruntukan"],"pada":["relasi","lokasi atau sasaran"],"dari":["relasi","asal"],"ke":["relasi","tujuan arah"],"di":["relasi","lokasi"],"yang":["struktur","penghubung keterangan"],"ini":["rujukan","penunjuk dekat"],"itu":["rujukan","penunjuk jauh"],"saya":["subjek","orang pertama"],"pengguna":["aktor","pemakai sistem"],"admin":["aktor","pengelola sistem"],"valid":["status","sesuai aturan"],"galat":["status","kesalahan proses"],"berhasil":["status","proses sukses"],"monitoring":["proses","pemantauan tahap"],"pemrosesan":["proses","pengolahan masukan"],"jawaban":["hasil","keluaran proses"],"prompt":["masukan","instruksi pengguna"]
};
const STOP=new Set(["yang","dan","atau","di","ke","dari","pada","untuk","dengan","ini","itu","adalah","sebagai","agar","supaya"]);
const emit=(onStep,step,detail,data={})=>onStep?.({step,detail,at:new Date().toISOString(),...data});
const classify=word=>{
  if(KAMUS_INTI[word])return {type:KAMUS_INTI[word][0],meaning:KAMUS_INTI[word][1],source:"kamus inti √"};
  const dictionaryEntry=lookupKamusIndonesia(word);
  if(dictionaryEntry)return {type:dictionaryEntry.jenis==="verba"?"aksi":dictionaryEntry.jenis,lexicalType:dictionaryEntry.jenis,meaning:dictionaryEntry.arti,base:dictionaryEntry.dasar||word,source:dictionaryEntry.source};
  if(/^(me|mem|men|meng|meny|ber|ter|di|pe|per|peng|pen|pem)/.test(word))return {type:"kata berimbuhan",meaning:"makna diturunkan dari bentuk dasar; perlu konteks",source:"aturan morfologi"};
  if(/^\d+$/.test(word))return {type:"angka",meaning:"nilai numerik",source:"pola angka"};
  return {type:"belum dikenal",meaning:"belum ditemukan pada kamus lokal; tidak otomatis berarti bukan Bahasa Indonesia",source:"fallback"};
};
export function extractAnswerPoints(text){
  const points=[];
  for(const line of String(text).split(/\n/)){
    const s=line.trim();if(!s)continue;
    const m=s.match(/^(?:☑️?|✓|✔|•|\-|\*|\d+[.)]|[A-Z][.)])\s*(.+)$/u);
    if(m)points.push(m[1].trim());
  }
  return points;
}
export function processWords(input,onStep){
  const original=String(input??"");
  emit(onStep,"Masukan diterima","Instruksi diterima dan siap diperiksa.",{length:original.length});
  const normalized=original.normalize("NFKC").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLocaleLowerCase("id-ID");
  emit(onStep,"Normalisasi","Spasi, kapitalisasi, dan karakter Unicode dinormalisasi.");
  const tokens=normalized.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+(?:[.,]\d+)?/gu)||[];
  emit(onStep,"Tokenisasi","Kalimat dipecah menjadi unit kata dan angka.",{tokenCount:tokens.length});
  const analyzed=tokens.map((word,index)=>({index:index+1,word,...classify(word),important:!STOP.has(word)}));
  emit(onStep,"Pencocokan KATA","Setiap token dicocokkan ke kamus inti √, KAMUS_INDONESIA/KATA, dan aturan imbuhan.",{known:analyzed.filter(x=>["kamus inti √","KAMUS_INDONESIA/KATA"].includes(x.source)).length,unknown:analyzed.filter(x=>x.type==="belum dikenal").length});
  const actions=analyzed.filter(x=>x.type==="aksi"||x.type==="akses");
  const conditions=analyzed.filter(x=>x.type==="logika"||x.type==="negasi"||x.type==="urutan");
  const objects=analyzed.filter(x=>["konsep","aktor","hasil","status","proses","masukan","nomina","adjektiva","pronomina","kata tanya","konjungsi","preposisi","pronomina penghubung"].includes(x.type));
  const points=extractAnswerPoints(original);
  const intent=actions.length?actions.map(x=>x.word):[];
  const logic={intent:intent.length?intent:["belum terdeteksi"],conditions:conditions.map(x=>x.word),objects:objects.map(x=>x.word),connectors:analyzed.filter(x=>x.type==="penghubung").map(x=>x.word),negated:analyzed.some(x=>x.type==="negasi"&&x.word==="tidak"),sequence:conditions.filter(x=>x.type==="urutan").map(x=>x.word)};
  emit(onStep,"Analisis hubungan logis","Aksi, objek, syarat, negasi, dan urutan dirangkai sebagai struktur instruksi.",{logic});
  emit(onStep,"Penyusunan keluaran","Poin jawaban dan ringkasan dibentuk dari struktur yang ditemukan.",{pointCount:points.length});
  return {original,normalized,tokens:analyzed,logic,points,summary:buildSummary(logic,analyzed.length,points.length),stats:{total:analyzed.length,known:analyzed.filter(x=>["kamus inti √","KAMUS_INDONESIA/KATA"].includes(x.source)).length,unknown:analyzed.filter(x=>x.type==="belum dikenal").length,actions:actions.length,points:points.length},limitations:"Mesin √ memakai kamus inti, KAMUS_INDONESIA/KATA lokal, serta pencarian kata kunci pada _PENGETAHUAN. Token yang tidak ditemukan tidak ditebak sebagai fakta; entri kamus internal tetap perlu diverifikasi dan diperluas."};
}
function buildSummary(logic,total,pointCount){
  const action=logic.intent.join(", ");const objects=logic.objects.slice(0,8).join(", ");
  return `Ditemukan ${total} token. Aksi/akses: ${action}. Objek atau konsep: ${objects||"belum teridentifikasi"}. ${pointCount} poin jawaban terstruktur terdeteksi.`;
}
